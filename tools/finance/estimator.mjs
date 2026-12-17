// Internal Estimator (Hybrid Estimation brief §11, Founder rules 17/12): one estimate = design package + catalog items
// (per-role hours the Founder can adjust) + rates. Returns human time and AI cost separately, cost, minimum price,
// recommended price, the list price customers see, the price actually quoted, margin band, group target, renewal margin,
// optimisation hints and warnings. Internal only (Console): the website never receives hours, rates, costs or margins.
//
// Two estimate kinds:
//   contract: a new contract (package + extras, model A/B/C, 1/2/3/5 years)
//   addon:    features added to a running contract; upkeep is prorated to the end of the current term (months_left)
// Two labour modes:
//   blended (default): every human hour costs hour_cost (180.000 đ)
//   roles: each task role (ba/design/dev/qa/deploy) is done by a staff role with its own internal rate
import { readFileSync } from "node:fs";
import { quoteContract, extrasTotal, consultReasons, prorateUpkeep } from "../../apps/website/src/lib/pricing/calc.mjs";
import { ES, items as CATALOG, PKG, pkgHours, TARGET } from "./estimate.mjs";

const root = new URL("../../", import.meta.url);
const A = JSON.parse(readFileSync(new URL("config/cost-assumptions.json", root)));
export const pricingCfg = () => JSON.parse(readFileSync(new URL("apps/website/src/content/pricing.json", root)));
const ROLES = ["ba", "design", "dev", "qa", "deploy"];
const byId = Object.fromEntries(CATALOG.map((x) => [x.id, x]));
const sum = (o) => ROLES.reduce((s, r) => s + (+o?.[r] || 0), 0);
const R0 = ES.rules;
export const STAFF = Object.keys(R0.role_rates);
const pct = (v) => Math.round(v * 100) + "%";
const vnd = (n) => Math.round(n).toLocaleString("vi-VN") + " đ";

/** Which staff role does a task role for an item (item prefix overrides, then the default map). */
export function staffOf(id, role) {
  const o = Object.entries(R0.role_map_items ?? {}).find(([p]) => id && (id === p || (p.endsWith("-") && id.startsWith(p))));
  return o?.[1]?.[role] ?? R0.role_map[role] ?? "developer";
}
/** Package hours split by task role: catalog parts keep their role mix, labelled parts are classified by wording. */
export function pkgRoleHours(level, total) {
  const out = Object.fromEntries(ROLES.map((r) => [r, 0])), staff = {};
  const add = (id, role, h) => { out[role] += h; const s = staffOf(id, role); staff[s] = (staff[s] ?? 0) + h; };
  const parts = PKG[level];
  if (!parts) { // L4: no standard composition; a typical split
    const split = { ba: 0.15, design: 0.25, dev: 0.4, qa: 0.15, deploy: 0.05 };
    for (const r of ROLES) add(null, r, total * split[r]);
    return { roles: out, staff };
  }
  const std = pkgHours(level), k = std ? total / std : 1; // a manual package-hours override scales every part
  for (const [label, a, id] of parts) {
    if (id) { const c = byId[id], s = sum(c.effort_reuse) || 1; for (const r of ROLES) add(id, r, a * c.human * ((c.effort_reuse[r] ?? 0) / s) * k); continue; }
    const role = /QA/.test(label) ? "qa" : /Triển khai/.test(label) ? "deploy" : /Art direction|Cá nhân hoá|layout/i.test(label) ? "design" : "dev";
    add(null, role, a * k);
  }
  return { roles: out, staff };
}
const pkgAi = (level) => (PKG[level] ?? []).reduce((s, [, a, id]) => s + (id ? a * (byId[id].ai_hours ?? 0) : 0), 0);

/** Defaults the Founder can change per estimate. */
export function defaults() {
  return { hour_cost: R0.hour_cost, ai_cost_per_hour: R0.ai_cost_per_hour, buffer: R0.buffer, target_margin: R0.target_margin, floor_margin: R0.floor_margin,
    band_target: R0.margin_bands.target, band_review: R0.margin_bands.review, rate_mode: R0.rate_mode, role_rates: R0.role_rates, role_labels: R0.role_labels,
    group_targets: R0.group_targets, tax_pct: A.tax_pct, sales_hours: A.recommended.sales_hours_per_won_deal, addon_sales_hours: R0.addon_sales_hours,
    edit_usage: A.recommended.edit_hours_usage, maint_hours_year: A.recommended.maint_hours_year, infra_year: A.infra_per_site_year, l4_hours: A.recommended.build_hours.l4 };
}

/** Catalog for the Console picker: everything except computed internals the UI does not need. */
export const catalog = () => CATALOG.map((x) => ({ id: x.id, category: x.category, name: x.name, description: x.description, complexity: x.complexity, unit: x.unit,
  standard_scope: x.standard_scope, included: x.included, excluded: x.excluded, effort: x.effort_reuse, hours: +x.human.toFixed(2), ai_hours: x.ai_hours,
  reuse: x.reuse?.status, price: x.complexity === "Custom" ? null : x.rec, from: x.founder_price, recurring_cost_year: x.recurring_cost_year ?? 0,
  recurring_price_year: x.recurring_price_year ?? 0, customer_facing: x.customer_facing, approval: x.approval, actual_effort: x.actual_effort ?? [],
  staff: Object.fromEntries(ROLES.map((r) => [r, staffOf(x.id, r)])) }));

/** Margin band (Founder 17/12). loss = price below total cost: never confirmable. */
export function band(margin, r = defaults()) {
  if (margin == null) return "loss";
  if (margin < 0) return "loss";
  if (margin >= r.band_target) return "target";
  if (margin >= r.band_review) return "review";
  return "risk";
}

/**
 * @param {{ kind?: "contract"|"addon", months_left?: number, level: string, model?: "A"|"B"|"C", years?: number,
 *   items?: {id:string, qty?:number, complexity?:string, hours?:Record<string,number>, ai_hours?:number, price?:number, recurring_price_year?:number, recurring_cost_year?:number, note?:string}[],
 *   rates?: Partial<ReturnType<typeof defaults>>, package_hours?: number, quote_price?: number|null }} d
 */
export function estimate(d) {
  const P = pricingCfg(), D = defaults(), r = { ...D, ...(d.rates ?? {}), role_rates: { ...D.role_rates, ...(d.rates?.role_rates ?? {}) } };
  const addon = d.kind === "addon", months = addon ? Math.max(1, Math.min(60, +d.months_left || 12)) : 0;
  const level = d.level, model = addon ? "A" : d.model ?? "A", years = addon ? 0 : model === "C" ? 0 : (d.years ?? 1), TAX = +r.tax_pct / 100;
  const roles = r.rate_mode === "roles";
  const rateOf = (staff) => (roles ? +(r.role_rates[staff] ?? r.hour_cost) : +r.hour_cost);
  const buf = (c) => (r.buffer?.[c] ?? null);
  const pkgH = addon ? 0 : d.package_hours != null && d.package_hours !== "" ? +d.package_hours : level === "l4" ? +r.l4_hours : pkgHours(level);
  const warnings = [];
  const staffHours = {}; // human hours per staff role (build only)
  const addStaff = (s, h) => (staffHours[s] = (staffHours[s] ?? 0) + h);

  const lines = (d.items ?? []).map((it) => {
    const c = byId[it.id], qty = Math.max(1, +it.qty || 1), complexity = it.complexity || c?.complexity || "Custom";
    const rh = it.hours && sum(it.hours) > 0 ? it.hours : c?.effort_reuse ?? {};
    const hours = sum(rh) * qty, ai = (it.ai_hours ?? c?.ai_hours ?? 0) * qty;
    const labour = ROLES.reduce((s, role) => s + (+rh[role] || 0) * qty * rateOf(staffOf(it.id, role)), 0);
    const custom = complexity === "Custom";
    const unitPrice = it.price != null && it.price !== "" ? +it.price : custom ? null : c?.rec ?? null;
    if (custom && unitPrice == null) warnings.push(`${it.id}: hạng mục Custom, cần nhập giờ và giá (ES riêng).`);
    if (custom && !sum(rh)) warnings.push(`${it.id}: chưa có giờ ước tính.`);
    const recPrice = (it.recurring_price_year ?? c?.recurring_price_year ?? 0) * qty, recCost = (it.recurring_cost_year ?? c?.recurring_cost_year ?? 0) * qty;
    const aiCost = ai * r.ai_cost_per_hour, direct = labour + aiCost;
    return { id: it.id, name: c?.name ?? it.id, qty, complexity, roles: rh, staff: Object.fromEntries(ROLES.map((x) => [x, staffOf(it.id, x)])), hours, ai, labour, ai_cost: aiCost, direct,
      buffer: buf(complexity), price: unitPrice == null ? null : unitPrice * qty, unit_price: unitPrice, recurring_price_year: recPrice, recurring_cost_year: recCost,
      note: it.note ?? "", custom, reuse: c?.reuse?.status ?? "unknown" };
  });

  // List price from the central config (the same source as the website calculator, proposal and contract).
  const sel = Object.fromEntries(lines.filter((l) => byId[l.id]?.customer_facing && l.price != null && byId[l.id]?.rec === l.unit_price).map((l) => [l.id, l.qty]));
  let base, inList, covered;
  if (addon) {
    const ex = extrasTotal(P, "vn", sel);
    base = { extras: ex, addons: ex.oneTime, featureRecurring: prorateUpkeep(P, "vn", ex.recurringYear, months), consultReasons: consultReasons(P, "vn", sel, ex) };
    base.total = base.addons + base.featureRecurring;
  } else base = quoteContract(P, { market: "vn", level, model, years: years || 1, extras: sel });
  inList = new Set(base.extras.lines.map((x) => x.id)); covered = new Set(Object.keys(sel).filter((id) => !inList.has(id)));
  const manual = lines.filter((l) => !inList.has(l.id) && !covered.has(l.id));
  const recYears = addon ? months / 12 : years || 0;
  const manualOnce = manual.reduce((s, l) => s + (l.price ?? 0), 0), manualRec = Math.round(manual.reduce((s, l) => s + l.recurring_price_year, 0) * recYears);
  const list = base.total + manualOnce + manualRec;
  const quoted = d.quote_price != null && d.quote_price !== "" ? +d.quote_price : list;
  const live = lines.filter((l) => !covered.has(l.id));

  // Human time and AI, separately. Package hours by staff role; items by their own role map.
  const pkgSplit = addon ? { roles: {}, staff: {} } : pkgRoleHours(level, pkgH);
  for (const [s, h] of Object.entries(pkgSplit.staff)) addStaff(s, h);
  for (const l of live) for (const role of ROLES) addStaff(l.staff[role], (+l.roles[role] || 0) * l.qty);
  const pkgLabour = Object.entries(pkgSplit.staff).reduce((s, [st, h]) => s + h * rateOf(st), 0);
  const itemHours = live.reduce((s, l) => s + l.hours, 0);
  const aiHours = (addon ? 0 : pkgAi(level)) + live.reduce((s, l) => s + l.ai, 0);
  const aiCost = aiHours * r.ai_cost_per_hour;
  const humanBuild = pkgLabour + live.reduce((s, l) => s + l.labour, 0);
  const build = humanBuild + aiCost;

  // Sales and operation over the contract (ops = edit + maintenance hours, infra, item third-party costs BizForge pays).
  const salesHours = addon ? +r.addon_sales_hours : +r.sales_hours;
  const sales = salesHours * rateOf(R0.sales_role);
  const opsYears = addon ? months / 12 : model === "C" ? 0 : years;
  const opsHoursYear = addon ? 0 : (P.scope[level].edit_hours_year ?? 0) * r.edit_usage + (r.maint_hours_year?.[level] ?? 0);
  const itemRecCost = live.reduce((s, l) => s + l.recurring_cost_year, 0);
  const opsYear = opsHoursYear * rateOf(R0.ops_role) + (addon ? 0 : r.infra_year?.[level] ?? 0) + itemRecCost;
  const ops = opsYear * opsYears;
  const direct = build + sales + ops;
  // Buffer: package hours use the Standard buffer; items their own (Custom items: Advanced buffer as a floor).
  const bufCost = pkgLabour * (buf("Standard") ?? 0.2) + live.reduce((s, l) => s + l.direct * (l.buffer ?? buf("Advanced") ?? 0.35), 0);
  const min = Math.ceil((direct + bufCost) / (1 - TAX) / 1000) * 1000;
  const recommended = Math.ceil(Math.max(direct / (1 - TAX - r.target_margin), (direct + bufCost) / (1 - TAX)) / 10000) * 10000;
  const cost = direct + quoted * TAX;
  const margin = quoted ? (quoted - cost) / quoted : null, worst = quoted ? (quoted - cost - bufCost) / quoted : null;

  // Group target (Starter 30–35%, L1–L3 40–45%, L4 35–45%, add-ons 40–50%) and the renewal margin (60–70%).
  const group = addon ? "addon" : level, gt = r.group_targets?.[group] ?? [r.band_target, r.band_target + 0.05];
  const groupPrice = Math.ceil(direct / (1 - TAX - gt[0]) / 10000) * 10000;
  let renewal = null;
  if (!addon && P.markets.vn.prices[level]?.renewal) {
    const p = P.markets.vn.prices[level], recPrice = (base.extras.recurringYear ?? 0) + manual.reduce((s, l) => s + l.recurring_price_year, 0);
    const price = model === "C" ? Math.round(p.renewal * P.models.C.maintenance_addon_ratio / 1000) * 1000 + recPrice : model === "B" ? p.monthly * 12 + recPrice : p.renewal + recPrice;
    const yearCost = (model === "C" ? opsHoursYear * rateOf(R0.ops_role) + (r.infra_year?.[level] ?? 0) + itemRecCost : opsYear) + price * TAX;
    renewal = { price, cost: Math.round(yearCost), margin: price ? (price - yearCost) / price : null, target: r.group_targets.renewal, optional: model === "C" };
  }

  // Band and approval: ≥ band_target target; ≥ band_review review; below: risk (reason needed); below total cost: loss (never confirmed).
  let risk = quoted < cost ? "loss" : band(margin, r);
  if (risk === "loss") warnings.unshift("Giá báo thấp hơn tổng chi phí: LỖ. Không được duyệt.");
  else if (risk === "risk") warnings.unshift(`Biên ${pct(margin)} dưới ${pct(r.band_review)}: rủi ro. Tối ưu (tái sử dụng, phạm vi) hoặc điều chỉnh ES; chốt cần ghi lý do.`);
  else if (risk === "review") warnings.unshift(`Biên ${pct(margin)} trong khoảng ${pct(r.band_review)}–${pct(r.band_target)}: Founder xem xét trước khi chốt${margin >= (r.group_targets?.[addon ? "addon" : level]?.[0] ?? 1) ? " (vẫn đạt mục tiêu nhóm)" : ""}.`);
  if (risk !== "loss" && worst < 0) { warnings.push("Lỗ nếu dùng hết buffer: cần thu hẹp phạm vi hoặc ghi rõ rủi ro."); if (risk !== "risk") risk = "risk"; }
  if (margin != null && margin < gt[0] && risk !== "loss") warnings.push(`Dưới mục tiêu nhóm ${group === "addon" ? "chức năng bổ sung" : level} (${pct(gt[0])}–${pct(gt[1])}).`);
  if (renewal?.margin != null && renewal.margin < renewal.target[0]) warnings.push(`Biên gia hạn ${pct(renewal.margin)} dưới mục tiêu ${pct(renewal.target[0])}–${pct(renewal.target[1])}.`);
  if (quoted < list) warnings.push(`Giá báo thấp hơn giá niêm yết ${(list - quoted).toLocaleString("vi-VN")} đ.`);
  if (!addon && level !== "l4" && itemHours > pkgH) warnings.push("Phần thêm nhiều giờ hơn cả gói: cân nhắc ES riêng.");

  // Optimisation before price (Founder: never raise prices automatically; check reuse, effort, scope first).
  const hints = [];
  if (risk !== "target" || (margin != null && margin < gt[0])) {
    if (!addon && TARGET[level] && pkgH > TARGET[level]) hints.push(`Giờ gói ${+pkgH.toFixed(1)} > mục tiêu ${TARGET[level]}: dùng Prototype Generator, component kit và checklist cố định.`);
    for (const l of live.filter((x) => ["new", "unknown"].includes(x.reuse) && x.hours > 0)) hints.push(`${l.id}: chưa có component tái sử dụng đã kiểm thử. Dựng thành component để lần sau giảm giờ; lần này giữ giá hoặc ES riêng.`);
    const big = [...live].sort((a, b) => b.hours - a.hours)[0];
    if (big && big.hours >= 4) hints.push(`Hạng mục lớn nhất: ${big.id} (${+big.hours.toFixed(1)} giờ). Xem lại phạm vi chuẩn, tách giai đoạn hoặc dùng phương án nhẹ hơn.`);
    const senior = (staffHours.founder ?? 0) + (staffHours.senior ?? 0) + (staffHours.motion3d ?? 0), human = Object.values(staffHours).reduce((a, b) => a + b, 0);
    if (roles && human && senior / human > 0.3) hints.push(`${pct(senior / human)} giờ do Founder/Senior/Motion làm: chuyển phần lặp lại cho Developer/Junior/Content.`);
    if (!addon) hints.push("Gom góp ý theo vòng, giữ đúng số vòng chỉnh sửa của gói; nội dung khách gửi đủ trước khi dựng.");
    hints.push(`Chỉ điều chỉnh giá sau khi đã xét tái sử dụng, công sức và phạm vi. Giá đạt mục tiêu nhóm: ${vnd(groupPrice)}.`);
  }

  const humanHours = +(pkgH + itemHours).toFixed(2);
  return { kind: addon ? "addon" : "contract", months_left: addon ? months : null, level, model, years, rates: r, package_hours: +pkgH.toFixed(2), package_parts: addon ? null : PKG[level] ?? null, lines, covered: [...covered],
    hours: humanHours, human: { hours: humanHours, cost: Math.round(humanBuild), by_staff: Object.fromEntries(Object.entries(staffHours).filter(([, h]) => h > 0).map(([s, h]) => [s, +h.toFixed(2)])), mode: roles ? "roles" : "blended" },
    ai: { hours: +aiHours.toFixed(2), cost: Math.round(aiCost) },
    sales_hours: salesHours, ops_hours: +(opsHoursYear * opsYears).toFixed(2),
    cost: { package: Math.round(pkgLabour), build: Math.round(build), human: Math.round(humanBuild), ai: Math.round(aiCost), sales: Math.round(sales), ops: Math.round(ops), tax: Math.round(quoted * TAX), buffer: Math.round(bufCost), total: Math.round(cost) },
    list: { total: list, package: addon ? 0 : base.total - (base.addons ?? 0) - (base.featureRecurring ?? 0), extras: (base.addons ?? 0) + manualOnce, recurring: (base.featureRecurring ?? 0) + manualRec,
      consult: base.extras.consult, consult_reasons: base.consultReasons ?? [], third_party: base.extras.thirdParty ?? [] },
    quoted, min, recommended, group_price: groupPrice, margin, worst, band: risk, risk, group, group_target: gt, renewal, warnings, hints,
    can_approve: risk === "target" || risk === "review", needs_reason: risk === "risk", price_version: P.version, price_approved: P.approved };
}
