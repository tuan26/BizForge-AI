#!/usr/bin/env node
// Verify the top prospects of one scan, with evidence only (runs on the Founder's machine; a cloud sandbox cannot reach
// business websites and records NOT_CHECKED):
//   1. Founder input from the Console (website found / no website confirmed / closed / data correct)
//   2. Website check: open the listed homepage once, does it belong to this business (phone or name keywords)
//   3. Website discovery: for businesses without a listed site, try likely domains; a match is FOUND_BY_DISCOVERY
//   4. Activity: recent © year on the official site, Founder confirmation (never guessed)
//   5. Website Analyzer (analyze.mjs) on matched sites: screenshots, Lighthouse, mobile/conversion checks
//   6. Re-score every prospect with the new evidence and audits, re-rank, write prospects.csv / top20.csv / verify.json
//
//   node verify.mjs data/scans/<run>/prospects.csv [--top 20] [--ids P-1,P-2] [--no-lighthouse] [--no-discover] [--no-analyze]
// Reads public pages like a normal visitor, one at a time, no forms, no logins, no CAPTCHA. Contacts nobody.
import { readFileSync, writeFileSync, existsSync, appendFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { dirname, join, basename } from "node:path";
import { parseCsv, toCsv } from "./lib/csv.mjs";
import { checkWebsite, behindProxy } from "./lib/verify.mjs";
import { domainCandidates } from "./lib/discover.mjs";
import { scoreProspect } from "./lib/opportunity.mjs";

const ROOT = join(import.meta.dirname, "../..");
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const flag = (k) => { const i = argv.indexOf(k); if (i >= 0) argv.splice(i, 1); return i >= 0; };
const top = Math.max(1, Math.min(200, +opt("--top", 20))), ids = opt("--ids", ""), crmFile = opt("--crm", join(ROOT, "data/console/crm.json"));
const noLh = flag("--no-lighthouse"), noDiscover = flag("--no-discover"), noAnalyze = flag("--no-analyze");
const file = argv[0];
if (!file || !existsSync(file)) { console.error("node verify.mjs <prospects.csv> [--top 20] [--ids P-1,P-2] [--no-lighthouse] [--no-discover] [--no-analyze]"); process.exit(1); }
const dir = dirname(file), scan = basename(dir), started = Date.now(), now = new Date();
const readJson = (f, d) => { try { return JSON.parse(readFileSync(f, "utf8")); } catch { return d; } };
const raw = readFileSync(file, "utf8"), header = raw.replace(/^\uFEFF/, "").split(/\r?\n/)[0].split(",").map((h) => h.replace(/^"|"$/g, ""));
const rows = parseCsv(raw), crm = readJson(crmFile, {}), cfg = readJson(join(ROOT, "config/scoring.json"), null);
const targets = ids ? rows.filter((r) => ids.split(",").includes(r.prospect_id)) : [...rows].sort((a, b) => (+a.rank || 999) - (+b.rank || 999)).slice(0, top);
if (!targets.length) { console.error("Không có ứng viên nào để xác minh"); process.exit(1); }
const proxy = behindProxy();
console.log(`Xác minh ${targets.length} ứng viên của ${scan}${proxy ? " (môi trường có proxy: kết quả mở website có thể là NOT_CHECKED; chạy trên máy Founder)" : ""}`);

const evidence = Object.fromEntries((existsSync(join(dir, "evidence.jsonl")) ? readFileSync(join(dir, "evidence.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []).map((e) => [e.prospect_id, e]));
const addEv = (r, e) => { (evidence[r.prospect_id] ??= { prospect_id: r.prospect_id, name: r.name, evidence: [] }).evidence ??= []; evidence[r.prospect_id].evidence.push(e); r.evidence_urls = [...new Set([...(r.evidence_urls || "").split(" ").filter(Boolean), e.url].filter(Boolean))].join(" "); };
const signal = (r, s) => { const list = (r.activity_signals || "").split("; ").filter(Boolean); if (!list.includes(s)) list.push(s); r.activity_signals = list.join("; "); };
const sum = { scan, run_at: now.toISOString(), targets: targets.length, behind_proxy: proxy, founder_inputs: 0, website_checked: 0, website_ok: 0, website_broken: 0, website_not_checked: 0,
  website_verified_match: 0, website_mismatch: 0, discovery_tried: 0, discovered: 0, none_confirmed: 0, still_not_found: 0, analyzed: 0, active_evidence: 0, closed: 0, items: [] };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const bizOf = (r) => ({ name: r.name, phone: r.business_phone, website: r.website_url });

function applyWeb(r, web, how) {
  r.website_check = web.check; r.website_match = web.match || "";
  if (web.check === "OK") {
    sum.website_ok++;
    if (["VERIFIED", "LIKELY"].includes(web.match)) sum.website_verified_match++; else sum.website_mismatch++;
    if (web.match === "MISMATCH" && r.website_presence === "FOUND") r.website_presence = "FOUND_UNMATCHED";
    r.business_phone ||= web.tel?.[0] || ""; r.business_email ||= web.mail?.[0] || "";
    r.social_urls = [...new Set([...(r.social_urls || "").split(" ").filter(Boolean), ...(web.social ?? [])])].join(" ");
    addEv(r, { source: `Website (${how})`, url: web.final_url, retrieved_at: web.at, fields: ["match:" + (web.match || ""), web.match_why || ""].filter(Boolean) });
    signal(r, "website truy cập được");
    if (web.copyright_year && web.copyright_year >= now.getFullYear() - 1) { signal(r, `website ghi © ${web.copyright_year}`); r.activity_status = "ACTIVE_EVIDENCE"; }
    else if (r.activity_status === "UNVERIFIED") r.activity_status = "SOME_SIGNS";
  } else if (web.check === "BROKEN") sum.website_broken++; else sum.website_not_checked++;
}

for (const r of targets) {
  const st = crm[`${scan}/${r.prospect_id}`] ?? {}, item = { prospect_id: r.prospect_id, name: r.name, steps: [] };
  // 1. Founder input wins over anything automatic
  const wf = st.website_founder;
  if (wf?.status === "FOUND" && wf.url) { r.website_url = wf.url; r.website_presence = "FOUND_BY_FOUNDER"; sum.founder_inputs++; item.steps.push("Founder nhập website"); }
  if (!wf && r.website_presence === "NONE_CONFIRMED") r.website_presence = "NOT_FOUND_IN_SOURCES"; // Founder withdrew the confirmation
  if (!wf && r.website_presence === "FOUND_BY_FOUNDER") { r.website_url = ""; r.website_presence = "NOT_FOUND_IN_SOURCES"; r.website_check = ""; r.website_match = ""; }
  if (wf?.status === "NONE_CONFIRMED") { r.website_url = ""; r.website_presence = "NONE_CONFIRMED"; r.website_check = ""; sum.founder_inputs++; sum.none_confirmed++; item.steps.push("Founder xác nhận chưa có website"); }
  if (st.founder_check === "DA_DONG") { r.activity_status = "POSSIBLY_CLOSED"; signal(r, "Founder ghi nhận đã đóng cửa"); sum.founder_inputs++; }
  if (st.founder_check === "OK") { signal(r, "Founder xác nhận thông tin"); if (r.activity_status !== "POSSIBLY_CLOSED") r.activity_status = "ACTIVE_EVIDENCE"; sum.founder_inputs++; }
  // 2. Website check
  if (r.website_url && r.website_presence !== "NONE_CONFIRMED") {
    process.stdout.write(`[${r.prospect_id}] mở ${r.website_url} … `);
    const web = await checkWebsite(bizOf(r), { now }); sum.website_checked++; applyWeb(r, web, r.website_presence === "FOUND_BY_FOUNDER" ? "Founder nhập" : "nguồn quét");
    console.log(`${web.check}${web.match ? " " + web.match : ""}${web.error ? " · " + web.error : ""}`); item.steps.push(`website ${web.check} ${web.match || ""}`.trim());
    await sleep(400);
  } else if (!noDiscover && r.website_presence !== "NONE_CONFIRMED") {
    // 3. Discovery by likely domains
    const cands = domainCandidates(r.name); if (cands.length) sum.discovery_tried++;
    // Only a phone match is accepted automatically: short Vietnamese names ("Thanh Nga") also fit other businesses.
    let hit = null, maybe = null, reached = 0;
    for (const u of cands) {
      const web = await checkWebsite({ ...bizOf(r), website: u }, { now, timeoutMs: 8000 });
      if (web.check !== "NOT_CHECKED") reached++;
      if (web.check === "OK" && web.match === "VERIFIED") { hit = web; break; }
      if (web.check === "OK" && web.match === "LIKELY" && !maybe) maybe = web;
      await sleep(300);
    }
    if (!hit && maybe) { r.website_candidate = maybe.final_url; sum.candidates = (sum.candidates ?? 0) + 1; item.steps.push(`có thể là ${maybe.final_url} (trùng tên, chưa trùng SĐT): Founder xác nhận`);
      addEv(r, { source: "Website có thể của doanh nghiệp (trùng tên, chưa trùng SĐT): cần Founder xác nhận", url: maybe.final_url, retrieved_at: maybe.at, fields: [maybe.match_why] });
      console.log(`[${r.prospect_id}] có thể là ${maybe.final_url}: cần Founder xác nhận`); }
    if (hit) { r.website_url = hit.final_url; r.website_presence = "FOUND_BY_DISCOVERY"; sum.discovered++; sum.website_checked++; applyWeb(r, hit, "tìm theo tên miền, Founder xác nhận");
      console.log(`[${r.prospect_id}] tìm thấy ${hit.final_url} (${hit.match}: ${hit.match_why})`); item.steps.push(`tìm thấy ${hit.final_url}`); }
    else { sum.still_not_found++; item.steps.push(!cands.length ? "không đoán được tên miền" : reached ? `đã thử ${cands.length} tên miền (${reached} phản hồi), không khớp` : `chưa mở được ${cands.length} tên miền thử (mạng)`);
      if (reached) r.notes = [...new Set([...(r.notes || "").split("; ").filter(Boolean).filter((x) => !/tên miền theo tên/.test(x)), `đã thử ${cands.length} tên miền theo tên, chưa thấy website`])].join("; "); }
  }
  if (r.activity_status === "ACTIVE_EVIDENCE") sum.active_evidence++;
  if (r.activity_status === "POSSIBLY_CLOSED") sum.closed++;
  item.website = r.website_url; item.presence = r.website_presence; item.activity = r.activity_status; sum.items.push(item);
}

// 5. Website Analyzer on sites that belong to the business
const AUD_FILE = join(dir, "audits.json"), audits = readJson(AUD_FILE, {});
const toAnalyze = targets.filter((r) => r.website_url && r.website_check === "OK" && (["VERIFIED", "LIKELY"].includes(r.website_match) || r.website_presence === "FOUND_BY_FOUNDER"));
if (toAnalyze.length && !noAnalyze) {
  const tmp = join(dir, "verify-targets.csv"); writeFileSync(tmp, toCsv(["prospect_id", "website_url"], toAnalyze));
  console.log(`Phân tích ${toAnalyze.length} website${noLh ? " (không Lighthouse)" : " (có Lighthouse, khoảng 30–60 giây/website)"} …`);
  const t0 = new Date().toISOString();
  await new Promise((res) => { const p = spawn(process.execPath, [join(import.meta.dirname, "analyze.mjs"), "--csv", tmp, ...(noLh ? ["--no-lighthouse"] : [])], { cwd: import.meta.dirname, stdio: "inherit" }); p.on("close", res); });
  const audCsv = join(ROOT, "data/audits/website_audit.csv");
  if (existsSync(audCsv)) for (const a of parseCsv(readFileSync(audCsv, "utf8"))) if (a.audited_at >= t0.slice(0, 19) && toAnalyze.some((r) => r.prospect_id === a.prospect_id)) { audits[a.prospect_id] = a; sum.analyzed++; }
  writeFileSync(AUD_FILE, JSON.stringify(audits, null, 1));
}

// 6. Re-score everyone with the evidence we have, re-rank, write
for (const r of rows) Object.assign(r, scoreProspect(r, audits[r.prospect_id] ?? (r.website_check === "BROKEN" ? { website_status: "BROKEN" } : null), cfg, now));
rows.sort((a, b) => b.total_score - a.total_score).forEach((r, i) => (r.rank = i + 1));
const cols = [...(header.includes("rank") ? header : ["rank", ...header]), ...(header.includes("website_candidate") ? [] : ["website_candidate"])];
writeFileSync(file, toCsv(cols, rows)); writeFileSync(join(dir, "top20.csv"), toCsv(cols, rows.slice(0, 20)));
writeFileSync(join(dir, "evidence.jsonl"), rows.map((r) => JSON.stringify(evidence[r.prospect_id] ?? { prospect_id: r.prospect_id, name: r.name, evidence: [] })).join("\n") + "\n");
sum.duration_s = Math.round((Date.now() - started) / 100) / 10;
const hist = join(dir, "verify-history.jsonl"); appendFileSync(hist, JSON.stringify({ ...sum, items: undefined }) + "\n");
writeFileSync(join(dir, "verify.json"), JSON.stringify(sum, null, 1));
console.log(`Xong sau ${sum.duration_s} giây: website mở được ${sum.website_ok}/${sum.website_checked} (khớp ${sum.website_verified_match}), hỏng ${sum.website_broken}, chưa mở được ${sum.website_not_checked}; tìm thêm ${sum.discovered}; chưa thấy website ${sum.still_not_found}; Founder xác nhận chưa có website ${sum.none_confirmed}; đã phân tích ${sum.analyzed}; có bằng chứng hoạt động ${sum.active_evidence}.`);
console.log("Điểm là thứ tự ưu tiên liên hệ, không phải xác suất mua. Chưa tìm thấy website không có nghĩa là không có website.");
