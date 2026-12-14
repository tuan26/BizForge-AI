"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";
import { formatMoney, pricing, type ModelId } from "@/config/pricing";

type P = Dictionary["pricing"];
const models: { id: ModelId; label: string }[] = [
  { id: "A", label: "A · Mua + vận hành" },
  { id: "B", label: "B · Thuê" },
  { id: "C", label: "C · Mua đứt" },
];

export function PricingTable({ t }: { t: P }) {
  const [model, setModel] = useState<ModelId>("A");
  const [durationId, setDurationId] = useState(pricing.durations[0].id);
  const duration = pricing.durations.find((d) => d.id === durationId)!;
  const money = (v: number | null) => formatMoney(v) ?? t.contact;

  return (
    <div>
      {!pricing.approved && (
        <p role="note" className="mb-8 border-l-2 border-ember bg-iron px-4 py-3 font-mono text-xs text-ember-soft">{t.draft}</p>
      )}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <fieldset>
          <legend className="eyebrow mb-3">{t.modelLabel}</legend>
          <div className="flex flex-wrap border border-bone/20">
            {models.map((m) => (
              <button key={m.id} type="button" aria-pressed={model === m.id} onClick={() => setModel(m.id)}
                className={`px-4 py-3 text-sm transition-colors ${model === m.id ? "bg-bone text-soot" : "hover:bg-iron"}`}>{m.label}</button>
            ))}
          </div>
        </fieldset>
        {model !== "C" && (
          <fieldset>
            <legend className="eyebrow mb-3">{t.durationLabel}</legend>
            <div className="flex flex-wrap border border-bone/20">
              {pricing.durations.map((d) => (
                <button key={d.id} type="button" aria-pressed={durationId === d.id} onClick={() => setDurationId(d.id)}
                  className={`px-4 py-3 text-sm transition-colors ${durationId === d.id ? "bg-ember text-soot" : "hover:bg-iron"}`}>
                  {d.years} {t.years}{d.discount ? ` · ${t.off} ${Math.round(d.discount * 100)}%` : ""}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>

      <div className="mt-10 -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <div className="grid min-w-[880px] grid-cols-5 border-l border-bone/15">
          {pricing.levels.map((lv) => {
            const factor = 1 - duration.discount;
            let main: string, sub: string[] = [];
            if (model === "A") {
              main = money(lv.designFee);
              const renewal = lv.annualOperation === null ? null : Math.round(lv.annualOperation * factor);
              const total = lv.designFee === null || renewal === null ? null : lv.designFee + renewal * (duration.years - 1);
              sub = [`${t.designFee} — ${t.firstYearIncluded}`, `${t.renewal}: ${money(renewal)}`, `${t.totalFor} ${duration.years} ${t.years}: ${money(total)}`];
            } else if (model === "B") {
              const rent = lv.monthlyRent === null ? null : Math.round(lv.monthlyRent * factor);
              main = rent === null ? t.contact : `${money(rent)} ${t.perMonth}`;
              sub = [`${t.setup}: ${lv.rentSetupFee === 0 ? t.free : money(lv.rentSetupFee)}`, `${t.minTerm}: ${pricing.rentMinimumMonths ?? "—"} ${t.months}`];
            } else {
              main = money(lv.buyout);
              sub = [t.buyout];
            }
            return (
              <article key={lv.id} className="flex flex-col border-y border-r border-bone/15 p-6">
                <p className="font-mono text-xs text-brass">{lv.code}</p>
                <h3 className="mt-2 text-lg font-medium">{lv.name}</h3>
                <p className="display mt-6 text-3xl tabular-nums" aria-live="polite">{main}</p>
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-bone/65">{sub.map((s) => <li key={s}>{s}</li>)}</ul>
              </article>
            );
          })}
        </div>
      </div>
      <p className="mt-6 text-xs text-ash">{t.discountNote} {t.vat}</p>
    </div>
  );
}
