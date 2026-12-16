#!/usr/bin/env node
// Creator Scanner V1 (YouTube): find channels on a topic → stats, latest upload, public links → score → shortlist.
//   node creators.mjs --query "nấu ăn" [--limit 50] [--region VN] [--lang vi]
// Needs a free YouTube Data API key (env YOUTUBE_API_KEY or data/console/youtube-key.txt). No paid API, no scraping, no contact.
// Output: data/scans/<date>-creator-<topic>/ with the same files as scan.mjs, so the Console and proposal tools work unchanged.
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { client } from "./lib/providers/youtube.mjs";
import { channelToRow, scoreCreator } from "./lib/creators.mjs";
import { fold } from "./lib/dedupe.mjs";
import { toCsv } from "./lib/csv.mjs";

const ROOT = join(import.meta.dirname, "../..");
const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv.splice(i, 2)[1] : d; };
const query = opt("--query"), limit = Math.max(5, Math.min(150, +opt("--limit", 50) || 50)), region = opt("--region", "VN"), lang = opt("--lang", "vi");
if (!query || query.length < 2) { console.error('node creators.mjs --query "chủ đề" [--limit 50]'); process.exit(1); }
const keyFile = join(ROOT, "data/console/youtube-key.txt");
const key = process.env.YOUTUBE_API_KEY || (existsSync(keyFile) ? readFileSync(keyFile, "utf8").trim() : "");
const cfg = JSON.parse(readFileSync(join(ROOT, "config/scoring.json"), "utf8"));
const log = (...a) => console.error("·", ...a);

let yt; try { yt = client(key, { log }); } catch (e) { console.error(e.message); process.exit(2); }
const now = new Date(), t0 = Date.now();
try {
  const ids = await yt.searchChannels(query, { region, lang, limit });
  const chans = await yt.channels(ids);
  log(`đọc ${chans.length} kênh, lấy ngày đăng video mới nhất…`);
  const rows = [];
  for (const ch of chans) {
    const last = await yt.latestUpload(ch.contentDetails?.relatedPlaylists?.uploads);
    const r = channelToRow(ch, last, { topic: query, now, retrievedAt: now.toISOString() });
    rows.push({ ...r, ...scoreCreator(r, cfg) });
  }
  rows.sort((a, b) => b.total_score - a.total_score);
  rows.forEach((r, i) => { r.rank = i + 1; r.prospect_id = `C-YT-${String(i + 1).padStart(3, "0")}`; });

  const slug = `${now.toISOString().slice(0, 10)}-creator-${fold(query).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}`;
  const dir = join(ROOT, "data/scans", slug); mkdirSync(dir, { recursive: true });
  const COLS = ["rank", "prospect_id", "type", "name", "industry", "province_city", "district", "address", "lat", "lon", "website_url", "website_presence", "website_check", "website_match", "social_urls", "business_phone", "business_email", "opening_hours", "activity_status", "activity_signals", "review_count", "last_review_date", "price_level", "branches", "social_followers", "video_count", "view_count", "total_score", "confidence", "reasons", "unverified_info", "source_ids", "evidence_urls", "retrieved_at", "founder_check", "notes"];
  writeFileSync(join(dir, "prospects.csv"), toCsv(COLS, rows));
  writeFileSync(join(dir, "top20.csv"), toCsv(COLS, rows.slice(0, 20)));
  writeFileSync(join(dir, "evidence.jsonl"), rows.map((r) => JSON.stringify({ prospect_id: r.prospect_id, name: r.name, evidence: [{ source: "YouTube Data API (channels, playlistItems)", url: r.evidence_urls, retrieved_at: r.retrieved_at, fields: ["title", "description links", "statistics", "latest upload"] }] })).join("\n") + "\n");
  writeFileSync(join(dir, "duplicates.json"), "[]");
  const cnt = (f) => rows.filter(f).length;
  const summary = { scanner: "creators-1.0", run_at: now.toISOString(), provider: "youtube", cost_vnd: 0, quota_units: yt.units, industry: "creator", area: `YouTube · ${query} · ${region}`,
    refresh_by: new Date(now.getTime() + 30 * 864e5).toISOString().slice(0, 10), found_raw: ids.length, unique: rows.length, duplicates: 0, kept_for_review: rows.length,
    website_found: cnt((r) => r.website_presence === "FOUND"), social_only: cnt((r) => r.website_presence === "SOCIAL_ONLY_IN_SOURCES"), not_found_in_sources: cnt((r) => r.website_presence === "NOT_FOUND_IN_SOURCES"),
    public_email: cnt((r) => r.business_email), active_90d: cnt((r) => r.activity_status === "ACTIVE_EVIDENCE"), seconds_total: Math.round((Date.now() - t0) / 100) / 10,
    note: "Dữ liệu YouTube phải làm mới hoặc xoá trong 30 ngày (chính sách YouTube API Services). Email chỉ lấy khi kênh tự ghi trong mô tả." };
  writeFileSync(join(dir, "summary.json"), JSON.stringify(summary, null, 1));
  console.log(JSON.stringify(summary, null, 1));
  rows.slice(0, 10).forEach((r) => console.log(`${String(r.rank).padStart(2)}. ${r.total_score} [${r.confidence}] ${r.name} · ${r.social_followers || "?"} sub · web:${r.website_presence} · ${r.activity_status}`));
  console.log("\nĐã ghi", dir);
} catch (e) { console.error(e.message); process.exit(3); }
