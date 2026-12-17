#!/usr/bin/env node
// BizForge Management Console (MVP). Local only: listens on 127.0.0.1, never public.
//   node tools/console/server.mjs [--port 4300]   → http://localhost:4300
// Reuses the Business Engine scripts in tools/scan (scan, analyze, proposal) and the data they write in data/.
// Console state (pipeline stage, notes, follow-ups, Founder checks, chosen samples) is saved in data/console/crm.json,
// with field names from crm/schema.md so it can move to SQLite/PostgreSQL later. Nothing is sent to any business.
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, statSync, renameSync, unlinkSync } from "node:fs";
import { join, resolve, extname, sep } from "node:path";
import { parseCsv, toCsv } from "../scan/lib/csv.mjs";
import { pickSamples } from "../scan/lib/samples.mjs";
import { pricing as PRICE, LEVELS as PLEVELS, quote as pquote } from "../scan/lib/pricing.mjs";
import { estimate, catalog as esCatalog, defaults as esDefaults, pricingCfg, STAFF as ES_STAFF } from "../finance/estimator.mjs";

const ROOT = resolve(import.meta.dirname, "../..");
const SCAN = join(ROOT, "tools/scan"), DATA = join(ROOT, "data"), SCANS = join(DATA, "scans"), AUDITS = join(DATA, "audits"), STATE = join(DATA, "console");
const PUB = join(import.meta.dirname, "public");
const argv = process.argv.slice(2); const PORT = +(argv[argv.indexOf("--port") + 1] || 4300) || 4300;
mkdirSync(STATE, { recursive: true });

// ---------- data access ----------
const readJson = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const CRM_FILE = join(STATE, "crm.json");
const crm = () => readJson(CRM_FILE, {});
const saveCrm = (c) => { mkdirSync(STATE, { recursive: true }); writeFileSync(CRM_FILE + ".tmp", JSON.stringify(c, null, 1)); renameSync(CRM_FILE + ".tmp", CRM_FILE); };
const industries = () => Object.fromEntries(Object.entries(readJson(join(ROOT, "config/industries.json"), {})).filter(([k]) => !k.startsWith("_")));
const catalog = () => readJson(join(ROOT, "apps/website/src/content/showroom.json"), { samples: [] }).samples;
const references = () => { const r = readJson(join(ROOT, "specs/007-reference-library/references.json"), []); return Array.isArray(r) ? r : r.references ?? []; };
const STAGES = ["DISCOVERED", "QUALIFIED", "APPROVED_BY_FOUNDER", "PROTOTYPE_READY", "CONTACTED", "RESPONDED", "NEGOTIATION", "WON", "LOST", "NO_RESPONSE"];
const CHECKS = ["", "OK", "SAI_TEN", "DA_DONG", "SAI_WEBSITE"];
const safeId = (s) => typeof s === "string" && /^[\w.-]{1,120}$/.test(s);
const hostSlug = (u) => { try { return new URL(/^https?:/i.test(u) ? u : "http://" + u).hostname.replace(/^www\./, "").replace(/[^a-z0-9.-]/gi, "_").toLowerCase(); } catch { return ""; } };

function scans() {
  if (!existsSync(SCANS)) return [];
  return readdirSync(SCANS).filter((d) => existsSync(join(SCANS, d, "prospects.csv")))
    .map((id) => ({ id, ...readJson(join(SCANS, id, "summary.json"), {}), verify: (({ items, ...v }) => (v.run_at ? v : null))(readJson(join(SCANS, id, "verify.json"), {})) })).sort((a, b) => String(b.run_at).localeCompare(String(a.run_at)));
}
function prospects(scanId) {
  const dir = join(SCANS, scanId); const rows = parseCsv(readFileSync(join(dir, "prospects.csv"), "utf8"));
  const ev = existsSync(join(dir, "evidence.jsonl")) ? Object.fromEntries(readFileSync(join(dir, "evidence.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => { const o = JSON.parse(l); return [o.prospect_id, o]; })) : {};
  const c = crm();
  return rows.map((r) => {
    const key = `${scanId}/${r.prospect_id}`, st = c[key] ?? {}, host = hostSlug(r.website_url);
    const audit = host && existsSync(join(AUDITS, host, "audit.json")) ? readJson(join(AUDITS, host, "audit.json"), null) : null;
    return { ...r, key, scan: scanId, pipeline_stage: st.pipeline_stage ?? "DISCOVERED", crm_notes: st.notes ?? "", next_follow_up: st.next_follow_up ?? "",
      founder_check: st.founder_check ?? r.founder_check ?? "", website_founder: st.website_founder ?? null, chosen_samples: st.chosen_samples ?? [], history: st.history ?? [],
      evidence: ev[r.prospect_id]?.evidence ?? [], audit: audit && { host, ...audit.row, _detail: undefined, issues: audit.row?._detail?.issues?.map((i) => i.text) ?? [] },
      proposal: existsSync(join(dir, "proposals", r.prospect_id + ".md")), offer: existsSync(join(dir, "proposals", r.prospect_id + ".client.html")),
      offer_pdf: existsSync(join(dir, "proposals", r.prospect_id + ".client.pdf")), prototype: readJson(join(dir, "prototypes", r.prospect_id, "prototype.json"), null), proto_content: readJson(join(dir, "prototypes", r.prospect_id, "content.json"), null) };
  });
}

// ---------- follow-ups (reminders for the Founder; nothing is sent to anyone) ----------
// Dates are the Founder's local calendar days (the Console runs on his machine), stored as YYYY-MM-DD.
const DAY = 864e5, isoDay = (ms) => new Date(ms - new Date(ms).getTimezoneOffset() * 6e4).toISOString().slice(0, 10), addDays = (n) => isoDay(Date.now() + n * DAY);
const STAGE_VI = { DISCOVERED: "Mới tìm thấy", QUALIFIED: "Đủ điều kiện", APPROVED_BY_FOUNDER: "Founder đã chọn", PROTOTYPE_READY: "Có bản mẫu", CONTACTED: "Đã liên hệ", RESPONDED: "Đã phản hồi", NEGOTIATION: "Đang thương lượng", WON: "Ký được", LOST: "Mất", NO_RESPONSE: "Không phản hồi" };
const CHANNELS = ["ZALO", "PHONE", "EMAIL", "FACEBOOK", "INSTAGRAM", "TIKTOK", "WEBSITE_FORM", "MEET", "OTHER"], YES_NO = ["YES", "NO", "UNKNOWN"], LEVELS = ["", "STARTER", "L1", "L2", "L3", "L4"];
const OPEN = ["APPROVED_BY_FOUNDER", "PROTOTYPE_READY", "CONTACTED", "RESPONDED", "NEGOTIATION"];
// Default next follow-up when a stage changes and the Founder gave no date. Closed stages clear the date.
const AUTO_FU = { CONTACTED: 3, RESPONDED: 2, NEGOTIATION: 3 }, CLOSED = ["WON", "LOST", "NO_RESPONSE"];
// One loader for prospect rows of every scan, so deals and reminders can show names without re-reading CSVs per entry.
const LEAD = "_lead"; // pseudo scan id for website-form leads moved into the CRM: key "_lead/<lead_id>"
function prospectIndex() {
  const names = {};
  return (scan, id) => { if (scan === LEAD) return null; if (!(scan in names)) { const f = join(SCANS, scan, "prospects.csv"); names[scan] = existsSync(f) ? Object.fromEntries(parseCsv(readFileSync(f, "utf8")).map((r) => [r.prospect_id, r])) : {}; } return names[scan][id]; };
}
function dealOf(key, st, idx) {
  const [scan, id] = key.split("/"), r = idx(scan, id) ?? {}, snap = st.snapshot ?? {};
  const last = [...(st.history ?? [])].reverse().find((h) => h.note), stageAt = [...(st.history ?? [])].reverse().find((h) => h.stage)?.at;
  return { key, scan, id, source: scan === LEAD ? "WEBSITE_FORM" : "SCAN", name: r.name ?? snap.name ?? id, industry: r.industry ?? snap.industry ?? "",
    phone: r.business_phone ?? "", address: r.address ?? "", website: r.website_url ?? snap.link ?? "", score: r.total_score ?? "", lead: scan === LEAD ? snap : undefined,
    stage: st.pipeline_stage ?? "DISCOVERED", stage_since: stageAt ?? st.updated_at ?? "", date: st.next_follow_up ?? "", notes: st.notes ?? "",
    contact_person: st.contact_person ?? "", contact_info: st.contact_info ?? "", decision_maker: st.decision_maker ?? "UNKNOWN", design_level: st.design_level ?? "",
    est_value: st.est_value ?? null, est_value_price: st.est_value_price ?? null, chosen_samples: st.chosen_samples ?? [], lost_reason: st.lost_reason ?? "", activities: st.activities ?? [], history: st.history ?? [],
    last_note: last?.note ?? "", last_at: last?.at ?? st.updated_at ?? "", updated_at: st.updated_at ?? "" };
}
function followups() {
  const c = crm(), idx = prospectIndex(), today = isoDay(Date.now()), week = addDays(7);
  const items = Object.entries(c).map(([key, st]) => dealOf(key, st, idx));
  const dated = items.filter((i) => i.date).sort((a, b) => a.date.localeCompare(b.date));
  const leads = (readJson(LEADS_CACHE, {}).leads ?? []).filter((l) => l.pipeline_stage === "RESPONDED" && !c[`${LEAD}/${l.lead_id}`]);
  return { today, overdue: dated.filter((i) => i.date < today), today_items: dated.filter((i) => i.date === today), week: dated.filter((i) => i.date > today && i.date <= week),
    later: dated.filter((i) => i.date > week), undated: items.filter((i) => !i.date && OPEN.includes(i.stage)),
    leads: leads.map((l) => ({ lead_id: l.lead_id, name: l.name, contact: l.contact, business: l.business, interest: l.interest, received_at: l.received_at })), customers: customerReminders() };
}
// Sales CRM: every CRM entry past "Mới tìm thấy" (or with any Founder input), plus website leads not yet moved in.
function deals() {
  const c = crm(), idx = prospectIndex();
  const list = Object.entries(c).map(([key, st]) => dealOf(key, st, idx)).filter((d) => d.stage !== "DISCOVERED" || d.activities.length || d.est_value != null);
  const leads = (readJson(LEADS_CACHE, {}).leads ?? []).filter((l) => !c[`${LEAD}/${l.lead_id}`] && !["WON", "LOST", "NO_RESPONSE"].includes(l.pipeline_stage));
  return { today: isoDay(Date.now()), deals: list, leads_not_in_crm: leads };
}
// ---------- customers & projects (Won_Customers, Contracts, Payments, Renewals, Costs from crm/schema.md, kept on the deal entry) ----------
const STEPS = [["content", "Nhận nội dung, ảnh, logo từ khách"], ["design", "Chốt thiết kế trang chủ"], ["build", "Dựng các trang và chức năng"], ["review", "Khách xem và góp ý"],
  ["domain", "Gắn tên miền, hosting, email"], ["seo", "SEO cơ bản, Google Business, dữ liệu cấu trúc"], ["handover", "Bàn giao, hướng dẫn sử dụng"], ["accept", "Nghiệm thu"]];
const LISTS = { payments: { prefix: "PM", fields: { type: 60, amount: "n", due_date: "d", paid_at: "d", method: 60, invoice_ref: 80 } },
  renewals: { prefix: "R", fields: { item: 80, expires_at: "d", renewal_price: "n", status: ["Chưa liên hệ", "Đã nhắc", "Đã gia hạn", "Không gia hạn"], notes: 300 } },
  costs: { prefix: "CO", fields: { date: "d", category: ["API", "AI_TOKENS", "HOSTING", "DOMAIN", "ASSETS", "LABOR", "OTHER"], amount: "n", hours: "n", description: 300 } } };
const CUST_FIELDS = { commercial_model: ["", "A", "B", "C"], design_level: ["", "STARTER", "L1", "L2", "L3", "L4"], address: 300, legal_name: 160, tax_code: 20, contact_person: 120, decision_maker: 120, language: 20, website_name: 160, design_fee: "n", signed_at: "d", service_start: "d", service_end: "d", infrastructure: 300, contract_file_url: 300, notes: 2000 };
function cleanField(spec, v) {
  if (spec === "n") { if (v === "" || v == null) return null; const n = Math.round(+v); if (!(n >= 0 && n <= 1e11)) throw new Error("Số không hợp lệ"); return n; }
  if (spec === "d") { if (!v) return ""; if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new Error("Ngày không hợp lệ"); return v; }
  if (Array.isArray(spec)) { if (!spec.includes(v)) throw new Error("Giá trị không hợp lệ"); return v; }
  return String(v ?? "").trim().slice(0, spec);
}
function customerOf(key, st, idx) {
  const d = dealOf(key, st, idx), c = st.customer; if (!c) return null; const today = isoDay(Date.now());
  const paid = c.payments.filter((p) => p.paid_at).reduce((s, p) => s + (p.amount ?? 0), 0), due = c.payments.filter((p) => !p.paid_at).reduce((s, p) => s + (p.amount ?? 0), 0);
  const costs = c.costs.reduce((s, x) => s + (x.amount ?? 0), 0), done = STEPS.filter(([k]) => c.steps[k]).length;
  const nextRenewal = c.renewals.filter((r) => r.expires_at && !["Đã gia hạn", "Không gia hạn"].includes(r.status)).sort((a, b) => a.expires_at.localeCompare(b.expires_at))[0] ?? null;
  return { ...d, customer: c, contract: existsSync(join(STATE, "contracts", c.customer_id + ".html")), contract_pdf: existsSync(join(STATE, "contracts", c.customer_id + ".pdf")), steps: STEPS.map(([k, label]) => ({ key: k, label, done: c.steps[k] ?? "" })), progress: Math.round((100 * done) / STEPS.length),
    money: { contract_value: c.design_fee ?? null, cash_collected: paid, receivable: due, costs_to_date: costs, contribution_margin: paid - costs },
    overdue_payments: c.payments.filter((p) => !p.paid_at && p.due_date && p.due_date < today).length, next_renewal: nextRenewal };
}
const customers = () => { const c = crm(), idx = prospectIndex(); return Object.entries(c).map(([k, st]) => customerOf(k, st, idx)).filter(Boolean); };
// Reminders for the Founder: unpaid instalments by due date, renewals from 30 days before expiry, project end date.
function customerReminders() {
  const out = [], soon = addDays(30), today = isoDay(Date.now());
  for (const x of customers()) {
    for (const p of x.customer.payments) if (!p.paid_at && p.due_date) out.push({ key: x.key, name: x.name, date: p.due_date, what: `Thu ${p.type || "thanh toán"}${p.amount ? ` ${Number(p.amount).toLocaleString("vi-VN")} đ` : ""}`, late: p.due_date < today });
    for (const r of x.customer.renewals) if (r.expires_at && !["Đã gia hạn", "Không gia hạn"].includes(r.status) && r.expires_at <= addDays(90)) {
      const remind = isoDay(Date.parse(r.expires_at) - 30 * DAY); out.push({ key: x.key, name: x.name, date: remind < today ? today : remind, what: `Gia hạn ${r.item || ""} (hết hạn ${r.expires_at.split("-").reverse().join("/")}, ${r.status || "Chưa liên hệ"})`, late: r.expires_at < today }); }
    if (x.customer.service_end && x.progress < 100 && x.customer.service_end <= soon) out.push({ key: x.key, name: x.name, date: x.customer.service_end, what: `Hạn bàn giao dự án (${x.progress}% xong)`, late: x.customer.service_end < today });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

const DEAL_COLS = ["key", "source", "name", "industry", "stage", "stage_since", "date", "contact_person", "contact_info", "decision_maker", "design_level", "est_value", "lost_reason", "notes", "activities_count", "last_activity_at", "last_activity"];
const dealsCsv = () => toCsv(DEAL_COLS, deals().deals.map((d) => ({ ...d, activities_count: d.activities.length, last_activity_at: d.activities.at(-1)?.contacted_at ?? "", last_activity: d.activities.at(-1)?.summary ?? "" })));
const ACT_COLS = ["activity_id", "deal_key", "contacted_at", "channel", "reached_decision_maker", "summary", "customer_response", "outcome"];
const activitiesCsv = () => toCsv(ACT_COLS, deals().deals.flatMap((d) => d.activities.map((a) => ({ ...a, deal_key: d.key }))));
const icsText = (s) => String(s).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\r?\n/g, "\\n");
const icsFold = (l) => { const out = []; let b = Buffer.from(l); while (b.length > 74) { let n = 74; while ((b[n] & 0xc0) === 0x80) n--; out.push(b.subarray(0, n).toString()); b = Buffer.concat([Buffer.from(" "), b.subarray(n)]); } out.push(b.toString()); return out.join("\r\n"); };
function followupsIcs() {
  const f = followups(), stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const ev = [...f.overdue, ...f.today_items, ...f.week, ...f.later].map((i) => { const d = i.date.replace(/-/g, ""), next = new Date(Date.parse(i.date) + DAY).toISOString().slice(0, 10).replace(/-/g, "");
    return ["BEGIN:VEVENT", `UID:${i.key.replace(/[^\w.-]/g, "_")}-${d}@bizforge-console`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`,
      `SUMMARY:${icsText(`Theo dõi: ${i.name}`)}`, `DESCRIPTION:${icsText(`Giai đoạn: ${STAGE_VI[i.stage] ?? i.stage}${i.phone ? ` · ĐT ${i.phone}` : ""}${i.last_note ? ` · Lần trước: ${i.last_note}` : ""}`)}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT8H30M", `DESCRIPTION:${icsText(`Theo dõi: ${i.name}`)}`, "END:VALARM", "END:VEVENT"]; }).flat();
  for (const r of f.customers) { const d = r.date.replace(/-/g, ""), next = new Date(Date.parse(r.date) + DAY).toISOString().slice(0, 10).replace(/-/g, "");
    ev.push("BEGIN:VEVENT", `UID:${(r.key + "-" + r.what).replace(/[^\w.-]/g, "_").slice(0, 120)}-${d}@bizforge-console`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`,
      `SUMMARY:${icsText(`${r.name}: ${r.what}`)}`, "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT8H30M", `DESCRIPTION:${icsText(`${r.name}: ${r.what}`)}`, "END:VALARM", "END:VEVENT"); }
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//BizForge//Console//VI", "CALSCALE:GREGORIAN", "X-WR-CALNAME:BizForge theo dõi khách", ...ev, "END:VCALENDAR"].map(icsFold).join("\r\n") + "\r\n";
}

// ---------- jobs (scripts run as child processes, never through a shell) ----------
// ---------- Internal Estimator (Hybrid Estimation §11): versions with a price snapshot; confirmed versions are locked ----------
const EST_FILE = join(STATE, "estimates.json");
const ests = () => readJson(EST_FILE, {});
const saveEsts = (e) => { mkdirSync(STATE, { recursive: true }); writeFileSync(EST_FILE + ".tmp", JSON.stringify(e, null, 1)); renameSync(EST_FILE + ".tmp", EST_FILE); };
const EST_LEVELS = ["starter", "l1", "l2", "l3", "l4"];
function cleanDraft(d) {
  if (!EST_LEVELS.includes(d?.level)) throw new Error("level");
  const num = (v, max = 1e10) => (v === "" || v == null ? undefined : Math.min(max, Math.max(0, +v || 0)));
  const items = (Array.isArray(d.items) ? d.items : []).slice(0, 60).filter((i) => safeId(i?.id)).map((i) => ({ id: i.id, qty: num(i.qty, 10000) ?? 1,
    complexity: ["", "Simple", "Standard", "Advanced", "Custom"].includes(i.complexity) ? i.complexity || undefined : undefined,
    hours: i.hours ? Object.fromEntries(["ba", "design", "dev", "qa", "deploy"].map((r) => [r, num(i.hours[r], 1000) ?? 0])) : undefined,
    price: num(i.price), note: String(i.note ?? "").slice(0, 300) }));
  const rates = {}; for (const k of ["hour_cost", "ai_cost_per_hour", "target_margin", "floor_margin", "band_target", "band_review", "tax_pct", "sales_hours", "addon_sales_hours", "edit_usage"]) { const v = num(d.rates?.[k], 1e8); if (v != null) rates[k] = v; }
  if (d.rates?.rate_mode === "roles") rates.rate_mode = "roles";
  if (d.rates?.role_rates && typeof d.rates.role_rates === "object") { const rr = {}; for (const s of ES_STAFF) { const v = num(d.rates.role_rates[s], 1e7); if (v != null) rr[s] = v; } if (Object.keys(rr).length) rates.role_rates = rr; }
  return { kind: d.kind === "addon" ? "addon" : "contract", months_left: d.kind === "addon" ? Math.max(1, Math.min(60, Math.round(+d.months_left || 12))) : undefined, level: d.level, model: ["A", "B", "C"].includes(d.model) ? d.model : "A", years: [1, 2, 3, 5].includes(+d.years) ? +d.years : 1, items, rates,
    package_hours: num(d.package_hours, 1000), quote_price: num(d.quote_price), customer_key: String(d.customer_key ?? "").slice(0, 200), customer_name: String(d.customer_name ?? "").slice(0, 160),
    sample: safeId(d.sample) ? d.sample : "", title: String(d.title ?? "").slice(0, 160) };
}
const snapshot = (r) => { const P = pricingCfg(); return { price_version: P.version, price_approved: P.approved, extras_approved_at: P.extras?.approved_at ?? null, level_price: r.kind === "addon" ? null : P.markets.vn.prices[r.level], unit_prices: Object.fromEntries(r.lines.map((l) => [l.id, l.unit_price])), list: r.list, quoted: r.quoted, rate_mode: r.human.mode, rates: { hour_cost: r.rates.hour_cost, role_rates: r.rates.role_rates, ai_cost_per_hour: r.rates.ai_cost_per_hour } }; };
const EST_COLS = ["id", "name", "qty", "complexity", "ba", "design", "dev", "qa", "deploy", "hours", "ai_hours", "direct_cost", "unit_price", "price", "recurring_price_year", "note"];
function estimateCsv(e, v) {
  const r = estimate(v.draft);
  const rows = [{ id: "PACKAGE", name: `Gói ${r.level}`, qty: 1, hours: r.package_hours, price: r.list.package }, ...r.lines.map((l) => ({ ...l, ...l.roles, ai_hours: l.ai, direct_cost: Math.round(l.direct) }))];
  const sumRows = [["hours_total", r.hours], ["cost_total", r.cost.total], ["min_price", r.min], ["recommended_price", r.recommended], ["list_price", r.list.total], ["quoted", r.quoted], ["margin", r.margin == null ? "" : r.margin.toFixed(3)], ["band", r.band], ["group_target", r.group_target.join("-")], ["human_hours", r.human.hours], ["human_cost", r.human.cost], ["ai_hours", r.ai.hours], ["ai_cost", r.ai.cost], ["rate_mode", r.human.mode], ["renewal_margin", r.renewal?.margin?.toFixed(3) ?? ""], ["kind", r.kind], ["price_version", v.snapshot.price_version], ["status", v.status]];
  return toCsv(EST_COLS, rows) + "\n" + sumRows.map((x) => x.join(",")).join("\n") + "\n";
}

const h = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const BAND_VI = { target: "đạt mục tiêu", review: "Founder xem xét", risk: "rủi ro", loss: "lỗ" };
const vn = (n) => (n == null ? "–" : Math.round(n).toLocaleString("vi-VN") + " đ");
/** Printable internal estimate (Save as PDF from the browser). Marked internal: hours, costs and margins are not for customers. */
function printEstimate(e, v) {
  const r = estimate(v.draft);
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${h(e.id)} v${v.v}</title>
<style>body{font:14px/1.5 system-ui,sans-serif;margin:32px;color:#111}table{border-collapse:collapse;width:100%;margin:12px 0}td,th{border-bottom:1px solid #ddd;padding:6px;text-align:left}td.n,th.n{text-align:right}.warn{background:#fff3e0;padding:8px;border-radius:6px}@media print{button{display:none}}</style></head><body>
<p><b>NỘI BỘ – không gửi khách</b> · ${h(e.id)} · phiên bản ${v.v} · ${h(v.status === "confirmed" ? "đã chốt " + v.confirmed_at.slice(0, 10) : "nháp")} · bảng giá ${h(v.snapshot.price_version)}${v.snapshot.price_approved ? "" : " (chưa duyệt)"}</p>
<h1>${h(e.title || e.customer_name || "Ước tính")}</h1><p>Khách: ${h(e.customer_name || "–")} · Mẫu: ${h(v.draft.sample || "–")} · ${r.kind === "addon" ? `Bổ sung chức năng giữa kỳ (còn ${r.months_left} tháng) · gói hiện tại ${h(r.level)}` : `Gói ${h(r.level)} · Mô hình ${h(r.model)}${r.years ? ` · ${r.years} năm` : ""}`}</p>
<table><tr><th>Hạng mục</th><th class="n">SL</th><th class="n">Giờ</th><th class="n">Chi phí trực tiếp</th><th class="n">Giá</th></tr>
<tr><td>Gói ${h(r.level)} (phạm vi chuẩn)</td><td class="n">1</td><td class="n">${r.package_hours}</td><td class="n">${vn(r.cost.package)}</td><td class="n">${vn(r.list.package)}</td></tr>
${r.lines.map((l) => `<tr><td>${h(l.id)} ${h(l.name)}${r.covered.includes(l.id) ? " (đã gồm)" : ""}${l.note ? `<br><small>${h(l.note)}</small>` : ""}</td><td class="n">${l.qty}</td><td class="n">${+l.hours.toFixed(2)}</td><td class="n">${vn(l.direct)}</td><td class="n">${l.price == null ? "ES" : vn(l.price)}</td></tr>`).join("")}</table>
<table><tr><td>Tổng giờ (gói + thêm)</td><td class="n">${r.hours}</td></tr><tr><td>Bán hàng / vận hành (giờ)</td><td class="n">${r.sales_hours} / ${r.ops_hours}</td></tr>
<tr><td>Chi phí (xây dựng, bán hàng, vận hành, thuế)</td><td class="n">${vn(r.cost.build)} · ${vn(r.cost.sales)} · ${vn(r.cost.ops)} · ${vn(r.cost.tax)}</td></tr><tr><td>Tổng chi phí</td><td class="n">${vn(r.cost.total)}</td></tr>
<tr><td>Giá tối thiểu (có buffer)</td><td class="n">${vn(r.min)}</td></tr><tr><td>Giá đề xuất (biên mục tiêu)</td><td class="n">${vn(r.recommended)}</td></tr><tr><td>Giá niêm yết</td><td class="n">${vn(r.list.total)}</td></tr>
<tr><td><b>Giá báo</b></td><td class="n"><b>${vn(r.quoted)}</b></td></tr><tr><td>Biên (mức: ${h(BAND_VI[r.band] ?? r.band)})</td><td class="n">${r.margin == null ? "–" : Math.round(r.margin * 100) + "%"} · mục tiêu nhóm ${r.group_target.map((x) => Math.round(x * 100) + "%").join("–")}</td></tr>
${r.renewal ? `<tr><td>Gia hạn/năm${r.renewal.optional ? " (bảo trì tuỳ chọn)" : ""}</td><td class="n">${vn(r.renewal.price)} · biên ${Math.round(r.renewal.margin * 100)}%</td></tr>` : ""}
<tr><td>Người làm (${r.human.mode === "roles" ? "đơn giá theo vai trò" : "đơn giá chung"}) / AI</td><td class="n">${r.human.hours} giờ ${vn(r.human.cost)} · AI ${r.ai.hours} giờ ${vn(r.ai.cost)}</td></tr></table>
${r.warnings.length ? `<div class="warn">${r.warnings.map(h).join("<br>")}</div>` : ""}${r.hints.length ? `<h3>Tối ưu trước khi điều chỉnh giá</h3><ul>${r.hints.map((x) => `<li>${h(x)}</li>`).join("")}</ul>` : ""}${v.actual ? `<p>Thực tế: ${v.actual.hours} giờ (ước tính ${v.hours}, lệch ${v.actual.diff}) ${h(v.actual.note)}</p>` : ""}
<button onclick="print()">In / Lưu PDF</button></body></html>`;
}

const jobs = new Map(); let seq = 0;
function run(kind, script, args, label) {
  const id = String(++seq); const job = { id, kind, label, status: "running", log: [], started: new Date().toISOString(), ended: null, code: null };
  const p = spawn(process.execPath, [join(SCAN, script), ...args], { cwd: SCAN, env: process.env });
  const push = (b) => { for (const line of String(b).split(/\r?\n/)) if (line.trim()) job.log.push(line.slice(0, 400)); if (job.log.length > 400) job.log.splice(0, job.log.length - 400); };
  p.stdout.on("data", push); p.stderr.on("data", push);
  p.on("error", (e) => { job.status = "failed"; job.log.push(String(e)); });
  p.on("close", (code) => { job.code = code; job.status = code === 0 ? "done" : "failed"; job.ended = new Date().toISOString(); });
  jobs.set(id, job); return job;
}

// ---------- website leads (Google Sheet via the Apps Script in tools/crm-webhook) ----------
// Configured locally only: env LEADS_URL + LEADS_TOKEN, or data/console/leads-config.json {"url","token"} (data/ is gitignored).
// Read-only here: the Founder updates pipeline_stage / notes in the Sheet. The last good copy is cached for offline viewing.
const LEADS_CACHE = join(STATE, "leads-cache.json");
const leadsConfig = () => { const f = readJson(join(STATE, "leads-config.json"), {}); return { url: process.env.LEADS_URL || f.url || "", token: process.env.LEADS_TOKEN || f.token || "" }; };
const leadsHostOk = (u) => { try { const h = new URL(u); return (h.protocol === "https:" && h.hostname === "script.google.com") || (h.protocol === "http:" && ["127.0.0.1", "localhost"].includes(h.hostname)); } catch { return false; } };
async function fetchLeads() {
  const { url, token } = leadsConfig(); const cache = readJson(LEADS_CACHE, null);
  if (!url || !token) return { configured: false, leads: cache?.leads ?? [], fetched_at: cache?.fetched_at ?? null };
  if (!leadsHostOk(url)) return { configured: true, error: "LEADS_URL phải là https://script.google.com/... (hoặc máy local khi thử)", leads: cache?.leads ?? [], fetched_at: cache?.fetched_at ?? null };
  try {
    const u = new URL(url); u.searchParams.set("token", token); u.searchParams.set("limit", "300");
    const r = await fetch(u, { redirect: "follow", signal: AbortSignal.timeout(15000) }); const j = await r.json();
    if (!j.ok) throw new Error(j.error === "read_disabled" ? "Apps Script chưa bật ALLOW_READ=yes" : j.error === "unauthorized" ? "Sai token" : String(j.error));
    const out = { fetched_at: new Date().toISOString(), leads: j.leads }; writeFileSync(LEADS_CACHE, JSON.stringify(out)); return { configured: true, ...out };
  } catch (e) { return { configured: true, error: `Không tải được: ${e.message}`, leads: cache?.leads ?? [], fetched_at: cache?.fetched_at ?? null }; }
}

// ---------- business overview: one place for the whole flow, from real files only ----------
function business(all, c) {
  const count = (dir, test) => (existsSync(dir) ? readdirSync(dir).filter(test).length : 0);
  const work = { verified: all.filter((x) => x.verify).length, analysed: count(AUDITS, (h) => existsSync(join(AUDITS, h, "audit.json"))), proposals: 0, offers: 0, prototypes: 0, by_tier: { quick: 0, personal: 0, sales: 0 } };
  for (const x of all) { const d = join(SCANS, x.id);
    work.proposals += count(join(d, "proposals"), (f) => f.endsWith(".md")); work.offers += count(join(d, "proposals"), (f) => f.endsWith(".client.html"));
    for (const id of existsSync(join(d, "prototypes")) ? readdirSync(join(d, "prototypes")) : []) { const t = readJson(join(d, "prototypes", id, "prototype.json"), null); if (t) { work.prototypes++; work.by_tier[t.tier ?? "quick"]++; } } }
  const stages = Object.fromEntries(STAGES.map((k) => [k, 0])); for (const x of c) if (x.pipeline_stage) stages[x.pipeline_stage]++;
  const cs = customers(), today = isoDay(Date.now()), soon = addDays(60), sum = (f) => cs.reduce((s, x) => s + (f(x) ?? 0), 0);
  const e = Object.values(ests()), vs = e.flatMap((x) => x.versions), conf = vs.filter((v) => v.status === "confirmed"), act = vs.filter((v) => v.actual);
  const estH = act.reduce((s, v) => s + v.hours, 0), actH = act.reduce((s, v) => s + v.actual.hours, 0);
  return { work, stages,
    customers: { count: cs.length, contracts: cs.filter((x) => x.contract).length, signed: cs.filter((x) => x.customer.signed_at).length },
    money: { contract_value: sum((x) => x.money.contract_value), collected: sum((x) => x.money.cash_collected), receivable: sum((x) => x.money.receivable), costs: sum((x) => x.money.costs_to_date),
      profit: sum((x) => x.money.contribution_margin), overdue: sum((x) => x.overdue_payments), cost_hours: cs.reduce((s, x) => s + x.customer.costs.reduce((t, k) => t + (k.hours ?? 0), 0), 0) },
    renewals: { due_60d: cs.filter((x) => x.next_renewal?.expires_at && x.next_renewal.expires_at <= soon).length, overdue: cs.filter((x) => x.next_renewal?.expires_at && x.next_renewal.expires_at < today).length },
    estimates: { count: e.length, confirmed: conf.length, quoted_confirmed: conf.reduce((s, v) => s + (v.snapshot?.quoted ?? 0), 0), risk: vs.filter((v) => ["risk", "loss"].includes(v.risk)).length },
    effort: { measured: act.length, est_hours: +estH.toFixed(1), actual_hours: +actH.toFixed(1), ratio: estH ? +(actH / estH).toFixed(2) : null } };
}

// ---------- HTTP ----------
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".md": "text/markdown; charset=utf-8" };
const send = (res, code, body, type = "application/json; charset=utf-8", extra = {}) => { res.writeHead(code, { "content-type": type, "cache-control": "no-store", "x-content-type-options": "nosniff", ...extra }); res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body)); };
const bad = (res, msg) => send(res, 400, { error: msg });
const body = (req) => new Promise((ok, no) => { let s = ""; req.on("data", (d) => { s += d; if (s.length > 1e5) no(new Error("too large")); }); req.on("end", () => { try { ok(s ? JSON.parse(s) : {}); } catch (e) { no(e); } }); });
const within = (base, p) => { const r = resolve(base, p); return r.startsWith(base + sep) ? r : null; };

const server = createServer(async (req, res) => {
  // Local-only guard: refuse other hosts (DNS rebinding) and cross-site writes.
  const host = (req.headers.host || "").split(":")[0];
  if (!["localhost", "127.0.0.1"].includes(host)) return send(res, 403, { error: "local only" });
  if (req.method !== "GET" && req.headers.origin && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.origin)) return send(res, 403, { error: "bad origin" });
  const url = new URL(req.url, "http://localhost"); const path = decodeURIComponent(url.pathname);
  try {
    if (path === "/api/overview") {
      const all = scans(), c = Object.values(crm()), cat = catalog();
      return send(res, 200, { scans: all, industries: industries(), stages: STAGES, checks: CHECKS, youtube_key: !!(process.env.YOUTUBE_API_KEY || existsSync(join(STATE, "youtube-key.txt"))),
        totals: { candidates: all.reduce((s, x) => s + (x.unique || 0), 0), reviewed: all.reduce((s, x) => s + (x.kept_for_review || 0), 0),
          checked: c.filter((x) => x.founder_check).length, checked_ok: c.filter((x) => x.founder_check === "OK").length,
          approved: c.filter((x) => STAGES.indexOf(x.pipeline_stage) >= 2 && !["LOST", "NO_RESPONSE"].includes(x.pipeline_stage)).length,
          contacted: c.filter((x) => STAGES.indexOf(x.pipeline_stage) >= 4 && x.pipeline_stage !== "NO_RESPONSE" && x.pipeline_stage !== "LOST").length,
          won: c.filter((x) => x.pipeline_stage === "WON").length, followups_due: c.filter((x) => x.next_follow_up && x.next_follow_up <= isoDay(Date.now())).length,
          samples: cat.filter((s) => s.status === "live").length, references: references().length,
          leads: (readJson(LEADS_CACHE, {}).leads ?? []).length, leads_new: (readJson(LEADS_CACHE, {}).leads ?? []).filter((l) => l.pipeline_stage === "RESPONDED").length },
        business: business(all, c) });
    }
    let m;
    if ((m = path.match(/^\/api\/scans\/([^/]+)\/prospects$/)) && safeId(m[1])) {
      const list = prospects(m[1]);
      return send(res, 200, list.map((p) => ({ ...p, suggested: pickSamples(catalog().filter((s) => s.status === "live"), p.industry, 3).map((s) => s.code) })));
    }
    if ((m = path.match(/^\/api\/scans\/([^/]+)\/export\.csv$/)) && safeId(m[1])) {
      const list = prospects(m[1]); const cols = [...Object.keys(parseCsv(readFileSync(join(SCANS, m[1], "prospects.csv"), "utf8"))[0] ?? {}).filter((k) => k !== "founder_check"), "founder_check", "pipeline_stage", "next_follow_up", "crm_notes", "chosen_samples"];
      return send(res, 200, toCsv(cols, list.map((p) => ({ ...p, chosen_samples: p.chosen_samples.join(" ") }))), "text/csv; charset=utf-8", { "content-disposition": `attachment; filename="${m[1]}-crm.csv"` });
    }
    if ((m = path.match(/^\/api\/scans\/([^/]+)\/proposals\/([^/]+)$/)) && safeId(m[1]) && safeId(m[2])) {
      const f = join(SCANS, m[1], "proposals", m[2] + ".md"); return existsSync(f) ? send(res, 200, readFileSync(f, "utf8"), TYPES[".md"]) : send(res, 404, { error: "chưa có" });
    }
    if (path === "/api/crm" && req.method === "POST") {
      const b = await body(req); if (!safeId(b.scan) || !safeId(b.id)) return bad(res, "id");
      const key = `${b.scan}/${b.id}`, c = crm(), cur = c[key] ?? { history: [] }, at = new Date().toISOString();
      if (b.pipeline_stage !== undefined) { if (!STAGES.includes(b.pipeline_stage)) return bad(res, "stage"); if (b.pipeline_stage !== cur.pipeline_stage) cur.history.push({ at, stage: b.pipeline_stage }); cur.pipeline_stage = b.pipeline_stage; }
      if (b.founder_check !== undefined) { if (!CHECKS.includes(b.founder_check)) return bad(res, "check"); cur.founder_check = b.founder_check; }
      if (b.notes !== undefined) cur.notes = String(b.notes).slice(0, 4000);
      if (b.website_founder !== undefined) { // Founder's own check: the real website, or "searched, has no website"
        const w = b.website_founder; if (!w || !w.status) delete cur.website_founder;
        else if (w.status === "NONE_CONFIRMED") { cur.website_founder = { status: "NONE_CONFIRMED", at }; cur.history.push({ at, note: "Founder xác nhận: chưa có website" }); }
        else if (w.status === "FOUND") { let u; try { u = new URL(String(w.url)); } catch { return bad(res, "URL website không hợp lệ"); } if (!/^https?:$/.test(u.protocol)) return bad(res, "Chỉ http/https");
          cur.website_founder = { status: "FOUND", url: u.href, at }; cur.history.push({ at, note: `Founder xác nhận website ${u.hostname}` }); }
        else return bad(res, "website_founder");
      }
      if (b.next_follow_up !== undefined) { if (b.next_follow_up && !/^\d{4}-\d{2}-\d{2}$/.test(b.next_follow_up)) return bad(res, "date"); cur.next_follow_up = b.next_follow_up; }
      if (b.chosen_samples !== undefined) { const ok = new Set(catalog().map((s) => s.code)); cur.chosen_samples = [].concat(b.chosen_samples).filter((x) => ok.has(x)).slice(0, 4); }
      const txt = (v, n) => String(v ?? "").trim().slice(0, n);
      if (b.contact_person !== undefined) cur.contact_person = txt(b.contact_person, 120);
      if (b.contact_info !== undefined) cur.contact_info = txt(b.contact_info, 160);
      if (b.lost_reason !== undefined) cur.lost_reason = txt(b.lost_reason, 300);
      if (b.decision_maker !== undefined) { if (!YES_NO.includes(b.decision_maker)) return bad(res, "decision_maker"); cur.decision_maker = b.decision_maker; }
      if (b.design_level !== undefined) { if (!LEVELS.includes(b.design_level)) return bad(res, "level"); cur.design_level = b.design_level; }
      if (b.est_value !== undefined) { if (b.est_value === "" || b.est_value === null) { delete cur.est_value; delete cur.est_value_price; } else { const v = Math.round(+b.est_value); if (!(v >= 0 && v <= 1e11)) return bad(res, "value");
        // A value taken from the price hint keeps the price version it came from; a hand-typed value drops it.
        if (v !== cur.est_value || b.price_version) { if (b.price_version === PRICE.version) cur.est_value_price = { version: PRICE.version, approved: PRICE.approved, at }; else delete cur.est_value_price; }
        cur.est_value = v; } }
      if (b.activity) { // Sales_Activities row (crm/schema.md): what the Founder did himself, outside the Console
        const a = b.activity; if (!CHANNELS.includes(a.channel)) return bad(res, "channel");
        if (a.outcome && !STAGES.includes(a.outcome)) return bad(res, "outcome"); if (!txt(a.summary, 1000)) return bad(res, "summary");
        cur.activities ??= []; const n = Object.values(c).reduce((m, x) => m + (x.activities?.length ?? 0), 0) + 1;
        cur.activities.push({ activity_id: `SA-${String(n).padStart(4, "0")}`, contacted_at: at, channel: a.channel, reached_decision_maker: YES_NO.includes(a.reached_decision_maker) ? a.reached_decision_maker : "UNKNOWN",
          summary: txt(a.summary, 1000), customer_response: txt(a.customer_response, 1000), outcome: a.outcome ?? "" });
        if (a.outcome && a.outcome !== cur.pipeline_stage) { b.pipeline_stage = a.outcome; cur.history.push({ at, stage: a.outcome }); cur.pipeline_stage = a.outcome; }
      }
      if (b.snooze_days !== undefined) { const n = +b.snooze_days; if (!(n >= 1 && n <= 60)) return bad(res, "days"); cur.next_follow_up = addDays(n); }
      if (b.done) { cur.next_follow_up = ""; }
      if (b.pipeline_stage !== undefined && b.next_follow_up === undefined && b.snooze_days === undefined) { // stage change without a date from the Founder
        if (CLOSED.includes(b.pipeline_stage)) cur.next_follow_up = "";
        else if (AUTO_FU[b.pipeline_stage] && !cur.next_follow_up) { cur.next_follow_up = addDays(AUTO_FU[b.pipeline_stage]); cur.auto_follow_up = true; }
      }
      if (b.log) cur.history.push({ at, note: String(b.log).slice(0, 500) });
      cur.updated_at = at; c[key] = cur; saveCrm(c); return send(res, 200, cur);
    }
    if (path === "/api/jobs/scan" && req.method === "POST") {
      const b = await body(req), ind = industries();
      if (!ind[b.industry]) return bad(res, "Ngành không hợp lệ");
      const area = String(b.area ?? "").trim(); if (area.length < 2 || area.length > 120) return bad(res, "Khu vực 2–120 ký tự");
      const limit = Math.max(5, Math.min(500, +b.limit || 100));
      const args = ["--industry", b.industry, "--area", area, "--limit", String(limit), ...(b.checkWeb ? ["--check-web"] : [])];
      return send(res, 200, run("scan", "scan.mjs", args, `Quét ${ind[b.industry].label ?? b.industry} · ${area}`));
    }
    if (path === "/api/jobs/verify" && req.method === "POST") { // activity, website check, discovery, analyzer, re-score (tools/scan/verify.mjs)
      const b = await body(req); if (!safeId(b.scan) || !existsSync(join(SCANS, b.scan, "prospects.csv"))) return bad(res, "scan");
      const ids = [].concat(b.ids ?? []).filter(safeId).slice(0, 50), top = Math.max(1, Math.min(100, +b.top || 20));
      const args = [join(SCANS, b.scan, "prospects.csv"), ...(ids.length ? ["--ids", ids.join(",")] : ["--top", String(top)]), ...(b.lighthouse ? [] : ["--no-lighthouse"])];
      return send(res, 200, run("verify", "verify.mjs", args, `Xác minh ${ids.length ? ids.join(", ") : "top " + top} · ${b.scan}`));
    }
    if (path === "/api/jobs/creators" && req.method === "POST") { // YouTube creators (free API key, see tools/scan/lib/providers/youtube.mjs)
      const b = await body(req), q = String(b.query ?? "").trim(); if (q.length < 2 || q.length > 80) return bad(res, "Chủ đề 2–80 ký tự");
      const limit = Math.max(5, Math.min(150, +b.limit || 50));
      return send(res, 200, run("scan", "creators.mjs", ["--query", q, "--limit", String(limit)], `Quét creator YouTube · ${q}`));
    }
    if (path === "/api/jobs/analyze" && req.method === "POST") {
      const b = await body(req); let u; try { u = new URL(b.url); } catch { return bad(res, "URL không hợp lệ"); }
      if (!/^https?:$/.test(u.protocol)) return bad(res, "Chỉ http/https");
      return send(res, 200, run("analyze", "analyze.mjs", [u.href, ...(b.fast ? ["--no-lighthouse"] : [])], `Phân tích ${u.hostname}`));
    }
    if (path === "/api/jobs/proposal" && req.method === "POST") {
      const b = await body(req); if (!safeId(b.scan) || !safeId(b.id)) return bad(res, "id");
      const st = crm()[`${b.scan}/${b.id}`];
      const args = [join(SCANS, b.scan, "prospects.csv"), "--ids", b.id, ...(st?.chosen_samples?.length ? ["--samples", st.chosen_samples.join(",")] : [])];
      return send(res, 200, run("proposal", "proposal.mjs", args, `Đề xuất ${b.id}`));
    }
    if (path === "/api/jobs/offer" && req.method === "POST") { // customer-facing HTML + PDF (draft unless final)
      const b = await body(req); if (!safeId(b.scan) || !safeId(b.id)) return bad(res, "id");
      const st = crm()[`${b.scan}/${b.id}`];
      const args = [join(SCANS, b.scan, "prospects.csv"), "--ids", b.id, ...(st?.chosen_samples?.length ? ["--samples", st.chosen_samples.join(",")] : []), ...(b.final ? ["--final"] : [])];
      return send(res, 200, run("offer", "offer.mjs", args, `Bản gửi khách ${b.id}${b.final ? " (chính thức)" : " (nháp)"}`));
    }
    if ((m = path.match(/^\/api\/scans\/([^/]+)\/offers\/([^/]+)\.(html|pdf)$/)) && safeId(m[1]) && safeId(m[2])) {
      const f = join(SCANS, m[1], "proposals", `${m[2]}.client.${m[3]}`); if (!existsSync(f)) return send(res, 404, { error: "chưa có" });
      return send(res, 200, readFileSync(f), m[3] === "pdf" ? "application/pdf" : TYPES[".html"], m[3] === "pdf" ? { "content-disposition": `inline; filename="${m[2]}-de-xuat.pdf"` } : { "content-security-policy": "default-src 'none'; img-src data:; style-src 'unsafe-inline'" });
    }
    if (path === "/api/jobs/prototype" && req.method === "POST") { // personalised demo from a concept sample (tools/scan/prototype.mjs)
      const b = await body(req); if (!safeId(b.scan) || !safeId(b.id)) return bad(res, "id");
      if (!catalog().some((s) => s.code === b.sample && s.status === "live" && s.href.startsWith("/vi/concepts/"))) return bad(res, "Mẫu không hợp lệ");
      const brand = String(b.brand ?? "").trim(); if (brand.length > 40 || /[\u0000-\u001f<>]/.test(brand)) return bad(res, "Tên ngắn tối đa 40 ký tự");
      if (b.accent && !/^#[0-9a-f]{6}$/i.test(b.accent)) return bad(res, "Màu không hợp lệ");
      const tier = ["quick", "personal", "sales"].includes(b.tier) ? b.tier : "quick";
      const args = [join(SCANS, b.scan, "prospects.csv"), "--id", b.id, "--sample", b.sample, "--tier", tier, ...(brand ? ["--brand", brand] : []), ...(b.accent ? ["--accent", b.accent] : [])];
      if (tier !== "quick") { // Founder-entered content only; saved next to the demo so the next run starts from it
        const c = b.content ?? {}, txt = (v, n) => String(v ?? "").replace(/[\u0000-\u0008\u000b-\u001f<>]/g, "").trim().slice(0, n);
        const services = String(c.services ?? "").split("\n").map((l) => l.split(/\s+[—–|-]\s+/).map((x) => txt(x, 120))).filter((x) => x[0]).slice(0, 12)
          .map(([name, price, ...note]) => ({ name, price: price ?? "", note: note.join(" — ") }));
        const images = String(c.images ?? "").split(/\s+/).filter((u) => /^https?:\/\/[^\s"'<>]+$/.test(u)).slice(0, 6);
        const content = { tagline: txt(c.tagline, 120), lede: txt(c.lede, 400), cta: txt(c.cta, 30), services, services_source: txt(c.services_source, 160), images,
          ...(c.hours ? { hours: txt(c.hours, 120) } : {}), ...(c.address ? { address: txt(c.address, 200) } : {}), saved_at: new Date().toISOString() };
        const dir = join(SCANS, b.scan, "prototypes", b.id); mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, "content.json"), JSON.stringify(content, null, 1));
        args.push("--content", join(dir, "content.json"));
      }
      return send(res, 200, run("prototype", "prototype.mjs", args, `Bản demo ${b.id} (${b.sample}, ${{ quick: "nhanh", personal: "cá nhân hoá", sales: "sẵn sàng bán" }[tier]})`));
    }
    if ((m = path.match(/^\/files\/proto\/([^/]+)\/([^/]+)\/(desktop|mobile|desktop-full|mobile-full)\.jpg$/)) && safeId(m[1]) && safeId(m[2])) {
      const f = join(SCANS, m[1], "prototypes", m[2], m[3] + ".jpg"); return existsSync(f) ? send(res, 200, readFileSync(f), TYPES[".jpg"]) : send(res, 404, "not found", "text/plain");
    }
    if ((m = path.match(/^\/files\/proto\/([^/]+)\/([^/]+)\/demo\.mhtml$/)) && safeId(m[1]) && safeId(m[2])) { // download: open in Chrome/Edge
      const f = join(SCANS, m[1], "prototypes", m[2], "demo.mhtml"); return existsSync(f) ? send(res, 200, readFileSync(f), "multipart/related", { "content-disposition": `attachment; filename="${m[2]}-demo.mhtml"` }) : send(res, 404, "not found", "text/plain");
    }
    if ((m = path.match(/^\/api\/jobs\/(\d+)$/))) { const j = jobs.get(m[1]); return j ? send(res, 200, j) : send(res, 404, { error: "no job" }); }
    if (path === "/api/jobs") return send(res, 200, [...jobs.values()].reverse().map(({ log, ...j }) => ({ ...j, last: log.at(-1) })));
    if (path === "/api/deals") return send(res, 200, deals());
    if (path === "/api/deals.csv") return send(res, 200, dealsCsv(), "text/csv; charset=utf-8", { "content-disposition": 'attachment; filename="bizforge-deals.csv"' });
    if (path === "/api/activities.csv") return send(res, 200, activitiesCsv(), "text/csv; charset=utf-8", { "content-disposition": 'attachment; filename="bizforge-sales-activities.csv"' });
    if (path === "/api/deals/from-lead" && req.method === "POST") { // copy a website lead (from the cached Sheet read) into the local CRM
      const b = await body(req); if (!safeId(b.lead_id)) return bad(res, "id");
      const l = (readJson(LEADS_CACHE, {}).leads ?? []).find((x) => x.lead_id === b.lead_id); if (!l) return send(res, 404, { error: "Không thấy khách này trong bản lưu, bấm Tải lại ở mục Khách liên hệ" });
      const c = crm(), key = `${LEAD}/${l.lead_id}`; if (c[key]) return send(res, 200, c[key]);
      const at = new Date().toISOString(), t = (v, n) => String(v ?? "").slice(0, n);
      c[key] = { snapshot: { name: t(l.business || l.name, 160), person: t(l.name, 120), contact: t(l.contact, 160), industry: t(l.industry, 120), link: t(l.link, 300), interest: t(l.interest, 200), message: t(l.message, 2000), received_at: l.received_at, page_lang: l.page_lang },
        contact_person: t(l.name, 120), contact_info: t(l.contact, 160), pipeline_stage: "RESPONDED", next_follow_up: isoDay(Date.now()), history: [{ at, stage: "RESPONDED" }, { at, note: `Nhận từ form website (${l.lead_id})` }], updated_at: at };
      saveCrm(c); return send(res, 200, c[key]);
    }
    if (path === "/api/customers") return send(res, 200, { steps: STEPS, lists: Object.fromEntries(Object.entries(LISTS).map(([k, v]) => [k, v.fields])), customers: customers() });
    if (path === "/api/customer" && req.method === "POST") {
      const b = await body(req); if (!safeId(b.scan) || !safeId(b.id)) return bad(res, "id");
      const key = `${b.scan}/${b.id}`, c = crm(), st = c[key]; if (!st) return bad(res, "Chưa có trong CRM");
      const at = new Date().toISOString(); // next id = highest existing number + 1, so deleting an item never reuses an id
      const n = (pre) => { const ids = Object.values(c).flatMap((x) => [x.customer?.customer_id, ...Object.keys(LISTS).flatMap((k) => (x.customer?.[k] ?? []).map((i) => i.id))]).filter((v) => v?.startsWith(pre + "-"));
        return `${pre}-${String(Math.max(0, ...ids.map((v) => +v.split("-")[1] || 0)) + 1).padStart(4, "0")}`; };
      try {
        if (!st.customer) { st.customer = { customer_id: n("C"), won_at: isoDay(Date.now()), currency: "VND", steps: {}, payments: [], renewals: [], costs: [] }; st.history ??= []; st.history.push({ at, note: `Tạo hồ sơ khách hàng ${st.customer.customer_id}` }); }
        const cu = st.customer;
        if (b.apply_estimate) { // a confirmed estimate becomes the quote on file: value, package, model and its price snapshot
          if (cu.signed_snapshot) return bad(res, "Hợp đồng đã ký: không thay báo giá. Tạo phụ lục hoặc bổ sung chức năng giữa kỳ.");
          const all = ests(), e = all[b.apply_estimate.id], v = e?.versions.find((x) => x.v === +b.apply_estimate.v);
          if (!v || v.status !== "confirmed") return bad(res, "Chỉ áp dụng ước tính đã chốt.");
          if (e.customer_key && e.customer_key !== key) return bad(res, "Ước tính thuộc khách khác.");
          const r = estimate(v.draft);
          if (r.kind === "addon") return bad(res, "Ước tính bổ sung giữa kỳ: ghi vào thanh toán/gia hạn, không thay giá trị hợp đồng.");
          Object.assign(cu, { design_fee: v.snapshot.quoted, design_level: r.level.toUpperCase(), commercial_model: r.model, estimate_ref: `${e.id}/v${v.v}`,
            quote_snapshot: { ...v.snapshot, estimate_id: e.id, estimate_v: v.v, years: r.years, extras: v.draft.items.map((i) => ({ id: i.id, qty: i.qty ?? 1 })), applied_at: at } });
          st.history ??= []; st.history.push({ at, note: `Áp dụng ước tính ${e.id} bản ${v.v} (bảng giá ${v.snapshot.price_version})` });
        }
        const wasSigned = cu.signed_at;
        for (const [k, spec] of Object.entries(CUST_FIELDS)) if (b.patch?.[k] !== undefined) cu[k] = cleanField(spec, b.patch[k]);
        // Signing freezes the price version and the quote: later price-list changes never touch a signed contract.
        if (cu.signed_at && !cu.signed_snapshot) cu.signed_snapshot = { at, signed_at: cu.signed_at, design_fee: cu.design_fee ?? null, design_level: cu.design_level ?? "", commercial_model: cu.commercial_model ?? "",
          estimate_ref: cu.estimate_ref ?? null, price_version: cu.quote_snapshot?.price_version ?? PRICE.version, price_approved: cu.quote_snapshot?.price_approved ?? PRICE.approved, extras_approved_at: PRICE.extras?.approved_at ?? null, quote: cu.quote_snapshot ?? null };
        if (!cu.signed_at && wasSigned && cu.signed_snapshot) { st.history ??= []; st.history.push({ at, note: `Bỏ ngày ký ${wasSigned}: huỷ bản chốt giá ${cu.signed_snapshot.price_version}` }); delete cu.signed_snapshot; }
        if (b.step) { if (!STEPS.some(([k]) => k === b.step)) return bad(res, "step"); cu.steps[b.step] = b.done ? isoDay(Date.now()) : ""; }
        if (b.list) {
          const L = LISTS[b.list]; if (!L) return bad(res, "list"); const arr = cu[b.list];
          if (b.remove) { const i = arr.findIndex((x) => x.id === b.remove); if (i >= 0) arr.splice(i, 1); }
          else { const item = b.item_id ? arr.find((x) => x.id === b.item_id) : { id: n(L.prefix) }; if (!item) return bad(res, "item");
            for (const [k, spec] of Object.entries(L.fields)) if (b.item?.[k] !== undefined) item[k] = cleanField(spec, b.item[k]);
            if (!b.item_id) arr.push(item); }
        }
      } catch (e) { return bad(res, e.message); }
      st.updated_at = at; c[key] = st; saveCrm(c); return send(res, 200, customerOf(key, st, prospectIndex()));
    }
    if (path === "/api/jobs/contract" && req.method === "POST") { // contract draft from the customer profile (always a draft)
      const b = await body(req); if (!safeId(b.scan) || !safeId(b.id) || !crm()[`${b.scan}/${b.id}`]?.customer) return bad(res, "Chưa có hồ sơ khách hàng");
      return send(res, 200, run("contract", "contract.mjs", ["--key", `${b.scan}/${b.id}`], `Hợp đồng nháp ${b.id}`));
    }
    if ((m = path.match(/^\/files\/contracts\/(C-\d{4})\.(html|pdf)$/))) {
      const f = join(STATE, "contracts", `${m[1]}.${m[2]}`); if (!existsSync(f)) return send(res, 404, "not found", "text/plain");
      return send(res, 200, readFileSync(f), m[2] === "pdf" ? "application/pdf" : TYPES[".html"], m[2] === "html" ? { "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'" } : {});
    }
    // Settings: local config files in data/console (gitignored). Secrets are write-only: the API never returns them.
    if (path === "/api/settings" && req.method === "GET") {
      const contact = readJson(join(STATE, "contact.json"), {}), lc = leadsConfig();
      return send(res, 200, { contact, contact_ok: !!(contact.phone || contact.email || contact.zalo), youtube_key: !!(process.env.YOUTUBE_API_KEY || existsSync(join(STATE, "youtube-key.txt"))),
        youtube_from_env: !!process.env.YOUTUBE_API_KEY, leads_url: lc.url, leads_token: !!lc.token, leads_from_env: !!(process.env.LEADS_URL || process.env.LEADS_TOKEN) });
    }
    if (path === "/api/settings" && req.method === "POST") {
      const b = await body(req), t = (v, n) => String(v ?? "").trim().slice(0, n);
      if (b.contact) { const keys = ["brand", "contact_name", "role", "phone", "zalo", "email", "website", "legal_name", "tax_id", "address"]; const cur = readJson(join(STATE, "contact.json"), {});
        for (const k of keys) if (b.contact[k] !== undefined) cur[k] = t(b.contact[k], k === "address" ? 300 : 160);
        if (cur.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cur.email)) return bad(res, "Email không hợp lệ");
        mkdirSync(STATE, { recursive: true }); writeFileSync(join(STATE, "contact.json"), JSON.stringify(cur, null, 1)); }
      if (b.youtube_key !== undefined) { const k = t(b.youtube_key, 100); if (k && !/^[\w-]{20,100}$/.test(k)) return bad(res, "API key không đúng dạng"); const f = join(STATE, "youtube-key.txt");
        if (k) writeFileSync(f, k, { mode: 0o600 }); else if (existsSync(f)) unlinkSync(f); }
      if (b.leads) { const cur = readJson(join(STATE, "leads-config.json"), {}); if (b.leads.url !== undefined) { const u = t(b.leads.url, 300); if (u && !leadsHostOk(u)) return bad(res, "URL phải là https://script.google.com/..."); cur.url = u; }
        if (b.leads.token) cur.token = t(b.leads.token, 200); mkdirSync(STATE, { recursive: true }); writeFileSync(join(STATE, "leads-config.json"), JSON.stringify(cur, null, 1), { mode: 0o600 }); }
      return send(res, 200, { ok: true });
    }
    if (path === "/api/followups") return send(res, 200, followups());
    if (path === "/api/followups.ics") return send(res, 200, followupsIcs(), "text/calendar; charset=utf-8", { "content-disposition": 'attachment; filename="bizforge-theo-doi.ics"' });
    if (path === "/api/leads") return send(res, 200, await fetchLeads());
    if (path === "/api/samples") return send(res, 200, catalog());
    // Draft prices from the central config (same as the website). The Console shows them as suggestions, never as an approved quote.
    if (path === "/api/pricing") return send(res, 200, { approved: PRICE.approved, version: PRICE.version, extras_approved_at: PRICE.extras?.approved_at ?? null,
      levels: Object.fromEntries(PLEVELS.map((l) => [l.toUpperCase(), { A1: pquote({ level: l, model: "A", years: 1 }).total, A3: pquote({ level: l, model: "A", years: 3 }).total, B_month: PRICE.markets.vn.prices[l].monthly, C: pquote({ level: l, model: "C" }).total, renewal: PRICE.markets.vn.prices[l].renewal }])) });
    if (path === "/api/estimation") return send(res, 200, { catalog: esCatalog(), defaults: esDefaults(), levels: EST_LEVELS, price_version: pricingCfg().version });
    if (path === "/api/estimate/calc" && req.method === "POST") return send(res, 200, estimate(cleanDraft(await body(req))));
    if (path === "/api/estimates" && req.method === "GET") return send(res, 200, Object.values(ests()).filter((e) => !url.searchParams.get("customer_key") || e.customer_key === url.searchParams.get("customer_key")).map((e) => ({ id: e.id, title: e.title, customer_name: e.customer_name, customer_key: e.customer_key, created_at: e.created_at,
      versions: e.versions.map((v) => ({ v: v.v, saved_at: v.saved_at, status: v.status, quoted: v.snapshot.quoted, list: v.snapshot.list.total, risk: v.risk, margin: v.margin, hours: v.hours, actual: v.actual ?? null, price_version: v.snapshot.price_version })) })).sort((a, b) => b.created_at.localeCompare(a.created_at)));
    if (path === "/api/estimates" && req.method === "POST") {
      const b = await body(req), draft = cleanDraft(b.draft ?? b), r = estimate(draft), all = ests();
      let id = safeId(b.id) && all[b.id] ? b.id : `ES-${isoDay(Date.now()).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6)}`;
      const e = all[id] ?? (all[id] = { id, created_at: new Date().toISOString(), versions: [] });
      Object.assign(e, { title: draft.title || e.title || "", customer_name: draft.customer_name, customer_key: draft.customer_key });
      const v = { v: e.versions.length + 1, saved_at: new Date().toISOString(), status: "draft", draft, snapshot: snapshot(r), hours: r.hours, risk: r.risk, margin: r.margin, min: r.min, recommended: r.recommended };
      e.versions.push(v); saveEsts(all); return send(res, 200, { id, v: v.v });
    }
    let em = path.match(/^\/api\/estimates\/([\w.-]+)(?:\/(\d+))?(\.csv|\/print|\/confirm|\/actual|\/delete)?$/);
    if (em) {
      const all = ests(), e = all[em[1]]; if (!e) return send(res, 404, { error: "not found" });
      const v = em[2] ? e.versions.find((x) => x.v === +em[2]) : e.versions.at(-1); if (!v && em[3] !== "/delete") return send(res, 404, { error: "no version" });
      if (!em[3] && req.method === "GET") return send(res, 200, { ...e, version: v, result: estimate(v.draft) });
      if (em[3] === ".csv") return send(res, 200, "\ufeff" + estimateCsv(e, v), "text/csv; charset=utf-8", { "content-disposition": `attachment; filename="${e.id}-v${v.v}.csv"` });
      if (em[3] === "/print") return send(res, 200, printEstimate(e, v), "text/html; charset=utf-8");
      if (req.method !== "POST") return send(res, 405, { error: "method" });
      const b = await body(req);
      if (em[3] === "/confirm") {
        if (v.status === "confirmed") return bad(res, "đã chốt");
        const r = estimate(v.draft);
        const reason = String(b.reason ?? "").trim().slice(0, 500);
        // Founder 17/12: price below total cost is never confirmed; below 25% (or a loss if the buffer is used) needs a written reason.
        if (r.risk === "loss") return bad(res, "Giá báo thấp hơn tổng chi phí: không thể chốt. Tối ưu phạm vi/tái sử dụng hoặc điều chỉnh ES.");
        if (r.risk === "risk" && reason.length < 10) return bad(res, "Biên dưới 25% (rủi ro): cần ghi lý do (ít nhất 10 ký tự) để chốt.");
        Object.assign(v, { status: "confirmed", confirmed_at: new Date().toISOString(), reason }); saveEsts(all); return send(res, 200, { ok: true });
      }
      if (em[3] === "/actual") {
        const hours = Math.min(10000, Math.max(0, +b.hours || 0)); if (!hours) return bad(res, "hours");
        v.actual = { hours, note: String(b.note ?? "").slice(0, 500), at: new Date().toISOString(), diff: +(hours - v.hours).toFixed(2), ratio: +(hours / v.hours).toFixed(2) };
        saveEsts(all); return send(res, 200, v.actual);
      }
      if (em[3] === "/delete") { if (e.versions.some((x) => x.status === "confirmed")) return bad(res, "Có phiên bản đã chốt: không xoá."); delete all[e.id]; saveEsts(all); return send(res, 200, { ok: true }); }
    }
    if (path === "/api/references") return send(res, 200, references());
    if (path.startsWith("/files/audits/")) { // audit screenshots only
      const f = within(AUDITS, path.slice("/files/audits/".length)); if (!f || !/\.(jpg|png)$/.test(f) || !existsSync(f)) return send(res, 404, "not found", "text/plain");
      return send(res, 200, readFileSync(f), TYPES[extname(f)]);
    }
    if (path.startsWith("/files/thumbs/")) { // reference thumbnails
      const f = within(join(ROOT, "specs/007-reference-library/thumbs"), path.slice("/files/thumbs/".length)); if (!f || !existsSync(f)) return send(res, 404, "not found", "text/plain");
      return send(res, 200, readFileSync(f), TYPES[extname(f)] ?? "application/octet-stream");
    }
    if (path.startsWith("/files/web/")) { // sample screenshots from the website's public folder (images only)
      const f = within(join(ROOT, "apps/website/public"), path.slice("/files/web/".length)); if (!f || !/\.(webp|jpg|png)$/.test(f) || !existsSync(f)) return send(res, 404, "not found", "text/plain");
      return send(res, 200, readFileSync(f), extname(f) === ".webp" ? "image/webp" : TYPES[extname(f)]);
    }
    const f = path === "/" ? join(PUB, "index.html") : within(PUB, path.slice(1));
    if (f && existsSync(f) && statSync(f).isFile()) return send(res, 200, readFileSync(f), TYPES[extname(f)] ?? "application/octet-stream");
    return send(res, 404, { error: "not found" });
  } catch (e) { return send(res, 500, { error: String(e.message || e) }); }
});
server.listen(PORT, "127.0.0.1", () => console.log(`BizForge Management Console: http://localhost:${PORT}  (chỉ máy này truy cập được, Ctrl+C để dừng)`));
