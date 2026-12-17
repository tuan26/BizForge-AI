"use client";
import { useState } from "react";
import { pricing, type LevelId, type ModelId } from "@/lib/pricing";
import { registerInterest } from "@/components/v4/interest";
import { fmt } from "@/i18n/v6/util";
import { useMarket } from "./market";
import { headline } from "./price";
import { Breakdown, MarketPick, interestText, type PricingT } from "./Pricing";

const MODELS: ModelId[] = ["A", "B", "C"];

/**
 * Price block for one level (package page, sample detail): pick how to buy and the term, see the breakdown,
 * then send the choice to the contact form. `sample` = text for "request similar" (code, name, level).
 */
export function QuoteBox({ l, t, level, sample }: { l: string; t: PricingT; level: LevelId; sample?: { code: string; name: string } }) {
  const P = t.pkg;
  const [market, setMarket] = useMarket(l);
  const [model, setModel] = useState<ModelId>("A");
  const [years, setYears] = useState(1);
  const ask = () => {
    const base = interestText(P, t.levelNames[level], model, years);
    registerInterest(sample ? `${sample.code} ${sample.name} · ${base}` : base);
  };
  return (
    <div className="rounded-[8px] bg-[var(--paper-2)] p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3"><p className="idx">{P.steps.model}</p><MarketPick P={P} market={market} set={setMarket} /></div>
      <div className="mt-3 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label={P.steps.model}>
        {MODELS.map((m) => {
          const h = headline(P, market, level, m), on = model === m;
          return (
            <button key={m} type="button" role="radio" aria-checked={on} onClick={() => setModel(m)}
              className={`rounded-[6px] p-3 text-left ring-1 transition-shadow ${on ? "bg-white ring-2 ring-[var(--ink)]" : "ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
              <span className="block text-[13.5px] font-medium">{P.models[m].t}</span>
              <span className="mt-1 block font-[family-name:var(--f-d)] text-[1.2rem] font-[500] tabular-nums">{h.main}</span>
              <span className="block text-[12.5px] text-[var(--muted)]">{h.unit}</span>
            </button>
          );
        })}
      </div>
      {model !== "C" && (
        <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label={P.yearsPick}>
          {pricing.durations.map((d) => (
            <button key={d.years} type="button" role="radio" aria-checked={years === d.years} onClick={() => setYears(d.years)}
              className={`min-h-10 rounded-full px-3.5 text-[14px] ${years === d.years ? "bg-[var(--ink)] text-white" : "bg-white ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
              {fmt(P.years, { n: d.years })}{d.discount ? ` · ${fmt(P.save, { n: Math.round(d.discount * 100) })}` : ""}
            </button>
          ))}
        </div>
      )}
      <div className="mt-4 rounded-[6px] bg-white p-4 ring-1 ring-[var(--line)]" aria-live="polite"><Breakdown P={P} market={market} level={level} model={model} years={years} /></div>
      <button type="button" onClick={ask} className="mt-4 min-h-12 w-full rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold text-[var(--ink)] hover:bg-[var(--or-hover)]">{sample ? P.btn.similar : P.btn.quote}</button>
      <p className="mt-2 text-center text-[12.5px] text-[var(--muted)]">{P.draft}</p>
      <a href={`/${l}/v6/tinh-gia?level=${level}&model=${model}${model !== "C" ? `&years=${years}` : ""}${sample ? `&sample=${sample.code}` : ""}`} className="mt-3 flex min-h-11 items-center justify-center text-[14px] font-medium underline decoration-[var(--or)] decoration-2 underline-offset-4">{P.calc.open} →</a>
    </div>
  );
}
