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

// Hybrid Estimation (brief §2): needs map to FEATURE packages, never to a higher design level. [pattern on folded text, extra id]
const NEEDS = [
  [/gio trong|chong trung|dat lich theo gio|lich hen nhan vien/, "FP-BOOKING-PRO"],
  [/dat lich|dat ban|dat phong|booking|hen lich|giu cho/, "FP-BOOKING-LITE"],
  [/thanh toan online|cong thanh toan|quan ly kho|ton kho/, "FP-ECOM-PRO"],
  [/gio hang|ban hang online|dat hang|e-?commerce|shop|cua hang online/, "FP-ECOM-LITE"],
  [/danh muc san pham|catalog|nhieu san pham/, "FP-CATALOG"],
  [/cau hinh san pham|configurator|doi mau vat lieu|doi vat lieu/, "LY-3D"],
  [/\b3d\b|xoay san pham/, "FP-3D-VIEWER"],
  [/chuyen dong|ke chuyen|motion|an tuong/, "FP-MOTION-PLUS"],
  [/da ngon ngu|song ngu|hai ngon ngu|2 ngon ngu|tieng anh|tieng nhat|khach nuoc ngoai/, "FP-LANG"],
  [/blog|bai viet|tin tuc/, "FP-BLOG"],
  [/tu sua|cap nhat gia|thuc don|menu|bang gia dich vu/, "FP-CMS"],
  [/chatbot|tra loi tu dong/, "FP-CHATBOT"],
  [/thanh vien|dang nhap|tai khoan khach/, "FP-MEMBER"],
  [/\bseo\b|google maps|tim kiem/, "FP-SEO-PLUS"],
];
const EXTRA = Object.fromEntries([...pricing.extras.units, ...pricing.extras.forms, ...pricing.extras.features].map((x) => [x.id, x]));
const ES_NAME = { "FP-BOOKING-PRO": "Booking Pro", "FP-BOOKING-LITE": "Booking Lite", "FP-ECOM-PRO": "E-commerce Pro", "FP-ECOM-LITE": "E-commerce Lite", "FP-CATALOG": "Danh mục sản phẩm",
  "LY-3D": "Bố cục 3D tương tác", "FP-3D-VIEWER": "3D Viewer Plus", "FP-MOTION-PLUS": "Motion Plus", "FP-LANG": "Thêm một ngôn ngữ", "FP-BLOG": "Blog", "FP-CMS": "CMS cơ bản",
  "FP-CHATBOT": "Chatbot AI", "FP-MEMBER": "Tài khoản thành viên", "FP-SEO-PLUS": "SEO Plus" };
export const extraName = (id) => ES_NAME[id] ?? id;

/** Feature packages a need text asks for (most specific first; a package that already includes another is enough). */
export function featuresFor(needs = []) {
  const n = fold(needs.join(" ")), out = [];
  for (const [re, id] of NEEDS) if (re.test(n) && !out.some((o) => (EXTRA[o]?.includes ?? []).includes(id) || o === id)) out.push(id);
  // Booking Pro covers Lite, E-commerce Pro covers Lite, E-commerce Lite covers the catalogue, LY-3D covers the viewer.
  const drop = { "FP-BOOKING-LITE": "FP-BOOKING-PRO", "FP-ECOM-LITE": "FP-ECOM-PRO", "FP-CATALOG": ["FP-ECOM-LITE", "FP-ECOM-PRO"], "FP-3D-VIEWER": "LY-3D" };
  return out.filter((id) => ![drop[id]].flat().some((d) => d && out.includes(d)));
}

/**
 * Recommend a package (Hybrid Estimation brief §2, §12): the design level comes from the industry fit (cheapest level named),
 * business needs become feature packages on top (Starter + Booking is fine), and the budget can only step the level DOWN.
 * A higher level is mentioned as an alternative only when the motion/3D extras already cost more than the step up.
 * Returns reasons in Vietnamese for the Founder; nothing here is sent to a customer automatically.
 */
export function recommend({ fit = "", needs = [], budget = null, market = "vn" } = {}) {
  let level = levelFromFit(fit); const why = [`Gói thiết kế: thấp nhất hợp với ngành, ${LEVEL_NAME[level]}. Chức năng tính riêng, không nâng gói thiết kế.`];
  const features = featuresFor(needs);
  const extras = Object.fromEntries(features.map((id) => [id, 1]));
  for (const id of features) why.push(EXTRA[id]?.vn == null ? `Cần ${extraName(id)}: tư vấn và ES riêng.` : `Cần ${extraName(id)} → thêm gói chức năng ${money(EXTRA[id].vn)}${EXTRA[id].recurring_vn_year ? ` + ${money(EXTRA[id].recurring_vn_year)}/năm` : ""}.`);
  if (budget != null) {
    const fits = calc.levelsWithin(pricing, market, budget);
    if (!fits.length) why.push(`Ngân sách ${money(budget, market)} thấp hơn gói Starter: đề xuất thuê theo tháng (B) hoặc giảm phạm vi.`);
    else if (!fits.includes(level)) { const lower = fits.at(-1); why.push(`Ngân sách ${money(budget, market)} chưa đủ ${LEVEL_NAME[level]}: đề xuất ${LEVEL_NAME[lower]} và bớt phạm vi, hoặc thuê theo tháng.`); level = lower; }
  }
  const visual = ["LY-3D", "LY-MOTION", "FP-3D-VIEWER", "FP-MOTION-PLUS"].reduce((s, id) => s + (extras[id] ? EXTRA[id]?.vn ?? 0 : 0), 0);
  // The level that includes this kind of visual work: 3D → L3, motion → L2. Only mentioned if it is above the current level.
  const next = extras["LY-3D"] || extras["FP-3D-VIEWER"] ? "l3" : "l2";
  if (visual && LEVELS.indexOf(next) > LEVELS.indexOf(level) && visual >= levelPrice(next, market).first_year - levelPrice(level, market).first_year)
    why.push(`Phương án khác: ${LEVEL_NAME[next]} đã gồm phần hình ảnh/chuyển động này và có thể rẻ hơn tổng gói + chức năng. So sánh với khách trước khi chọn.`);
  const q = (o) => quote({ market, level, extras, ...o });
  const A1 = q({ model: "A", years: 1 }), A3 = q({ model: "A", years: 3 }), B1 = q({ model: "B", years: 1 }), C = q({ model: "C" });
  const model = budget != null && budget < A1.total ? "B" : "A";
  why.push(model === "B" ? "Ngân sách ban đầu thấp → gợi ý thuê (B), tối thiểu 12 tháng." : "Mặc định mua, BizForge vận hành (A): khách không phải lo kỹ thuật.");
  return { level, name: LEVEL_NAME[level], model, features, consult: A1.consult, why, approved: pricing.approved, quotes: { A1, A3, B1, C } };
}

/** Markdown block for internal briefs. Draft prices are labelled; never pasted into customer material while approved=false. */
export function priceBlock(r) {
  const $ = (v) => money(v);
  return [
    `**Gói gợi ý: ${r.name}${r.features?.length ? " + " + r.features.map(extraName).join(" + ") : ""}** · cách mua gợi ý: ${r.model === "A" ? "Mua, BizForge vận hành" : "Thuê theo tháng"}`,
    "",
    ...r.why.map((x) => `- ${x}`),
    "",
    "| Cách mua | Thanh toán | Ghi chú |",
    "|---|---|---|",
    `| A · mua, 1 năm | ${$(r.quotes.A1.total)} | gia hạn ${$(r.quotes.A1.renewalAfter)}/năm |`,
    `| A · mua, 3 năm (−10% vận hành) | ${$(r.quotes.A3.total)} | trung bình ${$(r.quotes.A3.avgMonthly)}/tháng |`,
    `| B · thuê | ${$(levelPrice(r.level).monthly)}/tháng${r.quotes.B1.addons ? ` + ${$(r.quotes.B1.addons)} chức năng trả trước` : ""} | tối thiểu 12 tháng, 1 năm = ${$(r.quotes.B1.total)} |`,
    `| C · mua đứt | ${$(r.quotes.C.total)} | bảo hành ${r.quotes.C.warrantyDays} ngày, tự vận hành |`,
    r.consult ? "\n> Có hạng mục cần tư vấn và ES riêng: tổng trên chưa gồm phần đó." : "",
    "",
    r.approved ? "" : "> Giá **đề xuất, chưa duyệt** (pricing.json approved=false). Chỉ dùng nội bộ; không đưa vào tài liệu gửi khách cho đến khi Founder duyệt.",
    `> Bảng giá phiên bản ${pricing.version}${pricing.extras?.approved_at ? ` · giá chức năng bổ sung Founder duyệt ${pricing.extras.approved_at}` : ""}. Báo giá chính thức: lập ước tính trong Console (tab Ước tính) và chốt; hợp đồng lưu phiên bản bảng giá khi ký.`,
  ].join("\n");
}
