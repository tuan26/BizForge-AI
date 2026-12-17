/** Client-safe price labels for V6 (numbers from src/lib/pricing, words from the pkg dictionary). */
import { levelPrice, money, pricing, type LevelId, type MarketId, type ModelId } from "@/lib/pricing";
import { live, type Sample } from "@/content/showroom";
import { fmt, type V6Dict } from "@/i18n/v6/util";

type P = V6Dict["pkg"];
/** Short level code shown before names ("Starter", "L1"…). */
export const levelCode = (l: string) => (l === "starter" ? "Starter" : l.toUpperCase());
/** "Từ 5.990.000 ₫" / "¥79,800〜": the from-wording is a template so Japanese can put it after the number. */
export const fromLabel = (P: P, x: string) => fmt(P.filter.from, { x }).trim();

/** Headline price of a level under a model: A first year, B per month, C buy-out. L4 prices are "from". */
export function headline(P: P, market: MarketId, level: LevelId, model: ModelId) {
  const p = levelPrice(market, level);
  const v = model === "A" ? p.first_year : model === "B" ? p.monthly : p.buyout;
  const x = money(market, v)!;
  const unit = model === "A" ? P.firstYear : model === "B" ? P.perMonth.replace("/", "").trim() : P.buyout;
  return { main: p.from ? fromLabel(P, x) : x, unit, from: p.from, sub: model === "A" ? `${money(market, p.renewal)}${P.perYear}` : null };
}

/** Starting first-year price (model A), used on cards and filters. */
export const startingAt = (P: P, market: MarketId, level: LevelId) => fromLabel(P, money(market, levelPrice(market, level).first_year)!);

const order = (a: Sample, b: Sample) => (a.hero ?? 99) - (b.hero ?? 99) || b.added.localeCompare(a.added);
/** Live samples per level, best first (hero order, then newest). Counts are real, never padded. */
export const byLevel = (lv: LevelId) => live.filter((s) => s.level === lv).sort(order);

/** Contact-form context for "request similar": code, name, level and the default way to buy (brief §15). */
export const similarText = (t: Pick<V6Dict, "pkg" | "levelNames">, s: Sample, model: "A" | "B" | "C" = "A") =>
  fmt(t.pkg.interestSample, { code: s.code, name: s.name, level: t.levelNames[s.level], model: t.pkg.models[model].t });

/** One scope value in the page language (numbers from pricing.json, words from the dictionary). */
export function scopeValue(P: P, lv: LevelId, k: keyof P["scope"], locale = "vi-VN") {
  const s = pricing.scope[lv], V = P.val;
  switch (k) {
    case "pages": return typeof s.pages === "number" ? String(s.pages) : s.pages === "scope" ? V.pagesScope : V.pagesProject;
    case "layouts": return typeof s.layouts === "number" ? String(s.layouts) : V.pagesProject;
    case "languages": return fmt(V.langs, { n: s.languages });
    case "forms": return typeof s.forms === "number" ? String(s.forms) : V.pagesProject;
    case "revisions": return typeof s.revisions === "number" ? String(s.revisions) : V.revContract;
    case "edit": return fmt(V.hours, { n: s.edit_hours_year });
    case "maint": return fmt(V.hours, { n: s.maint_hours_year });
    case "delivery": return fmt(V.days, { a: s.delivery_days[0], b: s.delivery_days[1] });
    case "art": return V.art[s.art_direction] ?? s.art_direction;
    case "motion": return V.motion[s.creative_motion] ?? s.creative_motion;
    case "three": return V.three[s.three] ?? s.three;
    case "cms": return V.cms[s.cms] ?? s.cms;
    case "storage": return fmt(V.gb, { n: s.storage_gb });
    case "visits": return fmt(V.visits, { n: new Intl.NumberFormat(locale).format(s.visits_month) });
    case "support": return V.support[s.support] ?? s.support;
  }
}

