"use client";
import { useState } from "react";
import { LEVELS, MARKETS, defaultMarket, includedBy, pricing, quoteContract, money, type LevelId, type MarketId, type ModelId } from "@/lib/pricing";
import { registerInterest } from "@/components/v4/interest";
import { fmt, type V6Dict } from "@/i18n/v6/util";
import { useMarket } from "./market";
import { byLevel, headline, scopeValue } from "./price";

export type PricingT = Pick<V6Dict, "pkg" | "levelNames">;
const MODELS: ModelId[] = ["A", "B", "C"];
const pill = (on: boolean) => `min-h-11 rounded-full px-4 text-[14.5px] transition-colors ${on ? "bg-[var(--ink)] text-white" : "ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]"}`;

/** Market picker: language sets the default, the visitor can switch (no FX conversion). */
export function MarketPick({ P, market, set }: { P: PricingT["pkg"]; market: MarketId; set: (m: MarketId) => void }) {
  return (
    <label className="flex items-center gap-2 text-[14px]">
      <span className="text-[var(--muted)]">{P.market.label}</span>
      <select value={market} onChange={(e) => set(e.target.value as MarketId)} className="h-11 rounded-full bg-white px-3 text-[14.5px] ring-1 ring-[var(--line-2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)]">
        {MARKETS.map((m) => <option key={m} value={m}>{P.market.names[m]}</option>)}
      </select>
    </label>
  );
}

/** Customer-facing name of any extra (catalog item or special need). */
export const nameOf = (P: PricingT["pkg"], id: string) => P.x[id]?.[0] ?? P.calc.special[id]?.[0] ?? id;
/** One consultation reason in the page language. */
export function reasonText(P: PricingT["pkg"], r: { code: string; n?: number; ids?: string[] }) {
  const R = pricing.extras.consult_rules, max = { pages: R.max_extra_pages, layouts: R.max_new_layouts, languages: R.max_extra_languages }[r.code];
  return fmt(P.calc.reasons[r.code] ?? r.code, { max: max ?? "", n: r.n ?? "", x: (r.ids ?? []).map((id) => nameOf(P, id)).join(", ") });
}

/** Contract breakdown for one level/model/term (design, operation, discount, total, monthly average, schedule, after the term). */
export function Breakdown({ P, market, level, model, years, extras = {} }: { P: PricingT["pkg"]; market: MarketId; level: LevelId; model: ModelId; years: number; extras?: Record<string, number> }) {
  const q = quoteContract({ market, level, model, years, extras });
  const C = P.calc, ex = q.extras, picked = ex.count > 0;
  const $ = (v: number | null) => money(market, v) ?? "";
  const R = P.row;
  const rows: [string, string, string?][] = [];
  if (model === "C") rows.push([R.buyout, $(q.design - (q.addons ?? 0))]);
  else if (model === "A") rows.push([R.design, $(q.design - (q.addons ?? 0))], [fmt(R.operation, { n: q.years }), $(q.operationList)]);
  else rows.push([fmt(R.rent, { n: q.years * 12 }), $(q.operationList)]);
  if (picked) rows.push([C.oneTime, q.addons == null ? R.addonsQuote : $(q.addons)]);
  if (q.featureRecurring) rows.push([fmt(C.recurring, { n: q.years }), $(q.featureRecurring)]);
  if (q.discount) rows.push([`${R.discount} (${fmt(P.save, { n: Math.round(q.discountRate * 100) })})`, `−${$(q.discount)}`, "save"]);
  return (
    <div>
      <dl className="divide-y divide-[var(--line)] text-[15px]">
        {rows.map(([k, v, tone]) => <div key={k} className="flex justify-between gap-4 py-2.5"><dt className="text-[var(--ink-2)]">{k}</dt><dd className={`tabular-nums ${tone === "save" ? "text-[#1C6B3A]" : ""}`}>{v}</dd></div>)}
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="font-medium">{q.consult ? C.knownTotal : R.total}</dt>
          <dd className="font-[family-name:var(--f-d)] text-[1.6rem] font-[500] leading-none tabular-nums">{q.from ? `${fmt(P.filter.from, { x: $(q.total) })}` : $(q.total)}{q.consult ? " +" : ""}</dd>
        </div>
        {q.avgMonthly != null && <div className="flex justify-between gap-4 py-2.5"><dt className="text-[var(--ink-2)]">{R.avg}</dt><dd className="tabular-nums">{$(q.avgMonthly)}</dd></div>}
      </dl>
      {q.consult && (
        <div role="note" className="mt-2 rounded-[4px] bg-[var(--or-wash)] p-3 text-[13.5px] text-[#8F2C05]" data-consult>
          <p className="font-medium">{C.consult}</p>
          <ul className="mt-1 list-disc pl-5">{(q.consultReasons.length ? q.consultReasons : [{ code: "market" }]).map((r) => <li key={r.code}>{reasonText(P, r)}</li>)}</ul>
          <p className="mt-1 text-[12.5px]">{C.consultLede}</p>
        </div>
      )}
      {q.thirdParty.length > 0 && <div className="mt-3 text-[13px] text-[var(--ink-2)]"><p className="font-medium">{C.thirdPartyTitle}</p><ul className="list-disc pl-5">{q.thirdParty.map((k) => <li key={k}>{C.thirdParty[k] ?? k}</li>)}</ul></div>}
      <p className="mt-4 text-[13.5px] font-medium text-[var(--ink-2)]">{R.schedule}</p>
      <ol className="mt-1 text-[14px] text-[var(--ink-2)]">
        {q.schedule.map((x) => <li key={x.when} className="flex justify-between gap-4 py-1"><span>{P.when[x.when] ?? x.when}</span><span className="tabular-nums">{$(x.amount)}</span></li>)}
      </ol>
      <ul className="mt-3 space-y-1 text-[13.5px] text-[var(--muted)]">
        {q.renewalAfter != null && <li>{R.renewal}: {fmt(model === "A" ? R.renewalA : R.renewalB, { x: $(q.renewalAfter) })}{q.featureRecurringAfter ? `, ${fmt(model === "A" ? C.renewalIncl : C.renewalPlus, { x: $(q.featureRecurringAfter) })}` : ""}</li>}
        {model === "C" && q.featureRecurringAfter ? <li>{fmt(C.recurringC, { x: $(q.featureRecurringAfter) })}</li> : null}
        {q.minMonths && <li>{fmt(R.minTerm, { n: q.minMonths })}</li>}
        {q.warrantyDays && <li>{fmt(R.warranty, { n: q.warrantyDays })}</li>}
        {q.maintenanceOptional != null && <li>{fmt(R.maint, { x: $(q.maintenanceOptional) })}</li>}
        <li>{P.vat[market]}</li>
      </ul>
    </div>
  );
}

/** Text the contact form receives when a visitor asks for a quote (level, model, term), so the Founder sees the context. */
export function interestText(P: PricingT["pkg"], levelName: string, model: ModelId, years: number) {
  return fmt(P.interest, { level: levelName, model: P.models[model].t, term: model === "C" ? "" : ` · ${fmt(P.years, { n: years })}` });
}

/** Extras in the contact-form text: "· + Booking Pro, 2× Trang nội dung". */
export function extrasText(P: PricingT["pkg"], extras: Record<string, number>) {
  const ids = Object.keys(extras).filter((id) => extras[id] > 0);
  return ids.length ? ` · + ${ids.map((id) => `${extras[id] > 1 ? `${extras[id]}× ` : ""}${nameOf(P, id)}`).join(", ")}` : "";
}

/**
 * Pricing V6 (brief §17): how you buy → package → see samples → term → included → extras → estimate → request a quote.
 * Every number comes from src/content/pricing.json (draft, not approved). Cards, not a spreadsheet; the full comparison is one click away.
 */
export function PricingV6({ l, t }: { l: string; t: PricingT }) {
  const P = t.pkg;
  const [market, setMarket] = useMarket(l);
  const [model, setModel] = useState<ModelId>("A");
  const [level, setLevel] = useState<LevelId>("l1");
  const [years, setYears] = useState(1);
  const [extras, setExtras] = useState<Record<string, number>>({});
  const toggle = (id: string) => setExtras((x) => { const n = { ...x }; if (n[id]) delete n[id]; else n[id] = 1; return n; });
  const inc = includedBy(extras);
  const calcHref = `/${l}/v6/tinh-gia?level=${level}&model=${model}${model !== "C" ? `&years=${years}` : ""}${Object.keys(extras).length ? `&x=${Object.keys(extras).join(",")}` : ""}${market !== defaultMarket(l) ? `&market=${market}` : ""}`;
  const M = P.models[model];
  const derived = !!pricing.markets[market].derived;
  const choose = (lv: LevelId) => { setLevel(lv); requestAnimationFrame(() => document.getElementById("tinh-gia")?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })); };
  return (
    <div className="min-w-0">
      {/* 1 · How you buy */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:border-b lg:border-[var(--line-2)]">
        <div className="-mx-5 flex gap-x-7 overflow-x-auto border-b border-[var(--line-2)] px-5 md:mx-0 md:px-0 lg:border-0" role="radiogroup" aria-label={P.steps.model}>
          {MODELS.map((m) => (
            <button key={m} type="button" role="radio" aria-checked={model === m} onClick={() => setModel(m)}
              className={`min-h-12 shrink-0 whitespace-nowrap border-b-2 text-[15px] transition-colors ${model === m ? "border-[var(--ink)] font-medium text-[var(--ink)]" : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]"}`}>{P.models[m].t}</button>
          ))}
        </div>
        <div className="lg:pb-2"><MarketPick P={P} market={market} set={setMarket} /></div>
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-12">
        <p className="text-[15.5px] lg:col-span-7">{M.d}</p>
        <details className="group text-[14.5px] lg:col-span-5">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium underline decoration-[var(--or)] decoration-2 underline-offset-4 [&::-webkit-details-marker]:hidden">{P.termsTitle}<span aria-hidden className="transition-transform group-open:rotate-45">+</span></summary>
          <dl className="mt-2 space-y-2 text-[14px]">{M.terms.map(([k, v]) => <div key={k}><dt className="font-medium">{k}</dt><dd className="text-[var(--ink-2)]">{v}</dd></div>)}</dl>
        </details>
      </div>
      {derived && <p role="note" className="mt-3 text-[13.5px] text-[#8F2C05]">{P.market.derived}</p>}

      {/* 2 · Packages (cards) */}
      <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-5" aria-label={P.steps.level}>
        {LEVELS.map((lv) => {
          const h = headline(P, market, lv, model), n = byLevel(lv).length, on = level === lv;
          return (
            <li key={lv} className={`flex w-[80%] shrink-0 snap-start flex-col rounded-[6px] p-4 ring-1 transition-shadow sm:w-[46%] md:w-auto ${on ? "bg-[var(--paper-2)] ring-2 ring-[var(--ink)]" : "ring-[var(--line-2)]"}`} data-level={lv}>
              <h3 className="h-card !text-[1.1rem]">{t.levelNames[lv]}</h3>
              <p className="mt-2 text-[14px] leading-snug text-[var(--ink-2)]">{P.levels[lv].tag}</p>
              <p className="mt-4 font-[family-name:var(--f-d)] text-[1.45rem] font-[500] leading-none tabular-nums">{h.main}</p>
              <p className="mt-1 text-[13px] text-[var(--muted)]">{h.unit}{h.sub && <> · {P.sample.renewal.toLowerCase()} {h.sub}</>}</p>
              <p className="mt-3 text-[13.5px] text-[var(--ink-2)]">{P.levels[lv].fits}</p>
              <div className="mt-auto flex flex-col gap-1 pt-4 text-[14px]">
                {n > 0
                  ? <a href={`/${l}/v6/mau?level=${lv}`} className="min-h-10 py-2 font-medium underline decoration-[var(--or)] decoration-2 underline-offset-4 hover:decoration-[var(--ink)]">{P.btn.samples} <span className="text-[var(--muted)]">({n})</span></a>
                  : <span className="min-h-10 py-2 text-[var(--muted)]">{P.btn.none}</span>}
                <a href={`/${l}/v6/goi/${lv}`} className="min-h-10 py-2 underline underline-offset-4">{P.btn.detail}</a>
                <button type="button" aria-pressed={on} onClick={() => choose(lv)} className={`mt-1 min-h-11 rounded-full px-4 font-medium transition-colors ${on ? "bg-[var(--ink)] text-white" : "ring-1 ring-[var(--ink)] hover:bg-[var(--ink)] hover:text-white"}`}>{on ? P.btn.chosen : P.btn.choose}</button>
              </div>
            </li>
          );
        })}
      </ul>

      {/* 3 · Term, extras, estimate */}
      <div id="tinh-gia" className="mt-10 grid scroll-mt-24 gap-8 rounded-[8px] bg-[var(--paper-2)] p-5 md:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="idx">{P.steps.total}</p>
          <p className="h-sub mt-2">{t.levelNames[level]} · {M.t}</p>
          {model !== "C" && (
            <fieldset className="mt-6">
              <legend className="text-[14px] font-medium">{P.steps.term}</legend>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={P.yearsPick}>
                {pricing.durations.map((d) => (
                  <button key={d.years} type="button" role="radio" aria-checked={years === d.years} onClick={() => setYears(d.years)} className={pill(years === d.years)}>
                    {fmt(P.years, { n: d.years })}{d.discount ? ` · ${fmt(P.save, { n: Math.round(d.discount * 100) })}` : ""}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[13px] text-[var(--muted)]">{model === "B" ? P.prepayNote : P.discountNote}</p>
            </fieldset>
          )}
          <fieldset className="mt-6">
            <legend className="text-[14px] font-medium">{P.steps.addons}</legend>
            <p className="text-[13px] text-[var(--muted)]">{P.addonsLede}</p>
            <div className="mt-2 grid gap-x-4 sm:grid-cols-2">
              {pricing.extras.features.filter((a) => a.id !== "FP-LANG").map((a) => {
                const on = !!extras[a.id], by = inc[a.id];
                return (
                  <label key={a.id} className={`flex min-h-11 items-center gap-3 border-b border-[var(--line)] text-[14.5px] ${by ? "opacity-60" : ""}`}>
                    <input type="checkbox" checked={on || !!by} disabled={!!by} onChange={() => toggle(a.id)} className="size-5 accent-[var(--ink)]" />
                    <span className="flex-1">{P.x[a.id]?.[0] ?? a.id}</span>
                    <span className="text-right text-[13px] tabular-nums text-[var(--muted)]">{by ? fmt(P.calc.included, { x: P.x[by]?.[0] ?? by }) : market === "vn" && a.vn != null ? money("vn", a.vn) : a.vn == null ? P.calc.consult : P.row.addonsQuote}</span>
                  </label>
                );
              })}
            </div>
            <a href={calcHref} className="mt-4 inline-flex min-h-11 items-center text-[14.5px] font-medium underline decoration-[var(--or)] decoration-2 underline-offset-4 hover:decoration-[var(--ink)]">{P.calc.open} →</a>
          </fieldset>
          <p className="mt-6 text-[13.5px] text-[var(--ink-2)]">{P.demo}</p>
        </div>
        <div className="lg:col-span-5" aria-live="polite">
          <div className="rounded-[6px] bg-white p-5 ring-1 ring-[var(--line)]">
            <Breakdown P={P} market={market} level={level} model={model} years={years} extras={extras} />
            <button type="button" onClick={() => registerInterest(interestText(P, t.levelNames[level], model, years) + extrasText(P, extras))}
              className="mt-5 min-h-12 w-full rounded-full bg-[var(--ink)] px-6 text-[15px] font-semibold text-white hover:bg-[#26261F]">{P.btn.quote}</button>
            <p className="mt-2 text-center text-[12.5px] text-[var(--muted)]">{P.draft}</p>
          </div>
        </div>
      </div>

      {/* 4 · Full comparison, one click away (not the first thing people see) */}
      <details className="group mt-8 border-y border-[var(--line-2)]">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-[15.5px] font-medium [&::-webkit-details-marker]:hidden">{P.compare}<span aria-hidden className="text-[20px] transition-transform group-open:rotate-45">+</span></summary>
        <p className="cap mb-2 md:hidden" aria-hidden>{P.swipe}</p>
        <div className="-mx-5 overflow-x-auto px-5 pb-6 [contain:paint] md:mx-0 md:px-0" tabIndex={0} role="region" aria-label={P.compare}>
          <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
            <thead><tr className="border-b border-[var(--ink)]"><th scope="col" className="sticky left-0 z-[1] w-[22%] bg-white py-3 pr-4 font-normal"><span className="sr-only">{P.compare}</span></th>{LEVELS.map((lv) => <th key={lv} scope="col" className="px-3 py-3 align-bottom font-medium">{t.levelNames[lv]}</th>)}</tr></thead>
            <tbody>
              {(Object.keys(P.scope) as (keyof typeof P.scope)[]).map((k) => (
                <tr key={k} className="border-b border-[var(--line)]">
                  <th scope="row" className="sticky left-0 z-[1] bg-white py-2.5 pr-4 align-top font-normal text-[var(--muted)]">{P.scope[k]}</th>
                  {LEVELS.map((lv) => <td key={lv} className="px-3 py-2.5 align-top">{scopeValue(P, lv, k, pricing.markets[market].locale)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[13.5px] text-[var(--muted)]">{P.fair}</p>
          <p className="mt-4 text-[13.5px] font-medium">{P.notIncluded.title}</p>
          <p className="mt-1 text-[13.5px] text-[var(--muted)]">{pricing.not_included.map((x) => P.notIncluded.items[x] ?? x).join(" · ")}</p>
        </div>
      </details>
    </div>
  );
}
