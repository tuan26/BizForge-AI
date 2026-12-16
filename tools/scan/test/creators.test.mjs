// Unit tests with a hand-written API response (not real channels): they check parsing and scoring only.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { publicLinks, channelToRow, scoreCreator, activityOf } from "../lib/creators.mjs";
import { client } from "../lib/providers/youtube.mjs";
const cfg = JSON.parse(readFileSync(new URL("../../../config/scoring.json", import.meta.url)));
const now = new Date("2026-12-15T00:00:00Z");
const ch = (over = {}) => ({ id: "UCtest1", snippet: { title: "Kênh Thử", customUrl: "@kenhthu", country: "VN", description: "Hợp tác: hello@kenhthu.example\nKhoá học nấu ăn: https://linktr.ee/kenhthu\nhttps://www.facebook.com/kenhthu", publishedAt: "2020-01-01T00:00:00Z", ...over.snippet },
  statistics: { subscriberCount: "120000", videoCount: "300", viewCount: "9000000", hiddenSubscriberCount: false, ...over.statistics }, contentDetails: { relatedPlaylists: { uploads: "UUtest1" } } });

test("publicLinks sorts own site, socials, link-in-bio and e-mails", () => {
  const l = publicLinks("Web: https://kenhthu.vn/ , fb https://facebook.com/x. bio https://linktr.ee/x mail A@B.vn.");
  assert.deepEqual(l.own, ["https://kenhthu.vn/"]); assert.equal(l.social.length, 1); assert.equal(l.bio.length, 1); assert.deepEqual(l.emails, ["a@b.vn"]);
});
test("activity bands from latest upload", () => {
  assert.equal(activityOf("2026-12-01T00:00:00Z", now).status, "ACTIVE_EVIDENCE");
  assert.equal(activityOf("2026-03-01T00:00:00Z", now).status, "SOME_SIGNS");
  assert.equal(activityOf("2024-01-01T00:00:00Z", now).status, "POSSIBLY_CLOSED");
  assert.equal(activityOf(null, now).status, "UNVERIFIED");
});
test("channel → CREATOR row: link-in-bio only means no own website", () => {
  const r = channelToRow(ch(), "2026-12-10T00:00:00Z", { topic: "nấu ăn", now, retrievedAt: now.toISOString() });
  assert.equal(r.type, "CREATOR"); assert.equal(r.website_presence, "SOCIAL_ONLY_IN_SOURCES"); assert.equal(r.business_email, "hello@kenhthu.example");
  assert.match(r.social_urls, /youtube\.com\/@kenhthu/); assert.equal(r.social_followers, "120000"); assert.ok(r._commerce && r._bizmail && r._bio);
});
test("score: active mid-size creator without a site ranks above a huge inactive one with a site", () => {
  const a = channelToRow(ch(), new Date(Date.now() - 10 * 864e5).toISOString(), { topic: "x", now, retrievedAt: "" });
  const b = channelToRow(ch({ snippet: { description: "https://bigbrand.vn" }, statistics: { subscriberCount: "5000000" } }), "2024-01-01T00:00:00Z", { topic: "x", now, retrievedAt: "" });
  const sa = scoreCreator(a, cfg), sb = scoreCreator(b, cfg);
  assert.ok(sa.total_score > sb.total_score, `${sa.total_score} > ${sb.total_score}`); assert.ok(sa.total_score <= 100); assert.equal(sa.confidence, "HIGH");
});
test("hidden subscriber count lowers confidence and uses the hidden credit", () => {
  const r = channelToRow(ch({ statistics: { hiddenSubscriberCount: true } }), null, { topic: "x", now, retrievedAt: "" });
  const s = scoreCreator(r, cfg); assert.equal(r.social_followers, ""); assert.equal(s.parts.audience, cfg.creator.audience.hidden); assert.equal(s.confidence, "LOW");
});
test("client: key goes in a header, never in the URL; quota error is explained", async () => {
  const seen = []; const fake = async (u, o) => { seen.push({ u: String(u), h: o.headers }); return { ok: false, status: 403, json: async () => ({ error: { errors: [{ reason: "quotaExceeded" }] } }) }; };
  const yt = client("SECRET", { fetchFn: fake });
  await assert.rejects(() => yt.searchChannels("x"), /Hết hạn mức/);
  assert.ok(!seen[0].u.includes("SECRET")); assert.equal(seen[0].h["X-Goog-Api-Key"], "SECRET"); assert.equal(yt.units, 100);
  assert.throws(() => client(""), /Chưa có YouTube API key/);
});
