"use client";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { feels, industries, live, match } from "@/content/showroom";
import { Frame } from "@/components/v4/Frame";
import { IconOpen } from "@/components/v4/icons";
import { registerInterest } from "@/components/v4/interest";
import { Curl } from "./Curl";
import { fmt, lower, tr, type V6Dict } from "@/i18n/v6/util";

const ease = [0.16, 1, 0.3, 1] as const;
const main = industries.slice(0, 9);
const rest = industries.slice(9);
const Q = [{ k: "industry" }, { k: "feel" }, { k: "goal" }] as const;
type K = (typeof Q)[number]["k"];

/**
 * Colours come from --c-* tokens (.cs-light / .cs-dark in globals.css), so the same component works on a light or dark section.
 * Tư vấn mẫu (V5 Smart Match, same rule-based scoring: industry 6, goal 3, feel 2). Progressive disclosure:
 * one question at a time, answers stay visible and editable, the suggestion appears only after the last answer.
 */
export function ConsultV6({ l, t }: { l: string; t: Pick<V6Dict, "consult" | "vocab" | "levelNames" | "locale"> }) {
  const C = t.consult, L = (x: string) => tr(t, x);
  const reduce = useReducedMotion();
  const [a, setA] = useState<Partial<Record<K, string>>>({});
  const step = Q.findIndex((x) => !a[x.k]); // -1 = done
  const done = step === -1;
  const head = useRef<HTMLDivElement>(null);
  const pick = (k: K, v: string) => {
    const n = { ...a, [k]: v };
    setA(n);
    const last = Q.every((x) => n[x.k]);
    requestAnimationFrame(() => {
      if (last && innerWidth < 1024) document.getElementById("tv-ket-qua")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      else head.current?.querySelector<HTMLElement>("[data-focus]")?.focus({ preventScroll: true });
    });
  };
  const ranked = useMemo(() => live.map((s) => ({ s, ...match(s, { industry: a.industry, feel: a.feel, need: a.goal }) })).sort((x, y) => y.score - x.score), [a]);
  const best = ranked[0];
  const opts: Record<K, string[]> = { industry: main, feel: feels, goal: C.goals };

  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
      <div ref={head} className="lg:col-span-5">
        <ol className="border-t border-[var(--c-line2)]">
          {Q.map((x, i) => {
            const v = a[x.k];
            const active = i === step;
            if (!v && !active) return <li key={x.k} className="flex items-baseline gap-4 border-b border-[var(--c-line)] py-5 text-[var(--c-t3)]"><span className="idx w-7 !text-[var(--c-t3)]">0{i + 1}</span><span className="text-[17px]">{C.q[i].q}</span></li>;
            if (v && !active) return (
              <li key={x.k} className="flex items-baseline gap-4 border-b border-[var(--c-line)] py-5">
                <span className="idx w-7 !text-[var(--c-t3)]">0{i + 1}</span>
                <span className="min-w-0 flex-1"><span className="block text-[14px] text-[var(--c-t3)]">{C.q[i].q}</span><span className="h-card mt-1 block text-[var(--c-fg)]">{L(v)}</span></span>
                <button type="button" onClick={() => setA((p) => { const n = { ...p }; Q.slice(i).forEach((y) => delete n[y.k]); return n; })} className="min-h-11 shrink-0 text-[14px] text-[var(--c-t2)] underline underline-offset-4 hover:text-[var(--c-fg)]">{C.change}<span className="sr-only">{fmt(C.changeSr, { q: C.q[i].q })}</span></button>
              </li>
            );
            return (
              <li key={x.k} className="border-b border-[var(--c-line)] py-6">
                <motion.fieldset initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
                  <legend className="flex items-baseline gap-4"><span className="idx w-7 !text-[var(--c-acc)]">0{i + 1}</span><span className="h-sub text-[var(--c-fg)]" tabIndex={-1} data-focus>{C.q[i].q}</span></legend>
                  <p className="mt-2 pl-11 text-[15px] text-[var(--c-t3)]">{C.q[i].hint}</p>
                  <div className="mt-5 flex flex-wrap gap-2 pl-11">
                    {opts[x.k].map((o) => (
                      <button key={o} type="button" onClick={() => pick(x.k, o)} className="min-h-11 rounded-full bg-[var(--c-chip)] px-4 text-[15px] text-[var(--c-fg)] ring-1 ring-[var(--c-ring)] transition-colors hover:bg-[var(--or)] hover:text-[var(--ink)]">{L(o)}</button>
                    ))}
                    {x.k === "industry" && rest.length > 0 && (
                      <label className="inline-flex"><span className="sr-only">{C.other}</span>
                        <select value="" onChange={(e) => e.target.value && pick("industry", e.target.value)} className="min-h-11 rounded-full bg-[var(--c-chip)] px-4 text-[15px] text-[var(--c-fg)] ring-1 ring-[var(--c-ring)] [&>option]:text-[var(--ink)]">
                          <option value="">{C.otherOpt}</option>{rest.map((r) => <option key={r} value={r}>{L(r)}</option>)}
                        </select>
                      </label>
                    )}
                  </div>
                </motion.fieldset>
              </li>
            );
          })}
        </ol>
        <p className="mt-6 text-[14px] leading-relaxed text-[var(--c-t3)]">{fmt(C.rule, { n: live.length })}</p>
      </div>

      <div id="tv-ket-qua" className="scroll-mt-20 lg:col-span-7" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {!done ? (
            <motion.div key="wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="hidden h-full min-h-[320px] place-items-center rounded-[10px] border border-dashed border-[var(--c-line2)] p-8 text-center lg:grid">
              <div>
                <Curl className={`mx-auto size-10 ${reduce ? "" : "loading-curl"}`} />
                <p className="mt-5 text-[17px] text-[var(--c-t2)]">{step === 0 ? C.start : fmt(C.left, { n: 3 - step })}</p>
                <p className="mt-1 text-[15px] text-[var(--c-t3)]">{C.promise}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div key={best.s.code + JSON.stringify(a)} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.55, ease }}>
              <a href={`/${l}/v6/mau/${best.s.code}`} aria-label={fmt(C.detailAria, { name: best.s.name })} className="block"><Frame s={best.s} alt={fmt(C.detailAria, { name: best.s.name })} /></a>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-[14px] text-[var(--c-t3)]">{best.s.industry === a.industry ? C.forYou : fmt(C.nearest, { x: lower(t, L(a.industry!)) })}</p>
                  <p className="h-sec mt-1 !text-[clamp(1.9rem,3vw,2.6rem)]">{best.s.name}</p>
                  <p className="mt-2 text-[15px] text-[var(--c-t2)]">{L(best.s.industry)} · {best.s.style}</p>
                  <p className="mt-4 text-[15px] text-[var(--c-t2)]">{C.level} <a href="#bang-gia" className="text-[var(--c-fg)] underline decoration-[var(--or)] decoration-2 underline-offset-4">{t.levelNames[best.s.level]}</a></p>
                </div>
                <div>
                  <p className="text-[14px] text-[var(--c-t3)]">{C.why}</p>
                  <ul className="mt-3 space-y-2.5">
                    {([[fmt(C.whyIndustry, { x: lower(t, L(a.industry!)) }), best.s.industry === a.industry], [fmt(C.whyFeel, { x: lower(t, L(a.feel!)) }), best.s.feel.includes(a.feel!)], [fmt(C.whyGoal, { x: lower(t, L(a.goal!)) }), best.s.functions.includes(a.goal!)]] as [string, boolean][]).map(([t, ok]) => (
                      <li key={t} className="flex items-start gap-3 text-[15px]">
                        <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${ok ? "bg-[var(--or)] text-[var(--ink)]" : "text-[var(--c-t3)] ring-1 ring-[var(--c-ring2)]"}`} aria-hidden><svg viewBox="0 0 24 24" className="size-3 fill-none stroke-current stroke-[3]"><path d={ok ? "m5 12 5 5 9-10" : "M7 12h10"} /></svg></span>
                        <span className={ok ? "text-[var(--c-fg)]" : "text-[var(--c-t3)]"}>{t}<span className="sr-only">{ok ? C.match : C.noMatch}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => registerInterest(best.s.name)} className="min-h-12 rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">{C.similar}</button>
                <a href={best.s.href} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-1.5 rounded-full px-6 text-[15px] font-medium text-[var(--c-fg)] ring-1 ring-[var(--c-ring2)] transition-colors hover:bg-[var(--c-hover)]">{C.open}<IconOpen /></a>
              </div>
              <div className="mt-10 border-t border-[var(--c-line)] pt-6">
                <p className="text-[14px] text-[var(--c-t3)]">{C.also}</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  {ranked.slice(1, 3).map(({ s }) => (
                    <a key={s.code} href={`/${l}/v6/mau/${s.code}`} className="group">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      <img src={s.shots.desktop} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-md object-cover object-top opacity-85 transition-opacity group-hover:opacity-100" />
                      <p className="mt-2 text-[15px] text-[var(--c-fg)]">{s.name} <span className="text-[var(--c-t3)]">· {L(s.industry)}</span></p>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
