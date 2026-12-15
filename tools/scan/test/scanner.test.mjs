import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { phoneKey, domainKey, dedupe, samePlace } from "../lib/dedupe.mjs";
import { websitePresence, pageMatches, extractContacts, activity } from "../lib/verify.mjs";
import { normalize, buildQuery } from "../lib/providers/osm.mjs";
import * as places from "../lib/providers/places.mjs";
import { scoreProspect } from "../lib/opportunity.mjs";
const cfg = JSON.parse(readFileSync(new URL("../../../config/scoring.json", import.meta.url)));
const now = new Date("2026-12-15T00:00:00Z");

test("phoneKey normalizes Vietnamese formats", () => {
  assert.equal(phoneKey("+84 24 3825 1234"), phoneKey("024.3825.1234"));
  assert.equal(phoneKey("84912345678"), phoneKey("0912 345 678"));
  assert.equal(phoneKey("113"), "");
});
test("domainKey strips www and scheme", () => assert.equal(domainKey("https://www.Example.vn/menu"), "example.vn"));

test("dedupe merges same phone and near-identical names; keeps chain branches separate", () => {
  const a = { source_id: "n/1", name: "Nhà hàng Hoa Sen", lat: 21.0300, lon: 105.8500, phone: "024 3825 1234", website: "", social: [], evidence: [{ url: "a" }] };
  const b = { source_id: "w/2", name: "Hoa Sen Restaurant", lat: 21.03003, lon: 105.85002, phone: "", website: "hoasen.vn", social: [], evidence: [{ url: "b" }] };
  const c = { source_id: "n/3", name: "Hoa Sen", lat: 21.0400, lon: 105.8600, phone: "+84 24 3825 1234", website: "", social: [], evidence: [] };
  const d = { source_id: "n/4", name: "Phở Gà Mẫu", lat: 21.0, lon: 105.8, phone: "", website: "", social: [], evidence: [] };
  const e = { source_id: "n/5", name: "Phở Gà Mẫu", lat: 21.01, lon: 105.81, phone: "", website: "", social: [], evidence: [] };
  assert.equal(samePlace(a, b), "name+distance");
  const { unique, duplicates } = dedupe([a, b, c, d, e]);
  assert.equal(unique.length, 3); assert.equal(duplicates.length, 2);
  assert.equal(unique[0].website, "hoasen.vn"); assert.equal(unique[0].evidence.length, 2);
  assert.equal(unique.find((u) => u.source_id === "n/4").chain_size, 2);
});

test("website presence never claims 'no website' from missing data", () => {
  assert.equal(websitePresence({ website: "", social: [] }).presence, "NOT_FOUND_IN_SOURCES");
  assert.equal(websitePresence({ website: "", social: ["https://facebook.com/x"] }).presence, "SOCIAL_ONLY_IN_SOURCES");
  assert.equal(websitePresence({ website: "https://foody.vn/x", social: [] }).presence, "NOT_FOUND_IN_SOURCES");
  assert.deepEqual(websitePresence({ website: "hoasen.vn", social: [] }), { presence: "FOUND", website: "hoasen.vn" });
});

test("page match uses phone or name tokens", () => {
  const c = { name: "Nhà hàng Hoa Sen Quán", phone: "024 3825 1234" };
  assert.equal(pageMatches(c, "<p>Hotline 024.3825.1234</p>").match, "VERIFIED");
  assert.equal(pageMatches(c, "<h1>Hoa Sen</h1>").match, "LIKELY");
  assert.equal(pageMatches(c, "<h1>Domain for sale</h1>").match, "MISMATCH");
  const k = extractContacts('<a href="tel:0912345678">x</a><a href="mailto:Info@HoaSen.vn">m</a> © 2019-2026 Hoa Sen', 2026);
  assert.deepEqual([k.tel[0], k.mail[0], k.copyright_year], ["0912345678", "info@hoasen.vn", 2026]);
});

test("activity needs dated evidence to be ACTIVE", () => {
  assert.equal(activity({ extra: {}, social: [] }, null, now).status, "UNVERIFIED");
  assert.equal(activity({ extra: { osm_last_edit: "2026-01-01T00:00:00Z" }, social: [], opening_hours: "" }, null, now).status, "SOME_SIGNS");
  assert.equal(activity({ extra: { check_date: "2026-06-01" }, social: [] }, null, now).status, "ACTIVE_EVIDENCE");
  assert.equal(activity({ extra: {}, social: [] }, { check: "OK", copyright_year: 2026 }, now).status, "ACTIVE_EVIDENCE");
  assert.equal(activity({ extra: { closed_hint: true }, social: [] }, null, now).status, "POSSIBLY_CLOSED");
});

test("OSM normalize moves social links out of website and keeps evidence", () => {
  const c = normalize({ type: "node", id: 42, lat: 21, lon: 105.8, timestamp: "2025-03-01T00:00:00Z",
    tags: { name: "Quán Mẫu", website: "https://www.facebook.com/quanmau", phone: "024 1234 5678;0912 000 000", "addr:street": "Phố Mẫu" } }, "2026-12-15");
  assert.equal(c.website, ""); assert.deepEqual(c.social, ["https://www.facebook.com/quanmau"]);
  assert.equal(c.phone, "024 1234 5678"); assert.equal(c.evidence[0].url, "https://www.openstreetmap.org/node/42");
  assert.match(buildQuery([["amenity", "restaurant"]], [1, 2, 3, 4]), /nwr\["amenity"="restaurant"\]\["name"\]\(1,2,3,4\);/);
});

test("paid provider is off by default", async () => {
  assert.equal(places.enabled, false); assert.equal(places.cost, "paid");
  await assert.rejects(places.search(), /disabled/);
});

test("scoring: 'not found in sources' is not treated as confirmed no-website", () => {
  const base = { prospect_id: "X", name: "X", industry: "Nhà hàng", website_url: "" };
  const confirmed = scoreProspect({ ...base }, null, cfg, now);
  const unconfirmed = scoreProspect({ ...base, website_presence: "NOT_FOUND_IN_SOURCES" }, null, cfg, now);
  assert.equal(confirmed.website_need, 20); assert.equal(unconfirmed.website_need, 14);
  assert.match(unconfirmed.unverified_info, /Chưa xác nhận/);
  assert.equal(scoreProspect({ ...base, activity_status: "POSSIBLY_CLOSED" }, null, cfg, now).activity, 0);
});

test("showroom sample picker prefers same then adjacent industry", async () => {
  const { pickSamples } = await import("../lib/samples.mjs");
  const cat = [{ code: "A", industry: "Mỹ phẩm" }, { code: "B", industry: "Quán cà phê & đồ uống", featured: true }, { code: "C", industry: "Nhà hàng" }, { code: "D", industry: "Sản xuất & B2B" }];
  assert.deepEqual(pickSamples(cat, "Nhà hàng").map((s) => s.code), ["C", "B"]);
  assert.deepEqual(pickSamples(cat, "Nha khoa", 1).map((s) => s.code), ["B"]); // no dental sample: falls back to featured
  assert.equal(pickSamples(cat, "Spa")[0].code, "A");
});
