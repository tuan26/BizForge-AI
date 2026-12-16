#!/usr/bin/env node
// BizForge Management Console (MVP). Local only: listens on 127.0.0.1, never public.
//   node tools/console/server.mjs [--port 4300]   → http://localhost:4300
// Reuses the Business Engine scripts in tools/scan (scan, analyze, proposal) and the data they write in data/.
// Console state (pipeline stage, notes, follow-ups, Founder checks, chosen samples) is saved in data/console/crm.json,
// with field names from crm/schema.md so it can move to SQLite/PostgreSQL later. Nothing is sent to any business.
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, statSync, renameSync } from "node:fs";
import { join, resolve, extname, sep } from "node:path";
import { parseCsv, toCsv } from "../scan/lib/csv.mjs";
import { pickSamples } from "../scan/lib/samples.mjs";

const ROOT = resolve(import.meta.dirname, "../..");
const SCAN = join(ROOT, "tools/scan"), DATA = join(ROOT, "data"), SCANS = join(DATA, "scans"), AUDITS = join(DATA, "audits"), STATE = join(DATA, "console");
const PUB = join(import.meta.dirname, "public");
const argv = process.argv.slice(2); const PORT = +(argv[argv.indexOf("--port") + 1] || 4300) || 4300;
mkdirSync(STATE, { recursive: true });

// ---------- data access ----------
const readJson = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const CRM_FILE = join(STATE, "crm.json");
const crm = () => readJson(CRM_FILE, {});
const saveCrm = (c) => { writeFileSync(CRM_FILE + ".tmp", JSON.stringify(c, null, 1)); renameSync(CRM_FILE + ".tmp", CRM_FILE); };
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
    .map((id) => ({ id, ...readJson(join(SCANS, id, "summary.json"), {}) })).sort((a, b) => String(b.run_at).localeCompare(String(a.run_at)));
}
function prospects(scanId) {
  const dir = join(SCANS, scanId); const rows = parseCsv(readFileSync(join(dir, "prospects.csv"), "utf8"));
  const ev = existsSync(join(dir, "evidence.jsonl")) ? Object.fromEntries(readFileSync(join(dir, "evidence.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => { const o = JSON.parse(l); return [o.prospect_id, o]; })) : {};
  const c = crm();
  return rows.map((r) => {
    const key = `${scanId}/${r.prospect_id}`, st = c[key] ?? {}, host = hostSlug(r.website_url);
    const audit = host && existsSync(join(AUDITS, host, "audit.json")) ? readJson(join(AUDITS, host, "audit.json"), null) : null;
    return { ...r, key, scan: scanId, pipeline_stage: st.pipeline_stage ?? "DISCOVERED", crm_notes: st.notes ?? "", next_follow_up: st.next_follow_up ?? "",
      founder_check: st.founder_check ?? r.founder_check ?? "", chosen_samples: st.chosen_samples ?? [], history: st.history ?? [],
      evidence: ev[r.prospect_id]?.evidence ?? [], audit: audit && { host, ...audit.row, _detail: undefined, issues: audit.row?._detail?.issues?.map((i) => i.text) ?? [] },
      proposal: existsSync(join(dir, "proposals", r.prospect_id + ".md")), offer: existsSync(join(dir, "proposals", r.prospect_id + ".client.html")),
      offer_pdf: existsSync(join(dir, "proposals", r.prospect_id + ".client.pdf")) };
  });
}

// ---------- follow-ups (reminders for the Founder; nothing is sent to anyone) ----------
// Dates are the Founder's local calendar days (the Console runs on his machine), stored as YYYY-MM-DD.
const DAY = 864e5, isoDay = (ms) => new Date(ms - new Date(ms).getTimezoneOffset() * 6e4).toISOString().slice(0, 10), addDays = (n) => isoDay(Date.now() + n * DAY);
const STAGE_VI = { DISCOVERED: "Mới tìm thấy", QUALIFIED: "Đủ điều kiện", APPROVED_BY_FOUNDER: "Founder đã chọn", PROTOTYPE_READY: "Có bản mẫu", CONTACTED: "Đã liên hệ", RESPONDED: "Đã phản hồi", NEGOTIATION: "Đang thương lượng", WON: "Ký được", LOST: "Mất", NO_RESPONSE: "Không phản hồi" };
const OPEN = ["APPROVED_BY_FOUNDER", "PROTOTYPE_READY", "CONTACTED", "RESPONDED", "NEGOTIATION"];
// Default next follow-up when a stage changes and the Founder gave no date. Closed stages clear the date.
const AUTO_FU = { CONTACTED: 3, RESPONDED: 2, NEGOTIATION: 3 }, CLOSED = ["WON", "LOST", "NO_RESPONSE"];
function followups() {
  const c = crm(), names = {}, today = isoDay(Date.now()), week = addDays(7);
  const nameOf = (scan, id) => { if (!(scan in names)) { const f = join(SCANS, scan, "prospects.csv"); names[scan] = existsSync(f) ? Object.fromEntries(parseCsv(readFileSync(f, "utf8")).map((r) => [r.prospect_id, r])) : {}; } return names[scan][id]; };
  const items = Object.entries(c).map(([key, st]) => { const [scan, id] = key.split("/"); const r = nameOf(scan, id) ?? {};
    const last = [...(st.history ?? [])].reverse().find((h) => h.note);
    return { key, scan, id, name: r.name ?? id, phone: r.business_phone ?? "", stage: st.pipeline_stage ?? "DISCOVERED", date: st.next_follow_up ?? "", notes: st.notes ?? "", last_note: last?.note ?? "", last_at: last?.at ?? st.updated_at ?? "" }; });
  const dated = items.filter((i) => i.date).sort((a, b) => a.date.localeCompare(b.date));
  const leads = (readJson(LEADS_CACHE, {}).leads ?? []).filter((l) => l.pipeline_stage === "RESPONDED");
  return { today, overdue: dated.filter((i) => i.date < today), today_items: dated.filter((i) => i.date === today), week: dated.filter((i) => i.date > today && i.date <= week),
    later: dated.filter((i) => i.date > week), undated: items.filter((i) => !i.date && OPEN.includes(i.stage)),
    leads: leads.map((l) => ({ lead_id: l.lead_id, name: l.name, contact: l.contact, business: l.business, interest: l.interest, received_at: l.received_at })) };
}
const icsText = (s) => String(s).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\r?\n/g, "\\n");
const icsFold = (l) => { const out = []; let b = Buffer.from(l); while (b.length > 74) { let n = 74; while ((b[n] & 0xc0) === 0x80) n--; out.push(b.subarray(0, n).toString()); b = Buffer.concat([Buffer.from(" "), b.subarray(n)]); } out.push(b.toString()); return out.join("\r\n"); };
function followupsIcs() {
  const f = followups(), stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const ev = [...f.overdue, ...f.today_items, ...f.week, ...f.later].map((i) => { const d = i.date.replace(/-/g, ""), next = new Date(Date.parse(i.date) + DAY).toISOString().slice(0, 10).replace(/-/g, "");
    return ["BEGIN:VEVENT", `UID:${i.key.replace(/[^\w.-]/g, "_")}-${d}@bizforge-console`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`,
      `SUMMARY:${icsText(`Theo dõi: ${i.name}`)}`, `DESCRIPTION:${icsText(`Giai đoạn: ${STAGE_VI[i.stage] ?? i.stage}${i.phone ? ` · ĐT ${i.phone}` : ""}${i.last_note ? ` · Lần trước: ${i.last_note}` : ""}`)}`,
      "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:PT8H30M", `DESCRIPTION:${icsText(`Theo dõi: ${i.name}`)}`, "END:VALARM", "END:VEVENT"]; }).flat();
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//BizForge//Console//VI", "CALSCALE:GREGORIAN", "X-WR-CALNAME:BizForge theo dõi khách", ...ev, "END:VCALENDAR"].map(icsFold).join("\r\n") + "\r\n";
}

// ---------- jobs (scripts run as child processes, never through a shell) ----------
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
      return send(res, 200, { scans: all, industries: industries(), stages: STAGES, checks: CHECKS,
        totals: { candidates: all.reduce((s, x) => s + (x.unique || 0), 0), reviewed: all.reduce((s, x) => s + (x.kept_for_review || 0), 0),
          checked: c.filter((x) => x.founder_check).length, checked_ok: c.filter((x) => x.founder_check === "OK").length,
          approved: c.filter((x) => STAGES.indexOf(x.pipeline_stage) >= 2 && !["LOST", "NO_RESPONSE"].includes(x.pipeline_stage)).length,
          contacted: c.filter((x) => STAGES.indexOf(x.pipeline_stage) >= 4 && x.pipeline_stage !== "NO_RESPONSE" && x.pipeline_stage !== "LOST").length,
          won: c.filter((x) => x.pipeline_stage === "WON").length, followups_due: c.filter((x) => x.next_follow_up && x.next_follow_up <= isoDay(Date.now())).length,
          samples: cat.filter((s) => s.status === "live").length, references: references().length,
          leads: (readJson(LEADS_CACHE, {}).leads ?? []).length, leads_new: (readJson(LEADS_CACHE, {}).leads ?? []).filter((l) => l.pipeline_stage === "RESPONDED").length } });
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
      if (b.next_follow_up !== undefined) { if (b.next_follow_up && !/^\d{4}-\d{2}-\d{2}$/.test(b.next_follow_up)) return bad(res, "date"); cur.next_follow_up = b.next_follow_up; }
      if (b.chosen_samples !== undefined) { const ok = new Set(catalog().map((s) => s.code)); cur.chosen_samples = [].concat(b.chosen_samples).filter((x) => ok.has(x)).slice(0, 4); }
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
    if ((m = path.match(/^\/api\/jobs\/(\d+)$/))) { const j = jobs.get(m[1]); return j ? send(res, 200, j) : send(res, 404, { error: "no job" }); }
    if (path === "/api/jobs") return send(res, 200, [...jobs.values()].reverse().map(({ log, ...j }) => ({ ...j, last: log.at(-1) })));
    if (path === "/api/followups") return send(res, 200, followups());
    if (path === "/api/followups.ics") return send(res, 200, followupsIcs(), "text/calendar; charset=utf-8", { "content-disposition": 'attachment; filename="bizforge-theo-doi.ics"' });
    if (path === "/api/leads") return send(res, 200, await fetchLeads());
    if (path === "/api/samples") return send(res, 200, catalog());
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
