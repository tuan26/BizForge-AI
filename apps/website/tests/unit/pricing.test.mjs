// node --test tests/unit/*.mjs  (from apps/website)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as c from "../../src/lib/pricing/calc.mjs";
const cfg = JSON.parse(readFileSync(new URL("../../src/content/pricing.json", import.meta.url)));

test("Founder VN table is the config", () => {
  const want = { starter: [2990000, 1490000, 299000, 3990000], l1: [5990000, 2490000, 599000, 7990000], l2: [8990000, 3490000, 899000, 11990000], l3: [12990000, 4990000, 1299000, 16990000], l4: [19990000, 6990000, 1999000, 26990000] };
  for (const [l, [f, r, m, b]] of Object.entries(want)) assert.deepEqual([cfg.markets.vn.prices[l].first_year, cfg.markets.vn.prices[l].renewal, cfg.markets.vn.prices[l].monthly, cfg.markets.vn.prices[l].buyout], [f, r, m, b]);
  assert.equal(cfg.markets.vn.prices.l4.from, true);
  assert.equal(cfg.approved, false);
});

test("Model A, 1 year = first-year price; design never discounted", () => {
  for (const l of cfg.levels) {
    const q = c.quoteContract(cfg, { market: "vn", level: l, model: "A", years: 1 });
    assert.equal(q.total, cfg.markets.vn.prices[l].first_year);
    assert.equal(q.discount, 0);
  }
  const q5 = c.quoteContract(cfg, { market: "vn", level: "starter", model: "A", years: 5 });
  assert.equal(q5.design, 1500000);
  assert.equal(q5.operationList, 1490000 * 5);
  assert.equal(q5.discount, Math.round(1490000 * 5 * 0.15 / 1000) * 1000);
  assert.equal(q5.total, q5.design + q5.operation);
  assert.equal(q5.renewalAfter, 1490000);
  assert.equal(q5.schedule.reduce((a, s) => a + s.amount, 0), q5.total);
});

test("Durations 2/3/5 years give 5/10/15% on operation only", () => {
  for (const [y, d] of [[2, 0.05], [3, 0.1], [5, 0.15]]) {
    const q = c.quoteContract(cfg, { market: "vn", level: "l2", model: "A", years: y });
    assert.equal(q.discountRate, d);
    assert.equal(q.design, 8990000 - 3490000);
  }
});

test("Model B: rent, quarterly for 1 year, prepaid & discounted for longer terms", () => {
  const q1 = c.quoteContract(cfg, { market: "vn", level: "l1", model: "B", years: 1 });
  assert.equal(q1.total, 599000 * 12);
  assert.equal(q1.schedule.length, 4);
  assert.equal(q1.payNow, 599000 * 3);
  assert.equal(q1.minMonths, 12);
  const q3 = c.quoteContract(cfg, { market: "vn", level: "l1", model: "B", years: 3 });
  assert.equal(q3.total, 599000 * 36 - Math.round(599000 * 36 * 0.1 / 1000) * 1000);
  assert.equal(q3.schedule.length, 1);
});

test("Model C: buyout, no term, no discount, warranty and optional maintenance", () => {
  const q = c.quoteContract(cfg, { market: "vn", level: "l3", model: "C", years: 5 });
  assert.equal(q.total, 16990000);
  assert.equal(q.discount, 0);
  assert.equal(q.renewalAfter, null);
  assert.equal(q.warrantyDays, 120);
  assert.ok(q.maintenanceOptional > 0);
});

test("Buyout is above A design share for every level and market", () => {
  for (const m of Object.keys(cfg.markets)) for (const l of cfg.levels) { const p = c.levelPrice(cfg, m, l); assert.ok(p.buyout > p.design, `${m} ${l}`); assert.ok(p.design > 0); }
});

test("Extras: one-time + recurring, no double count, Custom → consult, other markets → quote", () => {
  const q = c.quoteContract(cfg, { market: "vn", level: "starter", model: "A", extras: { "FP-BOOKING-PRO": 1, "BK-SLOTS": 1, "PG-CONTENT": 2 } });
  const bp = cfg.extras.features.find((x) => x.id === "FP-BOOKING-PRO");
  const pc = cfg.extras.units.find((x) => x.id === "PG-CONTENT");
  assert.equal(q.addons, bp.vn + 2 * pc.vn); // BK-SLOTS is inside Booking Pro
  assert.equal(q.total, 2990000 + bp.vn + 2 * pc.vn + bp.recurring_vn_year);
  assert.equal(q.renewalAfter, 1490000 + bp.recurring_vn_year); // upkeep is part of the renewal (Founder 17/12)
  assert.equal(q.featureRecurringAfter, bp.recurring_vn_year);
  assert.equal(q.level, "starter"); // a feature never upgrades the design level
  const e = c.quoteContract(cfg, { market: "vn", level: "l1", model: "A", extras: { "FP-ECOM-LITE": 1, "FP-CATALOG": 1 } });
  assert.equal(e.addons, cfg.extras.features.find((x) => x.id === "FP-ECOM-LITE").vn);
  const pro = c.quoteContract(cfg, { market: "vn", level: "l1", model: "A", extras: { "FP-ECOM-PRO": 1 } });
  assert.equal(pro.consult, true); assert.deepEqual(pro.extras.consult, ["FP-ECOM-PRO"]);
  assert.equal(c.quoteContract(cfg, { market: "jp", level: "l1", model: "A", extras: { "FP-LANG": 1 } }).addons, null);
  const none = c.quoteContract(cfg, { market: "vn", level: "l1", model: "C" });
  assert.equal(none.total, 7990000); assert.equal(none.consult, false);
});

test("Buy-back: credit 50% of rent paid, floor 40% of buyout", () => {
  assert.equal(c.buybackPrice(cfg, "vn", "starter", 299000 * 12), 3990000 - 299000 * 6);
  assert.equal(c.buybackPrice(cfg, "vn", "starter", 99e6), 0.4 * 3990000);
});

test("Markets keep their own prices (no FX conversion) and format", () => {
  assert.equal(cfg.markets.jp.prices.starter.first_year, 39800);
  assert.equal(cfg.markets.intl.prices.l3.first_year, 1299);
  assert.match(c.formatMoney(cfg, "vn", 2990000), /2\.990\.000/);
  assert.match(c.formatMoney(cfg, "jp", 39800), /39,800/);
  assert.match(c.formatMoney(cfg, "intl", 299), /\$299/);
});

test("Budget → levels within", () => {
  assert.deepEqual(c.levelsWithin(cfg, "vn", 6000000), ["starter", "l1"]);
});

test("Consult rules (17/12): thresholds, languages, special needs, unverified; dynamic pages never count", () => {
  const R = (sel, m = "vn") => c.consultReasons(cfg, m, sel).map((x) => x.code);
  assert.deepEqual(R({ "PG-CONTENT": 10 }), []);
  assert.deepEqual(R({ "PG-CONTENT": 6, "PG-REUSE": 5 }), ["pages"]);
  assert.deepEqual(R({ "LY-KIT": 3, "LY-UNIQUE": 2 }), ["layouts"]);
  assert.deepEqual(R({ "FP-LANG": 2 }), []);
  assert.deepEqual(R({ "FP-LANG": 3 }), ["languages"]);
  assert.deepEqual(R({ "DATA-ENTRY": 500, "DATA-IMPORT": 3 }), []); // shared-layout product pages
  assert.deepEqual(R({ "CX-API": 1 }), ["special"]);
  assert.deepEqual(R({ "FP-CHATBOT": 1 }), ["unverified"]);
  assert.deepEqual(R({ "FP-ECOM-PRO": 1 }), ["custom"]);
  assert.deepEqual(R({ "FP-CMS": 1 }, "jp"), ["market"]);
  // priced items keep their total while the quote is in consultation
  const q = c.quoteContract(cfg, { market: "vn", level: "l1", model: "A", extras: { "FP-CMS": 1, "CX-SECURITY": 1 } });
  assert.equal(q.consult, true); assert.equal(q.addons, cfg.extras.features.find((x) => x.id === "FP-CMS").vn);
});

test("Feature upkeep: billed from year 1, multi-year discount, renewal, model C optional, third-party separate, mid-term pro rata", () => {
  const bp = cfg.extras.features.find((x) => x.id === "FP-BOOKING-PRO"), rec = bp.recurring_vn_year;
  const q3 = c.quoteContract(cfg, { market: "vn", level: "l1", model: "A", years: 3, extras: { "FP-BOOKING-PRO": 1 } });
  assert.equal(q3.featureRecurringList, rec * 3);
  assert.equal(q3.discount, Math.round((2490000 * 3 + rec * 3) * 0.1 / 1000) * 1000);
  assert.equal(q3.total, 5990000 - 2490000 + bp.vn + 2490000 * 3 + rec * 3 - q3.discount);
  assert.equal(q3.renewalAfter, 2490000 + rec);
  const b1 = c.quoteContract(cfg, { market: "vn", level: "l1", model: "B", years: 1, extras: { "FP-BOOKING-PRO": 1 } });
  assert.equal(b1.schedule.reduce((a, s) => a + s.amount, 0), b1.total);
  const cq = c.quoteContract(cfg, { market: "vn", level: "l1", model: "C", extras: { "FP-BOOKING-PRO": 1, "FP-CHATBOT": 1 } });
  assert.equal(cq.total, 7990000 + bp.vn + cfg.extras.features.find((x) => x.id === "FP-CHATBOT").vn); // no mandatory upkeep
  assert.equal(cq.maintenanceOptional, Math.round(2490000 * 0.8 / 1000) * 1000 + rec);
  assert.deepEqual(cq.thirdParty, ["ai_usage"]);
  assert.equal(c.prorateUpkeep(cfg, "vn", rec, 6), Math.round(rec / 2 / 1000) * 1000);
  // covered items: no upkeep counted twice
  const dup = c.quoteContract(cfg, { market: "vn", level: "l1", model: "A", extras: { "FP-BOOKING-PRO": 1, "BK-SLOTS": 1 } });
  assert.equal(dup.featureRecurringList, rec);
});
