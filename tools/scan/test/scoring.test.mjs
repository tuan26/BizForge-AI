import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { mobileScore, conversionScore, keyIssues, websiteStatus, auditRow } from "../lib/audit-score.mjs";
import { scoreProspect } from "../lib/opportunity.mjs";
import { parseCsv, toCsv } from "../lib/csv.mjs";
const cfg = JSON.parse(readFileSync(new URL("../../../config/scoring.json", import.meta.url)));

const good = { https: true, viewportMeta: true, mobileOverflowPx: 0, mobileBodyFontPx: 16, mobileCtaAboveFold: true, lhPerformance: 90, lhSeo: 100, lhAccessibility: 95,
  telLinks: 1, chatLinks: 1, forms: 1, bookingCta: true, mapOrAddress: true, title: "Spa Hoa Sen | Quận 3", metaDescription: "x", h1Count: 1, jsonLdTypes: ["LocalBusiness"], sitemap: true, httpStatus: 200, finalUrl: "https://a.vn" };

test("a well-built site gets full mobile and conversion points and no severe issues", () => {
  assert.equal(mobileScore(good).score, 15); assert.equal(conversionScore(good).score, 15);
  assert.equal(keyIssues(good).filter((i) => i.sev === 3).length, 0); assert.equal(websiteStatus(good), "ACTIVE");
});
test("a poor site is flagged with plain-language issues, most severe first", () => {
  const bad = { ...good, https: false, viewportMeta: false, mobileOverflowPx: 120, lhPerformance: 22, telLinks: 0, chatLinks: 0, forms: 0, bookingCta: false, mobileCtaAboveFold: false, title: "", copyrightYear: 2017 };
  const issues = keyIssues(bad); assert.ok(issues.length >= 5); assert.equal(issues[0].sev, 3);
  assert.equal(websiteStatus(bad), "OUTDATED"); assert.ok(mobileScore(bad).score <= 3);
});
test("total quality stays null until a human sets the visual score", () => {
  const perfect = { ...good, lhPerformance: 100, lhAccessibility: 100 };
  const r = auditRow(perfect, { auditId: "A-1" }); assert.equal(r.total_quality_score, null); assert.equal(r.auto_score_without_visual, 80);
  assert.equal(auditRow(perfect, { auditId: "A-1", visual: 15 }).total_quality_score, 95);
  assert.equal(auditRow(good, { auditId: "A-2" }).auto_score_without_visual, 78); // 15+15+13.5+20+14.25
});
test("unreachable and social-only sites map to CRM enums", () => {
  assert.equal(websiteStatus({ unreachable: true }), "NOT_FOUND"); assert.equal(websiteStatus({ unreachable: true, httpStatus: 500 }), "BROKEN");
  assert.equal(websiteStatus({ ...good, socialOnly: true }), "SOCIAL_ONLY");
});
test("opportunity: no website + active + reachable spa ranks above a dormant shop with a good site", () => {
  const now = new Date("2026-12-14");
  const hot = scoreProspect({ prospect_id: "P-1", industry: "Spa", review_count: "240", last_review_date: "2026-12-01", price_level: "3", branches: "2", business_phone: "028", social_urls: "facebook.com/x zalo.me/1" }, null, cfg, now);
  const cold = scoreProspect({ prospect_id: "P-2", industry: "Cà phê", review_count: "4", last_review_date: "2024-01-01", price_level: "1", website_url: "https://b.vn" }, { website_status: "ACTIVE", auto_score_without_visual: "76" }, cfg, now);
  assert.ok(hot.total_score > cold.total_score + 30, `${hot.total_score} vs ${cold.total_score}`);
  assert.ok(hot.total_score <= 100); assert.equal(hot.confidence, "HIGH"); assert.match(hot.reasons, /website_need: 20\/20/);
});
test("missing data gets partial credit and is listed as unverified", () => {
  const r = scoreProspect({ prospect_id: "P-3", industry: "Nha khoa" }, null, cfg);
  assert.match(r.unverified_info, /đánh giá/); assert.match(r.unverified_info, /mức giá/); assert.ok(["MEDIUM", "LOW"].includes(r.confidence));
});
test("CSV round-trip keeps commas, quotes, newlines and Vietnamese", () => {
  const rows = [{ a: "Phở, Bò", b: 'nói "ngon"', c: "dòng 1\ndòng 2" }];
  assert.deepEqual(parseCsv(toCsv(["a", "b", "c"], rows)), rows);
});
