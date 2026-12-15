#!/usr/bin/env node
// Business Scanner V1: find → normalize → dedupe → verify activity → discover website → (check site) → score → shortlist.
//   node scan.mjs --industry nha-hang --area "Hoàn Kiếm, Hà Nội" [--limit 100] [--check-web] [--provider osm|csv] [--file in.csv]
//   node scan.mjs --industry spa --bbox 10.76,106.68,10.79,106.71
// Free-first: OSM (Overpass/Nominatim) and manual CSV. Paid providers refuse to run without --allow-paid (and Founder approval).
// Nothing is sent to any business. Output goes to data/scans/<date>-<industry>-<area>/ (gitignored).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import * as osm from "./lib/providers/osm.mjs";
import * as csvp from "./lib/providers/csv.mjs";
import * as places from "./lib/providers/places.mjs";
import { dedupe, fold, domainKey } from "./lib/dedupe.mjs";
import { websitePresence, checkWebsite, activity } from "./lib/verify.mjs";
import { scoreProspect } from "./lib/opportunity.mjs";
import { toCsv } from "./lib/csv.mjs";

const args = Object.fromEntries(process.argv.slice(2).join(" ").split(/\s--/).map((s) => s.replace(/^--/, "")).filter(Boolean)
  .map((s) => { const i = s.indexOf(" "); return i < 0 ? [s, true] : [s.slice(0, i), s.slice(i + 1).replace(/^"|"$/g, "")]; }));
const ROOT = join(import.meta.dirname, "../..");
const industries = JSON.parse(readFileSync(join(ROOT, "config/industries.json"), "utf8"));
const cfg = JSON.parse(readFileSync(join(ROOT, "config/scoring.json"), "utf8"));
const ind = industries[args.industry];
if (!ind) { console.error(`--industry phải là một trong: ${Object.keys(industries).filter((k) => !k.startsWith("_")).join(", ")}`); process.exit(1); }
const providers = { osm, csv: csvp, places };
const prov = providers[args.provider || "osm"];
if (prov.cost === "paid" && !args["allow-paid"]) { console.error(`Provider ${prov.id} là dịch vụ trả phí: cần Founder phê duyệt và --allow-paid.`); process.exit(2); }
const limit = +(args.limit || 100);
const t0 = Date.now(); const log = (...a) => console.error("·", ...a);

// 1. Area
let bbox = args.bbox ? args.bbox.split(",").map(Number) : null, areaInfo = null;
if (!bbox && args.area && prov === osm) { areaInfo = await osm.areaToBbox(args.area); bbox = areaInfo.bbox; log(`khu vực: ${areaInfo.display_name} bbox ${bbox.map((n) => n.toFixed(4)).join(",")}`); }
if (prov === osm && !bbox) { console.error("Cần --area hoặc --bbox"); process.exit(1); }

// 2. Find
const { candidates: raw, meta } = await prov.search({ industry: args.industry, osmTags: ind.osm, bbox, file: args.file, limit }, { log });
const tFind = Date.now();

// 3. Dedupe
const { unique, duplicates } = dedupe(raw);
log(`tìm thấy ${raw.length}, sau gộp trùng ${unique.length} (${duplicates.length} bản trùng)`);

// 4. Order: prefer independent businesses (chains usually have a head-office site & agency) and records with more public data,
//    then cap to --limit. Ordering is by data completeness only, not a judgement of the business.
const richness = (c) => (c.phone ? 2 : 0) + (c.website ? 2 : 0) + (c.social.length ? 1 : 0) + (c.opening_hours ? 1 : 0) + (c.address ? 1 : 0) - (c.chain_size >= 3 ? 3 : 0);
const pool = [...unique].sort((a, b) => richness(b) - richness(a)).slice(0, limit);

// 5. Verify: website presence, optional homepage check (one GET each, sequential), activity
const now = new Date();
for (const c of pool) {
  Object.assign(c, websitePresence(c));
  c.web = null;
  if (args["check-web"] && c.website) { c.web = await checkWebsite(c, { now }); log(`web ${c.web.check} ${c.web.match || ""} ${c.website}`); await new Promise((r) => setTimeout(r, 500)); }
  if (c.web?.check === "OK") {
    c.phone ||= c.web.tel[0] || ""; c.email ||= c.web.mail[0] || ""; c.social = [...new Set([...c.social, ...c.web.social])];
    c.evidence.push({ source: "Website chính thức (trang chủ)", url: c.web.final_url, retrieved_at: c.web.at, fields: ["tel", "mailto", "social", "copyright"].filter((k) => c.web[k === "mailto" ? "mail" : k === "copyright" ? "copyright_year" : k]?.length || (k === "copyright" && c.web.copyright_year)) });
    if (c.web.match === "MISMATCH") { c.presence = "FOUND_UNMATCHED"; }
  }
  c.act = activity(c, c.web, now);
}

// 6. Score (same engine as score.mjs). website_status left empty until analyze.mjs runs, except BROKEN from the homepage check.
const city = areaInfo?.display_name?.split(",").slice(-2, -1)[0]?.trim() || args.area || "";
const rows = pool.map((c, i) => {
  const p = {
    prospect_id: `P-${fold(args.industry).slice(0, 3).toUpperCase()}-${String(i + 1).padStart(3, "0")}`, type: "BUSINESS", name: c.name, industry: ind.label,
    province_city: c.city || city, district: c.district, address: c.address, lat: c.lat?.toFixed(6), lon: c.lon?.toFixed(6),
    website_url: c.website, website_presence: c.presence, website_check: c.web?.check || "NOT_CHECKED", website_match: c.web?.match || "",
    social_urls: c.social.join(" "), business_phone: c.phone, business_email: c.email, opening_hours: c.opening_hours,
    review_count: "", last_review_date: "", price_level: "", branches: c.chain_size >= 2 ? c.chain_size : "", social_followers: "",
    activity_status: c.act.status, activity_signals: c.act.signals.join("; "),
    source_ids: [c.source_id, ...c.merged_from].join(" "), evidence_urls: c.evidence.map((e) => e.url).filter(Boolean).join(" "),
    retrieved_at: c.evidence[0]?.retrieved_at || "", founder_check: "", notes: c.chain_size >= 3 ? `chuỗi ${c.chain_size} điểm trong khu vực` : "",
  };
  const audit = c.web?.check === "BROKEN" ? { website_status: "BROKEN" } : null;
  return { ...p, ...scoreProspect(p, audit, cfg, now), _ev: c.evidence, _web: c.web };
});
rows.sort((a, b) => b.total_score - a.total_score);
rows.forEach((r, i) => (r.rank = i + 1));

// 7. Write
const slug = `${now.toISOString().slice(0, 10)}-${args.industry}-${fold(args.area || args.bbox || args.file || "x").replace(/[^a-z0-9]+/g, "-").slice(0, 40)}`;
const dir = args.out || join(ROOT, "data/scans", slug); mkdirSync(dir, { recursive: true });
const PCOLS = ["rank", "prospect_id", "type", "name", "industry", "province_city", "district", "address", "lat", "lon", "website_url", "website_presence", "website_check", "website_match", "social_urls", "business_phone", "business_email", "opening_hours", "activity_status", "activity_signals", "review_count", "last_review_date", "price_level", "branches", "social_followers", "total_score", "confidence", "reasons", "unverified_info", "source_ids", "evidence_urls", "retrieved_at", "founder_check", "notes"];
writeFileSync(join(dir, "prospects.csv"), toCsv(PCOLS, rows));
writeFileSync(join(dir, "top20.csv"), toCsv(PCOLS, rows.slice(0, 20)));
writeFileSync(join(dir, "evidence.jsonl"), rows.map((r) => JSON.stringify({ prospect_id: r.prospect_id, name: r.name, evidence: r._ev, website_check: r._web })).join("\n") + "\n");
writeFileSync(join(dir, "duplicates.json"), JSON.stringify(duplicates, null, 1));
const pct = (n, d) => (d ? Math.round((n / d) * 1000) / 10 : 0);
const cnt = (f) => rows.filter(f).length, n = rows.length;
const summary = {
  scanner: "scan-1.0", run_at: now.toISOString(), provider: prov.id, cost_vnd: 0, industry: args.industry, area: areaInfo?.display_name || args.area || args.bbox || args.file, bbox,
  source_meta: { endpoint: meta.endpoint, osm_base: meta.osm_base, file: meta.file },
  found_raw: raw.length, unique: unique.length, duplicates: duplicates.length, duplicate_rate_pct: pct(duplicates.length, raw.length), kept_for_review: n,
  chains_3plus: cnt((r) => +r.branches >= 3),
  website_found: cnt((r) => r.website_presence.startsWith("FOUND")), website_found_pct: pct(cnt((r) => r.website_presence.startsWith("FOUND")), n),
  social_only: cnt((r) => r.website_presence === "SOCIAL_ONLY_IN_SOURCES"), not_found_in_sources: cnt((r) => r.website_presence === "NOT_FOUND_IN_SOURCES"),
  website_checked: cnt((r) => ["OK", "BROKEN"].includes(r.website_check)), website_ok: cnt((r) => r.website_check === "OK"), website_broken: cnt((r) => r.website_check === "BROKEN"),
  website_verified_match: cnt((r) => ["VERIFIED", "LIKELY"].includes(r.website_match)), website_not_checked: cnt((r) => r.website_url && r.website_check === "NOT_CHECKED"),
  public_phone: cnt((r) => r.business_phone), public_email: cnt((r) => r.business_email), public_social: cnt((r) => r.social_urls),
  any_public_contact: cnt((r) => r.business_phone || r.business_email || r.social_urls), any_public_contact_pct: pct(cnt((r) => r.business_phone || r.business_email || r.social_urls), n),
  activity: Object.fromEntries(["ACTIVE_EVIDENCE", "SOME_SIGNS", "UNVERIFIED", "POSSIBLY_CLOSED"].map((s) => [s, cnt((r) => r.activity_status === s)])),
  seconds_find: Math.round((tFind - t0) / 100) / 10, seconds_total: Math.round((Date.now() - t0) / 100) / 10,
  accuracy: "chưa đo: Founder kiểm tra mẫu ngẫu nhiên, ghi vào cột founder_check (OK / SAI_TEN / DA_DONG / SAI_WEBSITE)",
};
writeFileSync(join(dir, "summary.json"), JSON.stringify(summary, null, 1));
console.log(JSON.stringify(summary, null, 1));
console.log(`\nTop 10 (điểm ưu tiên liên hệ, không phải xác suất mua):`);
rows.slice(0, 10).forEach((r) => console.log(`${String(r.rank).padStart(2)}. ${r.total_score} [${r.confidence}] ${r.name} · web:${r.website_presence}/${r.website_check} · ${r.activity_status}`));
console.log("\nĐã ghi", dir);
