// Hybrid Estimation: Standard Estimation Catalog (config/estimation.json) → cost, minimum and recommended price per item,
// package scope check against target hours, 8 validation projects and an add-on attach scenario.
//   node tools/finance/estimate.mjs            summary in the terminal
//   node tools/finance/estimate.mjs --md       Markdown report (for docs/research)
//   node tools/finance/estimate.mjs --write    write computed fields into the catalog and sync CUSTOMER prices into pricing.json
// Internal numbers (hours, cost, margin) stay in config/; the website only receives customer prices.
import { readFileSync, writeFileSync } from "node:fs";
import { quoteContract } from "../../apps/website/src/lib/pricing/calc.mjs";

const root = new URL("../../", import.meta.url);
const ES_PATH = new URL("config/estimation.json", root), PR_PATH = new URL("apps/website/src/content/pricing.json", root);
export const ES = JSON.parse(readFileSync(ES_PATH));
const P = JSON.parse(readFileSync(PR_PATH));
const A = JSON.parse(readFileSync(new URL("config/cost-assumptions.json", root)));
const R = ES.rules, TAX = A.tax_pct / 100, H = R.hour_cost;
const byId = Object.fromEntries(ES.items.map((x) => [x.id, x]));
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
const up = (v, step) => Math.ceil(v / step) * step;
/** Customer-friendly price: …90.000 endings from 100k up, 5.000 steps below. */
const nice = (v) => (v < 100000 ? up(v, 5000) : up(v + 10000, 100000) - 10000);

/** Cost and price checks for one catalog item (one unit). */
export function evalItem(x) {
  const human = sum(x.effort_reuse);
  const direct = human * H + x.ai_hours * R.ai_cost_per_hour + (x.direct_cost ?? 0);
  const buffer = R.buffer[x.complexity];
  if (x.complexity === "Custom" || buffer == null) return { ...x, human, direct, buffer: null, min: null, rec: null, expM: null, worstM: null, verdict: "ES riêng" };
  const floor = direct * (1 + buffer) / (1 - TAX), min = up(floor, floor < 100000 ? 5000 : 10000); // break-even with full buffer (plain rounding)
  const fp = x.founder_price;
  const m = (p) => (p ? (p * (1 - TAX) - direct) / p : null);
  const w = (p) => (p ? (p * (1 - TAX) - direct * (1 + buffer)) / p : null);
  let rec = fp, verdict = "giữ giá";
  if (fp === 0) { rec = 0; verdict = human ? "đã gồm trong gói" : "không tính thêm"; }
  else if (fp == null || m(fp) < R.floor_margin || w(fp) < 0) {
    // Below the floor: the lowest customer price that reaches the target margin and survives the buffer.
    rec = nice(Math.max(direct / (1 - TAX - R.target_margin), direct * (1 + buffer) / (1 - TAX)));
    verdict = fp == null ? "giá mới" : rec > fp ? "đề xuất tăng hoặc thu hẹp phạm vi" : "giữ giá";
  }
  return { ...x, human, direct: Math.round(direct), buffer, min, rec, fpM: m(fp), expM: m(rec), worstM: w(rec), verdict };
}
export const items = ES.items.map(evalItem);
const I = Object.fromEntries(items.map((x) => [x.id, x]));

// Package composition (brief §3): standard scope expressed with catalog items, compared with the target hours.
export const PKG = {
  starter: [["Cá nhân hoá mẫu (logo, màu, chữ, ảnh khách gửi)", 1.5], ["3 trang dùng layout của mẫu", 3, "PG-REUSE"], ["2 layout lấy nguyên từ mẫu", 0], ["Form liên hệ", 1, "FM-CONTACT"], ["QA tự động + kiểm tay 2 thiết bị", 1], ["Triển khai", 0.5], ["1 vòng chỉnh sửa", 0.5]],
  l1: [["Art direction theo thương hiệu", 1.5], ["5 trang dùng layout", 5, "PG-REUSE"], ["3 layout điều chỉnh từ mẫu", 1.5], ["1 layout mới ghép từ component library", 1, "LY-KIT"], ["Form thứ 2 gửi email", 1, "FM-EMAIL"], ["QA", 1.2], ["Triển khai", 0.5], ["2 vòng chỉnh sửa (gom góp ý)", 1]],
  l2: [["Art direction theo thương hiệu", 1.5], ["7 trang dùng layout", 7, "PG-REUSE"], ["3 layout điều chỉnh từ mẫu", 1.5], ["1 layout mới ghép từ component library", 1, "LY-KIT"], ["1 Creative Motion Layout (dùng mẫu chuyển động có sẵn)", 1, "LY-MOTION"], ["Form thứ 2", 1, "FM-EMAIL"], ["QA + hiệu năng mobile", 1.5], ["Triển khai", 0.5], ["2 vòng chỉnh sửa", 1.5]],
  l3: [["Art direction theo thương hiệu", 1.5], ["7 trang dùng layout", 7, "PG-REUSE"], ["3 layout điều chỉnh từ mẫu", 1.5], ["1 layout mới ghép từ component library", 1, "LY-KIT"], ["1 Interactive 3D Layout (mô hình khách cung cấp/có giấy phép)", 1, "LY-3D"], ["Chuyển động nhẹ", 1.5], ["Form thứ 2", 1, "FM-EMAIL"], ["QA thiết bị + ảnh dự phòng", 2], ["Triển khai", 0.5], ["3 vòng chỉnh sửa", 2.25]],
};
export const TARGET = A.recommended.build_hours;
export function pkgHours(l) {
  return PKG[l].map(([label, a, id]) => ({ label, hours: id ? a * I[id].human : a })).reduce((s, x) => s + x.hours, 0);
}
/** Year-1 margin of model A with a given build time (same cost basis as model.mjs "recommended"). */
function pkgY1(l, build) {
  const fy = quoteContract(P, { market: "vn", level: l, model: "A", years: 1 }).total;
  const ops = (P.scope[l].edit_hours_year * A.recommended.edit_hours_usage + A.recommended.maint_hours_year[l]) * H + A.infra_per_site_year[l];
  const cost = (build + A.recommended.sales_hours_per_won_deal) * H + ops + fy * TAX;
  return { fy, cost, m: (fy - cost) / fy };
}

// Validation projects (brief §13).
export const CASES = [
  { n: 1, name: "Website cá nhân", level: "starter", sample: "BF-PRO-001", add: [] },
  { n: 2, name: "Nhà hàng: thực đơn + đặt bàn", level: "l1", sample: "BF-FOOD-001", add: [["FP-BOOKING-LITE", 1], ["FP-CMS", 1]] },
  { n: 3, name: "Spa có Booking", level: "l1", sample: "BF-SPA-001", add: [["FP-BOOKING-PRO", 1]] },
  { n: 4, name: "B2B hai ngôn ngữ", level: "l1", sample: "BF-JAPAN-001", add: [["FP-LANG", 1], ["PG-CONTENT", 2]] },
  { n: 5, name: "Mỹ phẩm có E-commerce", level: "l1", sample: "BF-BEAUTY-001", add: [["FP-ECOM-LITE", 1], ["DATA-IMPORT", 1]] },
  { n: 6, name: "Thương hiệu Creative Motion", level: "l2", sample: "BF-DRINK-001", add: [] },
  { n: 7, name: "Nội thất 3D Product Configurator", level: "l3", sample: "BF-3D-001", add: [] },
  { n: 8, name: "Website Immersive 3D", level: "l4", sample: null, add: [] },
];
export function evalCase(c) {
  if (c.level === "l4") {
    // No sample at L4: estimate from the catalog only, never as an exact price.
    const h = 55, fy = P.markets.vn.prices.l4.first_year;
    return { ...c, hours: h, price: fy, cost: (h + 3) * H + fy * TAX, custom: true };
  }
  const build = pkgHours(c.level) + c.add.reduce((s, [id, q]) => s + I[id].human * q, 0);
  const addPrice = c.add.reduce((s, [id, q]) => s + (I[id].rec ?? 0) * q, 0);
  const addAi = c.add.reduce((s, [id, q]) => s + I[id].ai_hours * R.ai_cost_per_hour * q, 0);
  const recurring = c.add.reduce((s, [id, q]) => s + (I[id].recurring_cost_year ?? 0) * q, 0);
  const y = pkgY1(c.level, build);
  const price = y.fy + addPrice, cost = y.cost + addAi + addPrice * TAX + recurring;
  return { ...c, hours: build, price, cost, m: (price - cost) / price, custom: c.add.some(([id]) => I[id].complexity === "Custom") };
}

// Add-on attach scenario: 54 customers/year (4–5 per month), Founder-assumed attach rates (to replace with real data).
const ATTACH = { "FP-CONTACT-PLUS": 0.4, "FP-BOOKING-LITE": 0.2, "FP-CMS": 0.2, "FP-LANG": 0.1, "FP-SEO-PLUS": 0.15, "FP-CATALOG": 0.08, "FP-ECOM-LITE": 0.08, "FP-BOOKING-PRO": 0.06, "FP-MOTION-PLUS": 0.05, "FP-3D-VIEWER": 0.03, "FP-BLOG": 0.05, "PG-CONTENT": 0.5 };
export function attach(n = 54) {
  let rev = 0, cost = 0, hours = 0;
  for (const [id, r] of Object.entries(ATTACH)) { const x = I[id]; rev += n * r * x.rec; cost += n * r * (x.direct + x.rec * TAX); hours += n * r * x.human; }
  return { n, rev, cost, m: (rev - cost) / rev, hours };
}

const vnd = (v) => (v == null ? "–" : `${Math.round(v).toLocaleString("vi-VN")}đ`);
const pct = (v) => (v == null ? "–" : `${Math.round(v * 100)}%`);
const REUSE = { tested: "Có sẵn, đã kiểm thử", partial: "Dùng lại một phần", new: "Phát triển mới", unknown: "Chưa đủ thông tin" };
const MB = R.margin_bands, GT = R.group_targets;
/** Founder 17/12 bands: ≥40% target, 25–<40% Founder review, <25% risk, below cost loss. */
const bandVi = (m, g) => m == null ? "–" : (m < 0 ? "Lỗ" : m >= MB.target ? "Đạt" : m >= MB.review ? "Xem xét" : "Rủi ro") + (g && m >= 0 ? (m >= g[0] ? " · đạt nhóm" : " · dưới nhóm") : "");
const CONF = { tested: "Cao", partial: "Trung bình", new: "Thấp", unknown: "Không có" };

export function markdown() {
  const o = [];
  o.push("### Hạng mục ES (đơn giá cho 1 đơn vị, VND, chưa VAT)", "", `Giờ người = BA + Design + Dev + QA + Deploy khi dùng lại component. Đơn giá giờ ${vnd(H)}, AI ${vnd(R.ai_cost_per_hour)}/giờ (Claude Pro chia theo giờ dùng), thuế ${A.tax_pct}% doanh thu. Giá tối thiểu = chi phí × (1 + buffer) sau thuế. Biên = sau thuế, chưa dùng buffer.`, "",
    "| ID | Hạng mục | Mức | Tái sử dụng | Giờ từ đầu | Giờ dùng lại | Giờ AI | Chi phí trực tiếp | Định kỳ/năm (chi phí → giá) | Giá tối thiểu | Giá Founder | Biên ở giá Founder | Giá đề xuất | Biên | Tin cậy | Kết luận |",
    "|---|---|---|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---|---|");
  for (const x of items) o.push(`| ${x.id} | ${x.name} | ${x.complexity} | ${REUSE[x.reuse.status]} | ${x.effort_scratch_hours || "–"} | ${x.human ? +x.human.toFixed(2) : "–"} | ${x.ai_hours || "–"} | ${x.complexity === "Custom" ? "–" : vnd(x.direct)} | ${x.recurring_price_year || x.recurring_cost_year ? `${vnd(x.recurring_cost_year)} → ${vnd(x.recurring_price_year)}` : "–"} | ${vnd(x.min)} | ${vnd(x.founder_price)} | ${pct(x.fpM)} | ${x.complexity === "Custom" ? "Cần tư vấn" : vnd(x.rec)} | ${pct(x.expM)} ${x.complexity === "Custom" ? "" : bandVi(x.expM, GT.addon)} | ${CONF[x.reuse.status]} | ${x.verdict} |`);
  o.push("", "### Phạm vi gói so với giờ mục tiêu", "", "| Gói | Giờ theo phạm vi mới | Giờ mục tiêu | Chênh | Biên năm đầu (A) ở giờ theo phạm vi | Mức (mục tiêu nhóm) |", "|---|---:|---:|---:|---:|---|");
  for (const l of Object.keys(PKG)) { const h = pkgHours(l); o.push(`| ${l} | ${h.toFixed(1)} | ${TARGET[l]} | ${(h - TARGET[l]).toFixed(1)} | ${pct(pkgY1(l, h).m)} | ${bandVi(pkgY1(l, h).m, GT[l])} (${GT[l].map(pct).join("–")}) |`); }
  o.push("", "Thành phần:", "");
  for (const l of Object.keys(PKG)) o.push(`- **${l}**: ${PKG[l].map(([label, a, id]) => `${label} ${(id ? a * I[id].human : a).toFixed(2).replace(/\.?0+$/, "")}h`).join("; ")}`);
  o.push("", "### 8 dự án mẫu (mua, BizForge vận hành, năm đầu)", "", "| # | Dự án | Gói + chức năng | Mẫu | Giờ người | Giá khách trả năm đầu | Chi phí | Biên |", "|---|---|---|---|---:|---:|---:|---:|");
  for (const c of CASES.map(evalCase)) o.push(`| ${c.n} | ${c.name} | ${c.level}${c.add.length ? " + " + c.add.map(([id, q]) => (q > 1 ? `${q}×` : "") + I[id].name).join(" + ") : ""} | ${c.sample ?? "chưa có"} | ${c.hours.toFixed(1)} | ${c.custom ? "từ " : ""}${vnd(c.price)} | ${vnd(c.cost)} | ${c.custom ? "ES riêng" : pct(c.m)} |`);
  const a = attach();
  o.push("", `### Chức năng bổ sung: ${a.n} khách/năm, tỷ lệ mua giả định`, "", `Doanh thu thêm ${vnd(a.rev)}, chi phí ${vnd(a.cost)}, biên ${pct(a.m)}, thêm ${Math.round(a.hours)} giờ người/năm. Tỷ lệ: ${Object.entries(ATTACH).map(([k, v]) => `${I[k].name} ${pct(v)}`).join(", ")}.`);
  return o.join("\n");
}

/** Write computed fields back into the catalog and sync customer prices into pricing.json (no hours, no margins). */
function write() {
  const OLD_EXTRAS = P.extras ?? {};
  ES.items = ES.items.map((x) => { const e = I[x.id]; return { ...x, buffer: e.buffer, target_margin: e.complexity === "Custom" ? null : R.target_margin, min_price: e.min, recommended_price: e.rec }; });
  writeFileSync(ES_PATH, JSON.stringify(ES, null, 1) + "\n");
  const pub = (pre) => items.filter((x) => x.customer_facing && pre.some((p) => x.id.startsWith(p)));
  P.extras = {
    _doc: OLD_EXTRAS._doc ?? "Customer prices synced from config/estimation.json by tools/finance/estimate.mjs --write (VN only; other markets: quote). null = consult and quote separately.",
    units: pub(["PG-", "LY-", "DATA-"]).filter((x) => x.rec !== 0).map((x) => ({ id: x.id, vn: x.rec })),
    forms: pub(["FM-", "BK-"]).filter((x) => x.rec !== 0).map((x) => ({ id: x.id, vn: x.complexity === "Custom" ? null : x.rec, from: x.complexity === "Custom" ? x.founder_price : undefined, recurring_vn_year: x.recurring_price_year || undefined })),
    features: pub(["FP-"]).map((x) => ({ id: x.id, vn: x.complexity === "Custom" ? null : x.rec, from: x.complexity === "Custom" ? x.founder_price : undefined, recurring_vn_year: x.recurring_price_year || undefined, includes: x.included.filter((i) => /^(FP|FM|BK|API)-/.test(i)) })),
  };
  const flag = (x) => ({ verified: ["new", "unknown"].includes(x.reuse?.status) ? false : undefined, third_party: x.third_party });
  for (const k of ["units", "forms", "features"]) P.extras[k] = P.extras[k].map((e) => ({ ...e, ...flag(I[e.id]) }));
  const cr = R.consult_rules; P.extras.consult_rules = { max_extra_pages: cr.max_extra_pages, max_new_layouts: cr.max_new_layouts, max_extra_languages: cr.max_extra_languages, page_ids: cr.page_ids, layout_ids: cr.layout_ids, language_id: cr.language_id };
  P.extras.special = R.special_needs.map((x) => ({ id: x.id, vn: null }));
  P.extras.approved_at = OLD_EXTRAS.approved_at; P.extras.markets_other = OLD_EXTRAS.markets_other;
  delete P.addons;
  writeFileSync(PR_PATH, JSON.stringify(P, null, 2) + "\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (process.argv.includes("--write")) { write(); console.log("catalog + pricing.json extras updated"); }
  else if (process.argv.includes("--md")) console.log(markdown());
  else { for (const x of items) console.log(x.id.padEnd(16), String(x.human.toFixed(2)).padStart(5), "h", vnd(x.founder_price).padStart(12), pct(x.fpM).padStart(5), "→", (x.complexity === "Custom" ? "ES" : vnd(x.rec)).padStart(12), pct(x.expM).padStart(5), x.verdict); for (const l of Object.keys(PKG)) console.log(l, pkgHours(l).toFixed(1), "h vs", TARGET[l], pct(pkgY1(l, pkgHours(l)).m)); for (const c of CASES.map(evalCase)) console.log(c.n, c.name, c.hours.toFixed(1), "h", vnd(c.price), c.custom ? "ES" : pct(c.m)); console.log(attach()); }
}
