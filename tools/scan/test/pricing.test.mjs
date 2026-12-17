import { test } from "node:test";
import assert from "node:assert/strict";
import { recommend, levelFromFit, pricing } from "../lib/pricing.mjs";

test("fit text starts from the cheapest level named", () => {
  assert.equal(levelFromFit("Starter hoặc L1"), "starter");
  assert.equal(levelFromFit("L2 Creative Motion"), "l2");
  assert.equal(levelFromFit("không rõ"), "starter");
});
test("needs move the level up only when stated", () => {
  assert.equal(recommend({ fit: "L1 Premium Design" }).level, "l1");
  assert.equal(recommend({ fit: "L1 Premium Design", needs: ["cấu hình sản phẩm 3D"] }).level, "l3");
});
test("budget steps the level down and suggests renting when the first year does not fit", () => {
  const r = recommend({ fit: "L1", needs: ["3D"], budget: 7000000 });
  assert.equal(r.level, "l1");
  const low = recommend({ fit: "Starter", budget: 1000000 });
  assert.equal(low.model, "B");
});
test("quotes follow the central config", () => {
  const r = recommend({ fit: "L1" });
  assert.equal(r.quotes.A1.total, pricing.markets.vn.prices.l1.first_year);
  assert.equal(r.quotes.C.total, pricing.markets.vn.prices.l1.buyout);
  assert.equal(r.approved, false);
});
