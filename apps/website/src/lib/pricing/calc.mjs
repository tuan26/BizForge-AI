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

/** Sum of selected add-ons ("from" prices). Markets without a figure return null = quoted separately. */
export function addonsTotal(cfg, market, ids = []) {
  if (!ids.length) return 0;
  if (market !== "vn") return null;
  let t = 0;
  for (const id of ids) { const a = cfg.addons.find((x) => x.id === id); if (!a || a.vn_from == null) return null; t += a.vn_from; }
  return t;
}

/**
 * Full breakdown for one contract.
 * @param {any} cfg pricing.json
 * @param {{ market: MarketId, level: LevelId, model: ModelId, years?: number, addons?: string[] }} o
 */
export function quoteContract(cfg, { market, level, model, years = 1, addons = [] }) {
  const cur = cfg.markets[market].currency;
  const r = (v) => roundMoney(v, cur);
  const p = levelPrice(cfg, market, level);
  const add = addonsTotal(cfg, market, addons);
  const base = { market, level, model, currency: cur, from: p.from, addons: add };

  if (model === "C") {
    const total = p.buyout + (add ?? 0);
    return { ...base, years: 0, discountRate: 0, design: p.buyout, operation: 0, operationList: 0, discount: 0, total, avgMonthly: null, payNow: r(total / 2),
      schedule: [{ when: "sign", amount: r(total / 2) }, { when: "handover", amount: total - r(total / 2) }],
      renewalAfter: null, maintenanceOptional: r(p.renewal * cfg.models.C.maintenance_addon_ratio), warrantyDays: cfg.models.C.warranty_days[level] };
  }

  const d = durationOf(cfg, years);
  if (model === "A") {
    const operationList = p.renewal * d.years;
    const discount = r(operationList * d.discount);
    const operation = operationList - discount;
    const design = p.design + (add ?? 0);
    const total = design + operation;
    const half = r(design / 2);
    return { ...base, years: d.years, discountRate: d.discount, design, operation, operationList, discount, total, avgMonthly: r(total / (12 * d.years)), payNow: half,
      schedule: [{ when: "sign", amount: half }, { when: "handover", amount: total - half }],
      renewalAfter: p.renewal, maintenanceOptional: null, warrantyDays: null };
  }

  // B: rent. Discount needs the whole term prepaid; 1 year may be paid quarterly.
  const months = 12 * d.years;
  const operationList = p.monthly * months;
  const discount = r(operationList * d.discount);
  const operation = operationList - discount;
  const design = add ?? 0; // standard scope: no setup fee; custom add-ons are paid up front
  const total = design + operation;
  const quarterly = d.years === 1;
  const first = quarterly ? r(p.monthly * 3) + design : total;
  const schedule = quarterly
    ? [0, 1, 2, 3].map((q) => ({ when: `q${q + 1}`, amount: r(p.monthly * 3) + (q === 0 ? design : 0) }))
    : [{ when: "sign", amount: total }];
  return { ...base, years: d.years, discountRate: d.discount, design, operation, operationList, discount, total, avgMonthly: r(operation / months), payNow: first,
    schedule, renewalAfter: p.monthly, maintenanceOptional: null, warrantyDays: null, minMonths: cfg.models.B.min_months };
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
