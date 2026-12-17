// Central price config for the Business Engine (proposal, Console, contract). Same JSON and arithmetic as the website:
// apps/website/src/content/pricing.json + src/lib/pricing/calc.mjs. approved=false → every figure is an internal draft.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fold } from "./dedupe.mjs";
import * as calc from "../../../apps/website/src/lib/pricing/calc.mjs";

export const pricing = JSON.parse(readFileSync(join(import.meta.dirname, "../../../apps/website/src/content/pricing.json"), "utf8"));
export const LEVELS = pricing.levels; // starter, l1, l2, l3, l4
export const LEVEL_NAME = { starter: "Starter", l1: "L1 Premium Design", l2: "L2 Creative Motion", l3: "L3 Selective 3D", l4: "L4 Immersive 3D" };
/** Console stores levels as STARTER/L1…; the config uses starter/l1… */
export const toId = (x) => { const k = String(x ?? "").trim().toLowerCase(); return LEVELS.includes(k) ? k : null; };
export const money = (v, market = "vn") => calc.formatMoney(pricing, market, v);
export const quote = (o) => calc.quoteContract(pricing, { market: "vn", years: 1, model: "A", ...o });
export const levelPrice = (level, market = "vn") => calc.levelPrice(pricing, market, level);

/** Lowest level named in a fit text ("Starter hoặc L1" → starter): never start from the most expensive option. */
export function levelFromFit(text) {
  const t = fold(text ?? "");
  const hits = LEVELS.filter((l) => (l === "starter" ? /starter/.test(t) : new RegExp(`\\b${l}\\b`).test(t)));
  return hits[0] ?? "starter";
}

/**
 * Recommend a package (brief §23): start from the cheapest level that fits the industry, move up only for a stated
 * need (3D → L3, storytelling motion → L2), and step down to the budget if one is given, saying what scope drops.
 * Returns reasons in Vietnamese for the Founder; nothing here is sent to a customer automatically.
 */
export function recommend({ fit = "", needs = [], budget = null, market = "vn" } = {}) {
  let level = levelFromFit(fit); const why = [`Bắt đầu từ gói thấp nhất hợp với ngành: ${LEVEL_NAME[level]}.`];
  const n = fold(needs.join(" "));
  if (/3d|cau hinh san pham|xoay san pham/.test(n) && LEVELS.indexOf(level) < 3) { level = "l3"; why.push("Cần 3D cho sản phẩm/không gian → L3."); }
  else if (/chuyen dong|ke chuyen|motion|an tuong/.test(n) && LEVELS.indexOf(level) < 2) { level = "l2"; why.push("Cần chuyển động kể chuyện → L2."); }
  if (budget != null) {
    const fits = calc.levelsWithin(pricing, market, budget);
    if (!fits.length) why.push(`Ngân sách ${money(budget, market)} thấp hơn gói Starter: đề xuất thuê theo tháng (B) hoặc giảm phạm vi.`);
    else if (!fits.includes(level)) { const lower = fits.at(-1); why.push(`Ngân sách ${money(budget, market)} chưa đủ ${LEVEL_NAME[level]}: đề xuất ${LEVEL_NAME[lower]} và bớt phạm vi, hoặc thuê theo tháng.`); level = lower; }
  }
  const A1 = quote({ market, level, model: "A", years: 1 }), A3 = quote({ market, level, model: "A", years: 3 });
  const B1 = quote({ market, level, model: "B", years: 1 }), C = quote({ market, level, model: "C" });
  const model = budget != null && budget < A1.total ? "B" : "A";
  why.push(model === "B" ? "Ngân sách ban đầu thấp → gợi ý thuê (B), tối thiểu 12 tháng." : "Mặc định mua, BizForge vận hành (A): khách không phải lo kỹ thuật.");
  return { level, name: LEVEL_NAME[level], model, why, approved: pricing.approved, quotes: { A1, A3, B1, C } };
}

/** Markdown block for internal briefs. Draft prices are labelled; never pasted into customer material while approved=false. */
export function priceBlock(r) {
  const $ = (v) => money(v);
  return [
    `**Gói gợi ý: ${r.name}** · cách mua gợi ý: ${r.model === "A" ? "Mua, BizForge vận hành" : "Thuê theo tháng"}`,
    "",
    ...r.why.map((x) => `- ${x}`),
    "",
    "| Cách mua | Thanh toán | Ghi chú |",
    "|---|---|---|",
    `| A · mua, 1 năm | ${$(r.quotes.A1.total)} | gia hạn ${$(r.quotes.A1.renewalAfter)}/năm |`,
    `| A · mua, 3 năm (−10% vận hành) | ${$(r.quotes.A3.total)} | trung bình ${$(r.quotes.A3.avgMonthly)}/tháng |`,
    `| B · thuê | ${$(levelPrice(r.level).monthly)}/tháng | tối thiểu 12 tháng, 1 năm = ${$(r.quotes.B1.total)} |`,
    `| C · mua đứt | ${$(r.quotes.C.total)} | bảo hành ${r.quotes.C.warrantyDays} ngày, tự vận hành |`,
    "",
    r.approved ? "" : "> Giá **đề xuất, chưa duyệt** (pricing.json approved=false). Chỉ dùng nội bộ; không đưa vào tài liệu gửi khách cho đến khi Founder duyệt.",
  ].join("\n");
}
