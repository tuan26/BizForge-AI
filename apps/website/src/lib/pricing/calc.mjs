// Price arithmetic shared by the website (imported via src/lib/pricing/index.ts) and the Node tools
// (tools/scan proposal/offer/contract, Console). Plain ESM so both can import it; all numbers come from
// src/content/pricing.json, nothing is hard-coded here.

/** @typedef {"starter"|"l1"|"l2"|"l3"|"l4"} LevelId */
/** @typedef {"vn"|"jp"|"intl"} MarketId */
/** @typedef {"A"|"B"|"C"} ModelId */

/** Round to the currency's natural step so derived amounts never show odd digits. */
export function roundMoney(v, currency) {
  if (v == null) return v;
  if (currency === "VND") return Math.round(v / 1000) * 1000;
  if (currency === "JPY") return Math.round(v / 10) * 10;
  return Math.round(v);
}

export function formatMoney(cfg, market, v) {
  if (v == null) return null;
  const m = cfg.markets[market];
  return new Intl.NumberFormat(m.locale, { style: "currency", currency: m.currency, maximumFractionDigits: 0 }).format(v);
}

export function levelPrice(cfg, market, level) {
  const p = cfg.markets[market].prices[level];
  return { ...p, design: p.first_year - p.renewal, from: !!p.from };
}

export function durationOf(cfg, years) {
  return cfg.durations.find((d) => d.years === years) ?? cfg.durations[0];
}

/** Every extra (pages/layouts/data, forms/booking, feature packages, special needs) by id. */
export function extraItems(cfg) {
  const e = cfg.extras;
  return [...e.units.map((x) => ({ ...x, kind: "unit" })), ...e.forms.map((x) => ({ ...x, kind: "form" })), ...e.features.map((x) => ({ ...x, kind: "feature" })),
    ...(e.special ?? []).map((x) => ({ ...x, kind: "special" }))];
}

/**
 * Extras for a quote (Hybrid Estimation): selection is { id: quantity }. Design level and business features are
 * independent, so a Starter site can carry Booking or E-commerce Lite. Items included in a chosen package are not
 * counted twice. VN only: other markets return null amounts (quoted separately). Items without a price (Custom,
 * special needs) go to `consult`; priced items whose effort is not yet proven go to `unverified` (priced, but flagged).
 * `thirdParty` lists fees the customer pays providers directly (never inside BizForge totals).
 * @param {any} cfg @param {MarketId} market @param {Record<string, number>} sel
 */
export function extrasTotal(cfg, market, sel = {}) {
  const all = Object.fromEntries(extraItems(cfg).map((x) => [x.id, x]));
  const ids = Object.keys(sel).filter((id) => all[id] && sel[id] > 0);
  const covered = new Set(ids.flatMap((id) => all[id].includes ?? []));
  const lines = [], consult = [], unverified = [], thirdParty = new Set(), unknown = Object.keys(sel).filter((id) => !all[id] && sel[id] > 0);
  let oneTime = 0, recurring = 0;
  for (const id of ids) {
    if (covered.has(id)) continue;
    const x = all[id], qty = Math.max(1, Math.floor(sel[id]));
    if (x.third_party) thirdParty.add(x.third_party);
    if (x.vn == null) { consult.push(id); continue; }
    if (x.verified === false) unverified.push(id);
    const amount = x.vn * qty, rec = (x.recurring_vn_year ?? 0) * qty;
    lines.push({ id, kind: x.kind, qty, unit: x.vn, amount, recurringYear: rec });
    oneTime += amount; recurring += rec;
  }
  const base = { lines, consult: [...consult, ...unknown], unverified, thirdParty: [...thirdParty], count: ids.length };
  if (market !== "vn") return { ...base, oneTime: ids.length ? null : 0, recurringYear: ids.length ? null : 0, lines: [] };
  return { ...base, oneTime, recurringYear: recurring };
}

/**
 * Why a configuration needs a consultation (brief 17/12 §1). Returns [] when the price is fully determined.
 * Codes: pages, layouts, languages (thresholds in extras.consult_rules; dynamic pages from a shared layout never count),
 * custom (no catalog price), special (CX-* needs: unscoped API, security, own 3D model, unlisted business, L4 beyond
 * standard), unverified (effort not proven / no reusable component), market (extras outside VN).
 */
export function consultReasons(cfg, market, sel = {}, ex = extrasTotal(cfg, market, sel)) {
  const R = cfg.extras.consult_rules ?? {}, q = (id) => Math.max(0, Math.floor(sel[id] ?? 0));
  const sum = (ids = []) => ids.reduce((a, id) => a + q(id), 0);
  const out = [];
  if (sum(R.page_ids) > (R.max_extra_pages ?? Infinity)) out.push({ code: "pages", n: sum(R.page_ids) });
  if (sum(R.layout_ids) > (R.max_new_layouts ?? Infinity)) out.push({ code: "layouts", n: sum(R.layout_ids) });
  if (q(R.language_id) > (R.max_extra_languages ?? Infinity)) out.push({ code: "languages", n: q(R.language_id) });
  const special = ex.consult.filter((id) => id.startsWith("CX-")), custom = ex.consult.filter((id) => !id.startsWith("CX-"));
  if (custom.length) out.push({ code: "custom", ids: custom });
  if (special.length) out.push({ code: "special", ids: special });
  if (ex.unverified.length) out.push({ code: "unverified", ids: ex.unverified });
  if (market !== "vn" && ex.count) out.push({ code: "market" });
  return out;
}

/** Upkeep for a feature added mid-term: pro rata to the end of the current contract, then it renews with it. */
export function prorateUpkeep(cfg, market, yearly, monthsLeft) {
  return roundMoney(yearly * Math.max(0, Math.min(12 * 5, monthsLeft)) / 12, cfg.markets[market].currency);
}

/**
 * Full breakdown for one contract.
 * Feature upkeep (Founder 17/12): the development fee does NOT include upkeep; upkeep is billed per year of operation
 * from year 1, takes the same multi-year discount as operation, and is part of the renewal. Third-party fees are paid
 * by the customer to the provider and are never in the total. Model C: no mandatory upkeep; BizForge maintenance
 * (incl. feature upkeep) is optional.
 * @param {any} cfg pricing.json
 * @param {{ market: MarketId, level: LevelId, model: ModelId, years?: number, extras?: Record<string, number> }} o
 */
export function quoteContract(cfg, { market, level, model, years = 1, extras = {} }) {
  const cur = cfg.markets[market].currency;
  const r = (v) => roundMoney(v, cur);
  const p = levelPrice(cfg, market, level);
  const ex = extrasTotal(cfg, market, extras);
  const reasons = consultReasons(cfg, market, extras, ex);
  const add = ex.oneTime; // one-time extras are paid like the design part (half at signing)
  const rec = ex.recurringYear ?? 0; // BizForge feature upkeep per year
  const base = { market, level, model, currency: cur, from: p.from, extras: ex, addons: add, consult: reasons.length > 0 || add == null, consultReasons: reasons, thirdParty: ex.thirdParty };

  if (model === "C") {
    const total = p.buyout + (add ?? 0);
    return { ...base, years: 0, discountRate: 0, design: p.buyout + (add ?? 0), operation: 0, operationList: 0, discount: 0, featureRecurring: 0, featureRecurringList: 0, featureRecurringAfter: rec || null, total, avgMonthly: null, payNow: r(total / 2),
      schedule: [{ when: "sign", amount: r(total / 2) }, { when: "handover", amount: total - r(total / 2) }],
      renewalAfter: null, maintenanceOptional: r(p.renewal * cfg.models.C.maintenance_addon_ratio) + rec, warrantyDays: cfg.models.C.warranty_days[level] };
  }

  const d = durationOf(cfg, years);
  const featureRecurringList = rec * d.years;
  if (model === "A") {
    const operationList = p.renewal * d.years;
    const discount = r((operationList + featureRecurringList) * d.discount);
    const operation = operationList + featureRecurringList - discount;
    const design = p.design + (add ?? 0);
    const total = design + operation;
    const half = r(design / 2);
    return { ...base, years: d.years, discountRate: d.discount, design, operation, operationList, discount, featureRecurring: featureRecurringList, featureRecurringList, total, avgMonthly: r(total / (12 * d.years)), payNow: half,
      schedule: [{ when: "sign", amount: half }, { when: "handover", amount: total - half }],
      renewalAfter: p.renewal + rec, featureRecurringAfter: rec || null, maintenanceOptional: null, warrantyDays: null };
  }

  // B: rent. Discount needs the whole term prepaid; 1 year may be paid quarterly (feature upkeep with the first quarter).
  const months = 12 * d.years;
  const operationList = p.monthly * months;
  const discount = r((operationList + featureRecurringList) * d.discount);
  const operation = operationList + featureRecurringList - discount;
  const design = add ?? 0; // standard scope: no setup fee; custom add-ons are paid up front
  const total = design + operation;
  const quarterly = d.years === 1;
  const first = quarterly ? r(p.monthly * 3) + design + featureRecurringList : total;
  const schedule = quarterly
    ? [0, 1, 2, 3].map((q) => ({ when: `q${q + 1}`, amount: r(p.monthly * 3) + (q === 0 ? design + featureRecurringList : 0) }))
    : [{ when: "sign", amount: total }];
  return { ...base, years: d.years, discountRate: d.discount, design, operation, operationList, discount, featureRecurring: featureRecurringList, featureRecurringList, total, avgMonthly: r(operation / months), payNow: first,
    schedule, renewalAfter: p.monthly, featureRecurringAfter: rec || null, maintenanceOptional: null, warrantyDays: null, minMonths: cfg.models.B.min_months };
}

/** Buy-back price for a rented site after `paid` rent (model B → C). */
export function buybackPrice(cfg, market, level, paid) {
  const p = levelPrice(cfg, market, level);
  const { buyback_credit: k, buyback_floor: f } = cfg.models.B;
  return roundMoney(Math.max(p.buyout * f, p.buyout - k * paid), cfg.markets[market].currency);
}

/** Cheapest level whose price fits a budget (first-year A), for budget filters and the Business Engine. */
export function levelsWithin(cfg, market, budget) {
  return cfg.levels.filter((l) => cfg.markets[market].prices[l].first_year <= budget);
}
