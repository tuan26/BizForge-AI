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

/** Every priced extra (pages/layouts/data, forms/booking, feature packages) by id. */
export function extraItems(cfg) {
  const e = cfg.extras;
  return [...e.units.map((x) => ({ ...x, kind: "unit" })), ...e.forms.map((x) => ({ ...x, kind: "form" })), ...e.features.map((x) => ({ ...x, kind: "feature" }))];
}

/**
 * Extras for a quote (Hybrid Estimation): selection is { id: quantity }. Design level and business features are
 * independent, so a Starter site can carry Booking or E-commerce Lite. Items included in a chosen package are not
 * counted twice. VN only: other markets return null amounts (quoted separately). Custom items (vn = null) go to
 * `consult` and never get an exact price.
 * @param {any} cfg @param {MarketId} market @param {Record<string, number>} sel
 */
export function extrasTotal(cfg, market, sel = {}) {
  const all = Object.fromEntries(extraItems(cfg).map((x) => [x.id, x]));
  const ids = Object.keys(sel).filter((id) => all[id] && sel[id] > 0);
  const covered = new Set(ids.flatMap((id) => all[id].includes ?? []));
  const lines = [], consult = [], unknown = Object.keys(sel).filter((id) => !all[id]);
  let oneTime = 0, recurring = 0;
  for (const id of ids) {
    if (covered.has(id)) continue;
    const x = all[id], qty = Math.max(1, Math.floor(sel[id]));
    if (x.vn == null) { consult.push(id); continue; }
    const amount = x.vn * qty, rec = (x.recurring_vn_year ?? 0) * qty;
    lines.push({ id, kind: x.kind, qty, unit: x.vn, amount, recurringYear: rec });
    oneTime += amount; recurring += rec;
  }
  if (market !== "vn") return { oneTime: ids.length ? null : 0, recurringYear: ids.length ? null : 0, lines: [], consult: [...consult, ...unknown], count: ids.length };
  return { oneTime, recurringYear: recurring, lines, consult: [...consult, ...unknown], count: ids.length };
}

/**
 * Full breakdown for one contract.
 * @param {any} cfg pricing.json
 * @param {{ market: MarketId, level: LevelId, model: ModelId, years?: number, extras?: Record<string, number> }} o
 */
export function quoteContract(cfg, { market, level, model, years = 1, extras = {} }) {
  const cur = cfg.markets[market].currency;
  const r = (v) => roundMoney(v, cur);
  const p = levelPrice(cfg, market, level);
  const ex = extrasTotal(cfg, market, extras);
  const add = ex.oneTime; // one-time extras are paid like the design part (half at signing)
  const rec = ex.recurringYear ?? 0; // yearly third-party/operation cost of features, billed with the term
  const base = { market, level, model, currency: cur, from: p.from, extras: ex, addons: add, consult: ex.consult.length > 0 || add == null };

  if (model === "C") {
    const total = p.buyout + (add ?? 0);
    return { ...base, years: 0, discountRate: 0, design: p.buyout + (add ?? 0), operation: 0, operationList: 0, discount: 0, featureRecurring: 0, featureRecurringAfter: rec || null, total, avgMonthly: null, payNow: r(total / 2),
      schedule: [{ when: "sign", amount: r(total / 2) }, { when: "handover", amount: total - r(total / 2) }],
      renewalAfter: null, maintenanceOptional: r(p.renewal * cfg.models.C.maintenance_addon_ratio), warrantyDays: cfg.models.C.warranty_days[level] };
  }

  const d = durationOf(cfg, years);
  if (model === "A") {
    const operationList = p.renewal * d.years;
    const discount = r(operationList * d.discount);
    const featureRecurring = rec * d.years; // not discounted: mostly pass-through service costs
    const operation = operationList - discount + featureRecurring;
    const design = p.design + (add ?? 0);
    const total = design + operation;
    const half = r(design / 2);
    return { ...base, years: d.years, discountRate: d.discount, design, operation, operationList, discount, featureRecurring, total, avgMonthly: r(total / (12 * d.years)), payNow: half,
      schedule: [{ when: "sign", amount: half }, { when: "handover", amount: total - half }],
      renewalAfter: p.renewal + rec, featureRecurringAfter: rec || null, maintenanceOptional: null, warrantyDays: null }; // Founder 17/12: feature upkeep is part of the renewal
  }

  // B: rent. Discount needs the whole term prepaid; 1 year may be paid quarterly.
  const months = 12 * d.years;
  const operationList = p.monthly * months;
  const discount = r(operationList * d.discount);
  const featureRecurring = rec * d.years;
  const operation = operationList - discount + featureRecurring;
  const design = add ?? 0; // standard scope: no setup fee; custom add-ons are paid up front
  const total = design + operation;
  const quarterly = d.years === 1;
  const first = quarterly ? r(p.monthly * 3) + design + featureRecurring : total;
  const schedule = quarterly
    ? [0, 1, 2, 3].map((q) => ({ when: `q${q + 1}`, amount: r(p.monthly * 3) + (q === 0 ? design + featureRecurring : 0) }))
    : [{ when: "sign", amount: total }];
  return { ...base, years: d.years, discountRate: d.discount, design, operation, operationList, discount, featureRecurring, total, avgMonthly: r(operation / months), payNow: first,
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
