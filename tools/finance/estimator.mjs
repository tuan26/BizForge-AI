// Internal Estimator (Hybrid Estimation brief §11): one estimate = design package + catalog items (with per-role hours the
// Founder can adjust) + rates. Returns cost, minimum price, recommended price, the list price customers see, the price
// actually quoted, margin and warnings. Internal only (Console); the website never receives hours, costs or margins.
import { readFileSync } from "node:fs";
import { quoteContract, extrasTotal } from "../../apps/website/src/lib/pricing/calc.mjs";
import { ES, items as CATALOG, PKG, pkgHours } from "./estimate.mjs";

const root = new URL("../../", import.meta.url);
const A = JSON.parse(readFileSync(new URL("config/cost-assumptions.json", root)));
export const pricingCfg = () => JSON.parse(readFileSync(new URL("apps/website/src/content/pricing.json", root)));
const ROLES = ["ba", "design", "dev", "qa", "deploy"];
const byId = Object.fromEntries(CATALOG.map((x) => [x.id, x]));
const sum = (o) => ROLES.reduce((s, r) => s + (+o?.[r] || 0), 0);

/** Defaults the Founder can change per estimate. */
export function defaults() {
  const R = ES.rules;
  return { hour_cost: R.hour_cost, ai_cost_per_hour: R.ai_cost_per_hour, buffer: R.buffer, target_margin: R.target_margin, floor_margin: R.floor_margin,
    tax_pct: A.tax_pct, sales_hours: A.recommended.sales_hours_per_won_deal, edit_usage: A.recommended.edit_hours_usage,
    maint_hours_year: A.recommended.maint_hours_year, infra_year: A.infra_per_site_year, l4_hours: A.recommended.build_hours.l4 };
}

/** Catalog for the Console picker: everything except computed internals the UI does not need. */
export const catalog = () => CATALOG.map((x) => ({ id: x.id, category: x.category, name: x.name, description: x.description, complexity: x.complexity, unit: x.unit,
  standard_scope: x.standard_scope, included: x.included, excluded: x.excluded, effort: x.effort_reuse, hours: +x.human.toFixed(2), ai_hours: x.ai_hours,
  reuse: x.reuse?.status, price: x.complexity === "Custom" ? null : x.rec, from: x.founder_price, recurring_cost_year: x.recurring_cost_year ?? 0,
  recurring_price_year: x.recurring_price_year ?? 0, customer_facing: x.customer_facing, approval: x.approval, actual_effort: x.actual_effort ?? [] }));

/**
 * @param {{ level: string, model?: "A"|"B"|"C", years?: number, items?: {id:string, qty?:number, complexity?:string, hours?:Record<string,number>, ai_hours?:number, price?:number, recurring_price_year?:number, recurring_cost_year?:number, note?:string}[],
 *   rates?: Partial<ReturnType<typeof defaults>>, package_hours?: number, quote_price?: number|null }} d
 */
export function estimate(d) {
  const P = pricingCfg(), r = { ...defaults(), ...(d.rates ?? {}) };
  const level = d.level, model = d.model ?? "A", years = model === "C" ? 0 : (d.years ?? 1), H = +r.hour_cost, TAX = +r.tax_pct / 100;
  const buf = (c) => (r.buffer?.[c] ?? null);
  const pkgH = d.package_hours != null && d.package_hours !== "" ? +d.package_hours : level === "l4" ? +r.l4_hours : pkgHours(level);
  const warnings = [];
  const lines = (d.items ?? []).map((it) => {
    const c = byId[it.id], qty = Math.max(1, +it.qty || 1), complexity = it.complexity || c?.complexity || "Custom";
    const roles = it.hours && sum(it.hours) > 0 ? it.hours : c?.effort_reuse ?? {};
    const hours = sum(roles) * qty, ai = (it.ai_hours ?? c?.ai_hours ?? 0) * qty;
    const custom = complexity === "Custom";
    const unitPrice = it.price != null && it.price !== "" ? +it.price : custom ? null : c?.rec ?? null;
    if (custom && unitPrice == null) warnings.push(`${it.id}: hạng mục Custom, cần nhập giờ và giá (ES riêng).`);
    if (custom && !sum(roles)) warnings.push(`${it.id}: chưa có giờ ước tính.`);
    const recPrice = (it.recurring_price_year ?? c?.recurring_price_year ?? 0) * qty, recCost = (it.recurring_cost_year ?? c?.recurring_cost_year ?? 0) * qty;
    const direct = hours * H + ai * r.ai_cost_per_hour;
    return { id: it.id, name: c?.name ?? it.id, qty, complexity, roles, hours, ai, direct, buffer: buf(complexity), price: unitPrice == null ? null : unitPrice * qty,
      unit_price: unitPrice, recurring_price_year: recPrice, recurring_cost_year: recCost, note: it.note ?? "", custom };
  });
  // List price: the package (central config) + extras at their customer price. Items without a catalog price use the entered price.
  const sel = Object.fromEntries(lines.filter((l) => byId[l.id]?.customer_facing && l.price != null && byId[l.id]?.rec === l.unit_price).map((l) => [l.id, l.qty]));
  const base = quoteContract(P, { market: "vn", level, model, years: years || 1, extras: sel });
  const inList = new Set(base.extras.lines.map((x) => x.id)), covered = new Set(Object.keys(sel).filter((id) => !inList.has(id)));
  const manual = lines.filter((l) => !inList.has(l.id) && !covered.has(l.id));
  const manualOnce = manual.reduce((s, l) => s + (l.price ?? 0), 0), manualRec = manual.reduce((s, l) => s + l.recurring_price_year, 0) * (years || 0);
  const list = base.total + manualOnce + manualRec;
  const quoted = d.quote_price != null && d.quote_price !== "" ? +d.quote_price : list;

  // Cost over the contract: build + sales + operation (edit/maint hours, infra) per year + AI + item recurring costs + tax.
  const itemHours = lines.filter((l) => !covered.has(l.id)).reduce((s, l) => s + l.hours, 0);
  const itemAi = lines.filter((l) => !covered.has(l.id)).reduce((s, l) => s + l.ai, 0);
  const opsYears = model === "C" ? 0 : years;
  const opsHours = opsYears * ((P.scope[level].edit_hours_year ?? 0) * r.edit_usage + (r.maint_hours_year?.[level] ?? 0));
  const build = (pkgH + itemHours) * H + itemAi * r.ai_cost_per_hour;
  const sales = r.sales_hours * H;
  const ops = opsHours * H + opsYears * (r.infra_year?.[level] ?? 0) + lines.reduce((s, l) => s + l.recurring_cost_year, 0) * opsYears;
  const direct = build + sales + ops;
  // Buffer: package hours use the Standard buffer; items their own (Custom items: Advanced buffer as a floor).
  const bufCost = pkgH * H * (buf("Standard") ?? 0.2) + lines.filter((l) => !covered.has(l.id)).reduce((s, l) => s + l.direct * (l.buffer ?? buf("Advanced") ?? 0.35), 0);
  const min = Math.ceil((direct + bufCost) / (1 - TAX) / 1000) * 1000;
  const recommended = Math.ceil(Math.max(direct / (1 - TAX - r.target_margin), (direct + bufCost) / (1 - TAX)) / 10000) * 10000;
  const cost = direct + quoted * TAX;
  const margin = quoted ? (quoted - cost) / quoted : null, worst = quoted ? (quoted - cost - bufCost) / quoted : null;
  let risk = "ok";
  if (quoted < direct + quoted * TAX) { risk = "loss"; warnings.unshift("Giá báo thấp hơn chi phí: LỖ. Không được duyệt."); }
  else if (worst < 0) { risk = "loss_if_buffer"; warnings.unshift("Lỗ nếu dùng hết buffer: cần thu hẹp phạm vi hoặc tăng giá."); }
  else if (margin < r.floor_margin) { risk = "below_floor"; warnings.unshift(`Biên ${Math.round(margin * 100)}% dưới mức sàn ${Math.round(r.floor_margin * 100)}%.`); }
  else if (margin < r.target_margin) { risk = "below_target"; warnings.unshift(`Biên ${Math.round(margin * 100)}% dưới mục tiêu ${Math.round(r.target_margin * 100)}%.`); }
  if (quoted < list) warnings.push(`Giá báo thấp hơn giá niêm yết ${(list - quoted).toLocaleString("vi-VN")} đ.`);
  if (level !== "l4" && itemHours > pkgH) warnings.push("Phần thêm nhiều giờ hơn cả gói: cân nhắc ES riêng.");
  return { level, model, years, rates: r, package_hours: +pkgH.toFixed(2), package_parts: PKG[level] ?? null, lines, covered: [...covered],
    hours: +(pkgH + itemHours).toFixed(2), sales_hours: r.sales_hours, ops_hours: +opsHours.toFixed(2),
    cost: { build: Math.round(build), sales: Math.round(sales), ops: Math.round(ops), tax: Math.round(quoted * TAX), buffer: Math.round(bufCost), total: Math.round(cost) },
    list: { total: list, package: base.total - (base.addons ?? 0) - (base.featureRecurring ?? 0), extras: (base.addons ?? 0) + manualOnce, recurring: (base.featureRecurring ?? 0) + manualRec, consult: base.extras.consult },
    quoted, min, recommended, margin, worst, risk, warnings, can_approve: risk === "ok" || risk === "below_target", price_version: P.version, price_approved: P.approved };
}
