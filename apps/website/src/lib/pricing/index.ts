/**
 * Typed access to the central price config (src/content/pricing.json). Components never hard-code prices:
 * they call these helpers. The same calc.mjs is used by the Node tools (proposal, offer, contract, Console).
 */
import data from "@/content/pricing.json";
import * as calc from "./calc.mjs";

export type LevelId = "starter" | "l1" | "l2" | "l3" | "l4";
export type MarketId = "vn" | "jp" | "intl";
export type ModelId = "A" | "B" | "C";
export type Scope = {
  pages: number | string; layouts: number | string; languages: number; forms: number | string; revisions: number | string; edit_hours_year: number; maint_hours_year: number; delivery_days: [number, number];
  art_direction: string; creative_motion: string; three: string; cms: string; storage_gb: number; visits_month: number; support: string;
};
export type ExtraItem = { id: string; vn: number | null; from?: number; recurring_vn_year?: number; includes?: string[]; verified?: boolean; third_party?: string };
export type ConsultReason = { code: "pages" | "layouts" | "languages" | "custom" | "special" | "unverified" | "market"; n?: number; ids?: string[] };
export type Extras = { oneTime: number | null; recurringYear: number | null; consult: string[]; unverified: string[]; thirdParty: string[]; count: number;
  lines: { id: string; kind: "unit" | "form" | "feature"; qty: number; unit: number; amount: number; recurringYear: number }[] };
export type Quote = {
  market: MarketId; level: LevelId; model: ModelId; currency: string; from: boolean; addons: number | null; consult: boolean; consultReasons: ConsultReason[]; thirdParty: string[]; featureRecurringList?: number;
  extras: Extras; featureRecurring?: number; featureRecurringAfter?: number | null;
  years: number; discountRate: number; design: number; operation: number; operationList: number; discount: number; total: number;
  avgMonthly: number | null; payNow: number; schedule: { when: string; amount: number }[];
  renewalAfter: number | null; maintenanceOptional: number | null; warrantyDays: number | null; minMonths?: number;
};

export const pricing = data as unknown as {
  approved: boolean; version: string; levels: LevelId[];
  markets: Record<MarketId, { currency: string; locale: string; vat_note: string; payment_fee_pct: number; derived?: string[]; extra_hour: number;
    prices: Record<LevelId, { first_year: number; renewal: number; monthly: number; buyout: number; from?: boolean }> }>;
  durations: { years: number; discount: number }[];
  models: { B: { min_months: number }; C: { warranty_days: Record<LevelId, number> } };
  scope: Record<LevelId, Scope>;
  extras: { units: ExtraItem[]; forms: ExtraItem[]; features: ExtraItem[]; special: ExtraItem[];
    consult_rules: { max_extra_pages: number; max_new_layouts: number; max_extra_languages: number; page_ids: string[]; layout_ids: string[]; language_id: string } };
  not_included: string[];
};
export const LEVELS = pricing.levels;
export const MARKETS: MarketId[] = ["vn", "jp", "intl"];
/** Default market per site language; the visitor can switch (language ≠ currency). */
export const defaultMarket = (lang: string): MarketId => (lang === "ja" ? "jp" : lang === "en" ? "intl" : "vn");

export const money = (market: MarketId, v: number | null | undefined) => calc.formatMoney(pricing, market, v) as string | null;
export const levelPrice = (market: MarketId, level: LevelId) =>
  calc.levelPrice(pricing, market, level) as { first_year: number; renewal: number; monthly: number; buyout: number; design: number; from: boolean };
export const quoteContract = (o: { market: MarketId; level: LevelId; model: ModelId; years?: number; extras?: Record<string, number> }) => calc.quoteContract(pricing, o) as Quote;
export const extrasTotal = (market: MarketId, sel: Record<string, number>) => calc.extrasTotal(pricing, market, sel) as Extras;
/** Ids an extra already contains (Booking Pro → slot booking), so the UI can show "included in". */
export const includedBy = (sel: Record<string, number>) => {
  const all = [...pricing.extras.units, ...pricing.extras.forms, ...pricing.extras.features, ...pricing.extras.special];
  const m: Record<string, string> = {};
  for (const id of Object.keys(sel)) if (sel[id] > 0) for (const c of all.find((x) => x.id === id)?.includes ?? []) m[c] = id;
  return m;
};
export const buybackPrice = (market: MarketId, level: LevelId, paid: number) => calc.buybackPrice(pricing, market, level, paid) as number;
export const levelsWithin = (market: MarketId, budget: number) => calc.levelsWithin(pricing, market, budget) as LevelId[];
/** Budget bands for the showroom filter, from the configured first-year prices (so they follow price changes). */
export const budgetBands = (market: MarketId) => LEVELS.map((l) => ({ level: l, max: pricing.markets[market].prices[l].first_year }));
