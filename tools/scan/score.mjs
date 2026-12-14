#!/usr/bin/env node
// Usage: node score.mjs prospects.csv [audits.csv] [--out data/opportunity_scoring.csv]
// prospects.csv: CRM Prospects columns + optional signals (review_count, last_review_date, price_level, branches, social_followers, zalo).
// audits.csv: output of analyze.mjs (joined by prospect_id). Prints a ranked list; writes CRM-ready rows.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { scoreProspect } from "./lib/opportunity.mjs";
import { parseCsv, toCsv } from "./lib/csv.mjs";
const argv = process.argv.slice(2); const oi = argv.indexOf("--out"); const out = oi >= 0 ? argv.splice(oi, 2)[1] : join(import.meta.dirname, "../../data/opportunity_scoring.csv");
const [pf, af] = argv; if (!pf) { console.error("node score.mjs prospects.csv [audits.csv]"); process.exit(1); }
const cfg = JSON.parse(readFileSync(join(import.meta.dirname, "../../config/scoring.json"), "utf8"));
const prospects = parseCsv(readFileSync(pf, "utf8"));
const audits = af ? Object.fromEntries(parseCsv(readFileSync(af, "utf8")).filter((a) => a.prospect_id).map((a) => [a.prospect_id, a])) : {};
const rows = prospects.map((p) => ({ name: p.name, ...scoreProspect(p, audits[p.prospect_id], cfg) })).sort((a, b) => b.total_score - a.total_score);
const COLS = ["score_id", "prospect_id", "scored_at", "activity", "ability_to_pay", "website_need", "business_value", "decision_maker_access", "upsell_potential", "total_score", "reasons", "unverified_info", "confidence", "weights_version"];
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, toCsv(COLS, rows.map((r, i) => ({ ...r, score_id: `S-${String(i + 1).padStart(4, "0")}` }))));
rows.forEach((r, i) => console.log(`${String(i + 1).padStart(2)}. ${r.total_score}/100 [${r.confidence}] ${r.name} (${r.prospect_id})${r.unverified_info ? " · chưa xác minh: " + r.unverified_info : ""}`));
console.log("Đã ghi", out, "· Điểm là thứ tự ưu tiên liên hệ, không phải xác suất mua.");
