import { test } from "node:test";
import assert from "node:assert/strict";
import { recommend, levelFromFit, pricing } from "../lib/pricing.mjs";

test("fit text starts from the cheapest level named", () => {
  assert.equal(levelFromFit("Starter hoặc L1"), "starter");
  assert.equal(levelFromFit("L2 Creative Motion"), "l2");
  assert.equal(levelFromFit("không rõ"), "starter");
});
test("needs become feature packages, never a higher design level (Hybrid Estimation §2)", () => {
  assert.equal(recommend({ fit: "L1 Premium Design" }).level, "l1");
  const r = recommend({ fit: "Starter", needs: ["đặt lịch theo giờ trống, bán hàng online, tiếng Anh"] });
  assert.equal(r.level, "starter");
  assert.deepEqual(r.features.sort(), ["FP-BOOKING-PRO", "FP-ECOM-LITE", "FP-LANG"]);
  const x = Object.fromEntries([...pricing.extras.features].map((f) => [f.id, f]));
  assert.equal(r.quotes.A1.total, 2990000 + x["FP-BOOKING-PRO"].vn + x["FP-ECOM-LITE"].vn + x["FP-LANG"].vn + x["FP-BOOKING-PRO"].recurring_vn_year);
  const c = recommend({ fit: "L1", needs: ["cấu hình sản phẩm 3D"] });
  assert.equal(c.level, "l1"); assert.deepEqual(c.features, ["LY-3D"]);
  assert.ok(c.why.some((w) => /Phương án khác: L2/.test(w)) || c.why.length >= 2);
  assert.equal(recommend({ fit: "L1", needs: ["thanh toán online"] }).consult, true);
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
