"use client";
import { useEffect, useState } from "react";
import { LEVELS, includedBy, money, pricing, quoteContract, type LevelId, type ModelId } from "@/lib/pricing";
import { registerInterest } from "@/components/v4/interest";
import { fmt, type V6Dict } from "@/i18n/v6/util";
import type { Sample } from "@/content/showroom";
import { useMarket } from "./market";
import { byLevel, headline } from "./price";
import { Breakdown, MarketPick, extrasText, interestText, nameOf, reasonText } from "./Pricing";
import { Shot } from "./Showroom";

type CalcT = Pick<V6Dict, "pkg" | "levelNames" | "showroom">;
const MODELS: ModelId[] = ["A", "B", "C"];
/** Page and data units shown as steppers: [id, unit word key, step]. The first four are always visible. */
const PAGES: [string, string, number][] = [["PG-REUSE", "page", 1], ["PG-CONTENT", "page", 1], ["LY-KIT", "layout", 1], ["LY-UNIQUE", "layout", 1],
  ["LY-LANDING", "page", 1], ["LY-MOTION", "layout", 1], ["LY-3D", "layout", 1], ["DATA-ENTRY", "product", 10], ["DATA-IMPORT", "time", 1]];
const VISUAL_IDS = ["LY-MOTION", "LY-3D", "FP-MOTION-PLUS", "FP-3D-VIEWER"];
const price = (id: string) => [...pricing.extras.units, ...pricing.extras.forms, ...pricing.extras.features, ...pricing.extras.special].find((x) => x.id === id);
/** Selection in the URL: x=FP-CMS,PG-CONTENT*2 (so a consultation never loses what the customer chose). */
const encodeX = (x: Record<string, number>) => Object.entries(x).filter(([, n]) => n > 0).map(([id, n]) => (n > 1 ? `${id}*${n}` : id)).join(",");
const decodeX = (v: string) => Object.fromEntries(v.split(",").map((p) => p.split("*")).filter(([id]) => price(id)).map(([id, n]) => [id, Math.max(1, Math.min(10000, Number(n) || 1))]));
const pill = (on: boolean) => `min-h-11 rounded-full px-4 text-[14.5px] transition-colors ${on ? "bg-[var(--ink)] text-white" : "bg-white ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]"}`;

/**
 * Customer Cost Calculator (Hybrid Estimation brief §10): design package → sample → how to buy → extra pages → languages →
 * features → term → total → quote request. Design level and business features are separate. Only customer prices from
 * pricing.json are used: no hours, no costs, no margins. URL: ?level=l1&model=A&years=3&sample=BF-FOOD-001&x=FP-CMS,FP-BLOG
 */
export function Calculator({ l, t }: { l: string; t: CalcT }) {
  const P = t.pkg, C = P.calc;
  const [market, setMarket] = useMarket(l);
  const [level, setLevel] = useState<LevelId>("l1");
  const [sample, setSample] = useState("");
  const [model, setModel] = useState<ModelId>("A");
  const [years, setYears] = useState(1);
  const [x, setX] = useState<Record<string, number>>({});
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const read = () => {
      const u = new URLSearchParams(location.search);
      const lv = u.get("level") as LevelId; if ((LEVELS as string[]).includes(lv)) setLevel(lv);
      const m = u.get("model") as ModelId; if (MODELS.includes(m)) setModel(m);
      const y = Number(u.get("years")); if (pricing.durations.some((d) => d.years === y)) setYears(y);
      const s = u.get("sample"); if (s) setSample(s.toUpperCase());
      const sel = decodeX(u.get("x") ?? ""); if (Object.keys(sel).length) setX(sel);
      setReady(true);
    };
    read();
  }, []);
  // Keep the configuration in the address (replace, no history spam) once the URL has been read.
  useEffect(() => {
    if (!ready) return;
    const u = new URL(location.href), set = (k: string, v: string) => (v ? u.searchParams.set(k, v) : u.searchParams.delete(k));
    set("level", level); set("model", model); set("years", model === "C" ? "" : String(years)); set("sample", sample); set("x", encodeX(x));
    if (u.href !== location.href) history.replaceState(history.state, "", u);
  }, [ready, level, model, years, sample, x]);
  const qty = (id: string) => x[id] ?? 0;
  const setQty = (id: string, n: number) => setX((o) => { const c = { ...o }; if (n > 0) c[id] = n; else delete c[id]; return c; });
  const toggle = (id: string) => setQty(id, qty(id) ? 0 : 1);
  const inc = includedBy(x);
  const samples = byLevel(level);
  const chosen = samples.find((s) => s.code === sample);
  const pickLevel = (lv: LevelId) => { setLevel(lv); if (!byLevel(lv).some((s) => s.code === sample)) setSample(""); };

  // Fair hint, never a default upsell: only when the motion/3D extras already cost more than the step to the next package.
  // The level that includes this kind of visual work: 3D → L3, motion → L2 (only if above the chosen level).
  const next: LevelId = qty("LY-3D") || qty("FP-3D-VIEWER") ? "l3" : "l2";
  const visual = VISUAL_IDS.reduce((a, id) => a + (price(id)?.vn ?? 0) * qty(id), 0);
  const lift = market === "vn" && visual > 0 && LEVELS.indexOf(next) > LEVELS.indexOf(level) && visual >= pricing.markets.vn.prices[next].first_year - pricing.markets.vn.prices[level].first_year;
  const q = quoteContract({ market, level, model, years, extras: x });
  const sizeReasons = q.consultReasons.filter((r) => r.code === "pages" || r.code === "layouts");
  const langReason = q.consultReasons.find((r) => r.code === "languages");

  const unitPrice = (id: string, unit: string) => {
    const p = price(id); if (!p) return "";
    if (p.vn == null) return C.consult;
    if (market !== "vn") return P.row.addonsQuote;
    return fmt(C.perUnit, { x: money("vn", p.vn)!, u: C.units[unit] }) + (p.recurring_vn_year ? ` ${fmt(C.recurringTag, { x: money("vn", p.recurring_vn_year)! })}` : "");
  };
  const checkPrice = (id: string) => {
    const p = price(id); if (!p) return "";
    if (inc[id]) return fmt(C.included, { x: nameOf(P, inc[id]) });
    if (p.vn == null) return C.consult;
    if (market !== "vn") return P.row.addonsQuote;
    return money("vn", p.vn)! + (p.recurring_vn_year ? ` ${fmt(C.recurringTag, { x: money("vn", p.recurring_vn_year)! })}` : "");
  };
  const send = () => registerInterest((chosen ? `${chosen.code} ${chosen.name} · ` : "") + interestText(P, t.levelNames[level], model, years) + extrasText(P, x) + (q.consult ? ` · ${C.consult}: ${q.consultReasons.map((r) => reasonText(P, r)).join("; ")}` : ""));

  const stepper = (id: string, unit: string, step: number) => {
    const n = qty(id), name = nameOf(P, id);
    return (
      <div key={id} className="flex items-center gap-3 border-b border-[var(--line)] py-2.5">
        <div className="min-w-0 flex-1">
          <p className="text-[14.5px]">{name}</p>
          <p className="text-[12.5px] text-[var(--muted)]">{P.x[id]?.[1]} <span className="tabular-nums">· {unitPrice(id, unit)}</span></p>
        </div>
        <div className="flex shrink-0 items-center gap-1" role="group" aria-label={name}>
          <button type="button" aria-label={`${name}: −${step}`} disabled={n === 0} onClick={() => setQty(id, Math.max(0, n - step))} className="size-10 rounded-full bg-white text-[18px] ring-1 ring-[var(--line-2)] disabled:opacity-40">−</button>
          <output className="w-9 text-center tabular-nums" aria-live="polite">{n}</output>
          <button type="button" aria-label={`${name}: +${step}`} onClick={() => setQty(id, n + step)} className="size-10 rounded-full bg-white text-[18px] ring-1 ring-[var(--line-2)] hover:ring-[var(--ink)]">+</button>
        </div>
      </div>
    );
  };
  const check = (id: string) => {
    const by = inc[id];
    return (
      <label key={id} className={`flex min-h-12 items-start gap-3 border-b border-[var(--line)] py-2.5 ${by ? "opacity-60" : ""}`}>
        <input type="checkbox" checked={!!qty(id) || !!by} disabled={!!by} onChange={() => toggle(id)} className="mt-0.5 size-5 shrink-0 accent-[var(--ink)]" />
        <span className="min-w-0 flex-1"><span className="block text-[14.5px]">{nameOf(P, id)}</span><span className="block text-[12.5px] text-[var(--muted)]">{P.x[id]?.[1] ?? C.special[id]?.[1]}</span><span className="mt-0.5 block text-[13px] tabular-nums text-[var(--ink-2)] sm:hidden">{checkPrice(id)}</span></span>
        <span className="hidden max-w-[40%] shrink-0 text-right text-[13px] tabular-nums text-[var(--muted)] sm:block">{checkPrice(id)}</span>
      </label>
    );
  };
  const h2 = (n: number, children: React.ReactNode) => <h2 className="h-card flex items-baseline gap-3 !text-[1.15rem]"><span className="idx">{String(n).padStart(2, "0")}</span>{children}</h2>;

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="min-w-0 space-y-12 lg:col-span-7">
        <section aria-labelledby="c-level">
          <div className="flex flex-wrap items-end justify-between gap-3"><div id="c-level">{h2(1, C.steps.level)}</div><MarketPick P={P} market={market} set={setMarket} /></div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-3" role="radiogroup" aria-label={C.steps.level}>
            {LEVELS.map((lv) => {
              const h = headline(P, market, lv, "A"), on = level === lv;
              return (
                <button key={lv} type="button" role="radio" aria-checked={on} onClick={() => pickLevel(lv)} data-level={lv}
                  className={`rounded-[6px] p-3 text-left ring-1 transition-shadow ${on ? "bg-white ring-2 ring-[var(--ink)]" : "ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
                  <span className="block text-[14.5px] font-medium">{t.levelNames[lv]}</span>
                  <span className="mt-1 block text-[12.5px] leading-snug text-[var(--ink-2)]">{P.levels[lv].tag}</span>
                  <span className="mt-2 block tabular-nums">{h.main} <span className="text-[12.5px] text-[var(--muted)]">{h.unit}</span></span>
                </button>
              );
            })}
          </div>
          <a href={`/${l}/v6/goi/${level}`} className="mt-3 inline-flex min-h-11 items-center text-[14px] underline underline-offset-4">{P.btn.detail}</a>
        </section>

        <section aria-labelledby="c-sample">
          <div id="c-sample">{h2(2, C.steps.sample)}</div>
          {samples.length === 0 ? <p className="mt-3 text-[14.5px] text-[var(--ink-2)]">{C.noSamples}</p> : (
            <>
              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3" role="radiogroup" aria-label={C.steps.sample}>
                <button type="button" role="radio" aria-checked={!sample} onClick={() => setSample("")} className={`flex aspect-[16/12] items-center justify-center rounded-[6px] p-3 text-[14px] ring-1 ${!sample ? "bg-white ring-2 ring-[var(--ink)]" : "ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>{C.noSample}</button>
                {samples.slice(0, 8).map((s: Sample) => {
                  const on = sample === s.code;
                  return (
                    <div key={s.code} className={`overflow-hidden rounded-[6px] ring-1 ${on ? "ring-2 ring-[var(--ink)]" : "ring-[var(--line-2)]"}`}>
                      <button type="button" role="radio" aria-checked={on} onClick={() => setSample(s.code)} className="block w-full text-left">
                        <span className="block aspect-[16/10.5] overflow-hidden"><Shot s={s} eager={false} t={t} /></span>
                        <span className="block px-2.5 pt-2 text-[13.5px] font-medium leading-tight">{s.name}</span>
                      </button>
                      <a href={`/${l}/v6/mau/${s.code}`} target="_blank" rel="noopener" className="block px-2.5 pb-2 text-[12.5px] text-[var(--muted)] underline underline-offset-2">{C.view}</a>
                    </div>
                  );
                })}
              </div>
              {samples.length > 8 && <a href={`/${l}/v6/mau?level=${level}`} className="mt-3 inline-flex min-h-11 items-center text-[14px] underline underline-offset-4">{C.allSamples}</a>}
            </>
          )}
        </section>

        <section aria-labelledby="c-model">
          <div id="c-model">{h2(3, C.steps.model)}</div>
          <div className="mt-4 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label={C.steps.model}>
            {MODELS.map((m) => {
              const h = headline(P, market, level, m), on = model === m;
              return (
                <button key={m} type="button" role="radio" aria-checked={on} onClick={() => setModel(m)} className={`rounded-[6px] p-3 text-left ring-1 ${on ? "bg-white ring-2 ring-[var(--ink)]" : "ring-[var(--line-2)] hover:ring-[var(--ink)]"}`}>
                  <span className="block text-[13.5px] font-medium">{P.models[m].t}</span>
                  <span className="mt-1 block tabular-nums">{h.main}</span><span className="block text-[12.5px] text-[var(--muted)]">{h.unit}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[13.5px] text-[var(--ink-2)]">{P.models[model].d}</p>
        </section>

        <section aria-labelledby="c-pages">
          <div id="c-pages">{h2(4, C.steps.pages)}</div>
          <p className="mt-2 text-[13.5px] text-[var(--muted)]">{fmt(C.inPackage, { name: t.levelNames[level] })}: {P.scope.pages} {String(pricing.scope[level].pages === "project" ? P.val.pagesProject : pricing.scope[level].pages)} · {P.scope.layouts} {String(pricing.scope[level].layouts === "project" ? P.val.pagesProject : pricing.scope[level].layouts)}</p>
          <div className="mt-2">{PAGES.slice(0, 4).map(([id, u, st]) => stepper(id, u, st))}</div>
          <details className="group mt-1" open={PAGES.slice(4).some(([id]) => qty(id) > 0) || undefined}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[14px] font-medium [&::-webkit-details-marker]:hidden">{C.morePages}<span aria-hidden className="transition-transform group-open:rotate-45">+</span></summary>
            {PAGES.slice(4).map(([id, u, st]) => stepper(id, u, st))}
          </details>
          {sizeReasons.length > 0 && <p role="note" className="mt-3 rounded-[4px] bg-[var(--or-wash)] p-3 text-[13.5px] text-[#8F2C05]">{C.tooBig} {sizeReasons.map((r) => reasonText(P, r)).join("; ")}.</p>}
          {lift && <p role="note" className="mt-3 text-[13.5px] text-[var(--ink-2)]">{fmt(C.lift, { name: t.levelNames[next] })} <a className="underline underline-offset-2" href={`/${l}/v6/goi/${next}`}>{P.btn.detail}</a></p>}
        </section>

        <section aria-labelledby="c-langs">
          <div id="c-langs">{h2(5, C.steps.langs)}</div>
          <div className="mt-2">{stepper("FP-LANG", "lang", 1)}</div>
          {langReason && <p role="note" className="mt-3 rounded-[4px] bg-[var(--or-wash)] p-3 text-[13.5px] text-[#8F2C05]">{reasonText(P, langReason)}: {C.consult}.</p>}
        </section>

        <section aria-labelledby="c-features">
          <div id="c-features">{h2(6, C.steps.features)}</div>
          <div className="mt-2">{pricing.extras.features.filter((f) => f.id !== "FP-LANG").map((f) => check(f.id))}</div>
          <details className="group mt-2" open={pricing.extras.forms.some((f) => qty(f.id) > 0) || undefined}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[14px] font-medium [&::-webkit-details-marker]:hidden">{C.steps.forms}<span aria-hidden className="transition-transform group-open:rotate-45">+</span></summary>
            {pricing.extras.forms.map((f) => check(f.id))}
          </details>
          <p className="mt-4 text-[13px] text-[var(--muted)]">{P.addonsLede} {P.demo}</p>
          <fieldset className="mt-6">
            <legend className="text-[14px] font-medium">{C.specialTitle}</legend>
            {pricing.extras.special.filter((sp) => sp.id !== "CX-L4" || level === "l4").map((sp) => check(sp.id))}
          </fieldset>
        </section>

        {model !== "C" && (
          <section aria-labelledby="c-term">
            <div id="c-term">{h2(7, C.steps.term)}</div>
            <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label={P.yearsPick}>
              {pricing.durations.map((d) => (
                <button key={d.years} type="button" role="radio" aria-checked={years === d.years} onClick={() => setYears(d.years)} className={pill(years === d.years)}>
                  {fmt(P.years, { n: d.years })}{d.discount ? ` · ${fmt(P.save, { n: Math.round(d.discount * 100) })}` : ""}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[13px] text-[var(--muted)]">{model === "B" ? P.prepayNote : P.discountNote}</p>
          </section>
        )}
      </div>

      <aside className="lg:col-span-5" aria-labelledby="c-total">
        <div className="rounded-[8px] bg-white p-5 ring-1 ring-[var(--line)] lg:sticky lg:top-24" aria-live="polite">
          <p id="c-total" className="idx">{C.steps.total}</p>
          <p className="h-sub mt-2">{t.levelNames[level]} · {P.models[model].t}</p>
          <dl className="mt-3 space-y-1 text-[13.5px] text-[var(--ink-2)]">
            <div className="flex gap-2"><dt className="text-[var(--muted)]">{C.sampleLabel}:</dt><dd>{chosen ? `${chosen.code} ${chosen.name}` : C.noSample}</dd></div>
            {q.extras.lines.length > 0 && <div className="flex gap-2"><dt className="shrink-0 text-[var(--muted)]">{C.featuresLabel}:</dt><dd>{q.extras.lines.map((li) => `${li.qty > 1 ? `${li.qty}× ` : ""}${nameOf(P, li.id)}`).join(", ")}</dd></div>}
          </dl>
          {Object.keys(x).length === 0 && <p className="mt-3 text-[13px] text-[var(--muted)]">{C.nothing}</p>}
          <div className="mt-4"><Breakdown P={P} market={market} level={level} model={model} years={years} extras={x} /></div>
          <button type="button" onClick={send} className="mt-5 min-h-12 w-full rounded-full bg-[var(--ink)] px-6 text-[15px] font-semibold text-white hover:bg-[#26261F]">{C.steps.send}</button>
          <p className="mt-2 text-center text-[12.5px] text-[var(--muted)]">{P.draft}</p>
          <details className="mt-4 text-[13px] text-[var(--muted)]">
            <summary className="min-h-10 cursor-pointer py-2 font-medium text-[var(--ink-2)]">{C.upkeepTitle}</summary>
            <ul className="list-disc space-y-1 pl-5">{C.upkeepRules.map((r) => <li key={r}>{r}</li>)}</ul>
          </details>
          <details className="mt-1 text-[13px] text-[var(--muted)]">
            <summary className="min-h-10 cursor-pointer py-2 font-medium text-[var(--ink-2)]">{P.notIncluded.title}</summary>
            <p>{pricing.not_included.map((k) => P.notIncluded.items[k] ?? k).join(" · ")}</p>
          </details>
        </div>
      </aside>
    </div>
  );
}
