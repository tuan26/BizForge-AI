import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { domainCandidates } from "../lib/discover.mjs";
import { parseCsv, toCsv } from "../lib/csv.mjs";

test("domain candidates: generic words dropped first, non-Latin skipped", () => {
  assert.deepEqual(domainCandidates("Phòng khám Genki Dermatology").slice(0, 3), ["https://genkidermatology.vn", "https://genkidermatology.com.vn", "https://genkidermatology.com"]);
  assert.equal(domainCandidates("Spa Niki Trinh")[0], "https://nikitrinh.vn");
  assert.deepEqual(domainCandidates("Косметолог Хошимин"), []);
  assert.ok(domainCandidates("Đào Nails").includes("https://daonails.com"));
});

test("verify: website match, Founder inputs, closed, rescore, no analyzer", async () => {
  const srv = createServer((_, res) => { res.writeHead(200, { "content-type": "text/html" }); res.end(`<h1>Hoa Mai Spa</h1><a href="tel:0901234567">0901 234 567</a><footer>© ${new Date().getFullYear()} Hoa Mai</footer>`); });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r)); const url = `http://127.0.0.1:${srv.address().port}/`;
  const dir = join(mkdtempSync(join(tmpdir(), "bfv-")), "scanx"); execFileSync("mkdir", ["-p", dir]);
  const COLS = ["rank", "prospect_id", "name", "industry", "website_url", "website_presence", "website_check", "website_match", "business_phone", "activity_status", "activity_signals", "total_score", "reasons", "unverified_info", "confidence", "evidence_urls", "notes"];
  writeFileSync(join(dir, "prospects.csv"), toCsv(COLS, [
    { rank: 1, prospect_id: "P-1", name: "Hoa Mai Spa", industry: "Spa", website_url: url, website_presence: "FOUND", business_phone: "0901234567", activity_status: "SOME_SIGNS" },
    { rank: 2, prospect_id: "P-2", name: "Spa B", industry: "Spa", website_presence: "NOT_FOUND_IN_SOURCES", activity_status: "SOME_SIGNS" },
    { rank: 3, prospect_id: "P-3", name: "Spa C", industry: "Spa", website_presence: "NOT_FOUND_IN_SOURCES", activity_status: "SOME_SIGNS" }]));
  const crm = join(dir, "..", "crm.json");
  writeFileSync(crm, JSON.stringify({ "scanx/P-2": { website_founder: { status: "NONE_CONFIRMED" } }, "scanx/P-3": { founder_check: "DA_DONG" } }));
  // execFile (async) so the test's HTTP server keeps answering while verify runs
  const { execFile } = await import("node:child_process");
  await new Promise((res, rej) => execFile(process.execPath, [join(import.meta.dirname, "../verify.mjs"), join(dir, "prospects.csv"), "--crm", crm, "--no-discover", "--no-analyze"], (e) => (e ? rej(e) : res())));
  srv.close();
  const rows = Object.fromEntries(parseCsv(readFileSync(join(dir, "prospects.csv"), "utf8")).map((r) => [r.prospect_id, r]));
  assert.equal(rows["P-1"].website_match, "VERIFIED"); assert.equal(rows["P-1"].activity_status, "ACTIVE_EVIDENCE");
  assert.equal(rows["P-2"].website_presence, "NONE_CONFIRMED"); assert.match(rows["P-2"].reasons, /website_need: 20\/20/);
  assert.equal(rows["P-3"].activity_status, "POSSIBLY_CLOSED"); assert.equal(rows["P-3"].rank, "3");
  const v = JSON.parse(readFileSync(join(dir, "verify.json"), "utf8")); assert.equal(v.website_verified_match, 1); assert.equal(v.none_confirmed, 1); assert.equal(v.closed, 1);
});
