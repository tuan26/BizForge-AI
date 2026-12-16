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
        <ol className="border-t border-white/20">
          {Q.map((x, i) => {
            const v = a[x.k];
            const active = i === step;
            if (!v && !active) return <li key={x.k} className="flex items-baseline gap-4 border-b border-white/12 py-5 text-white/60"><span className="idx w-7 !text-white/60">0{i + 1}</span><span className="text-[17px]">{C.q[i].q}</span></li>;
            if (v && !active) return (
              <li key={x.k} className="flex items-baseline gap-4 border-b border-white/12 py-5">
                <span className="idx w-7 !text-white/50">0{i + 1}</span>
                <span className="min-w-0 flex-1"><span className="block text-[14px] text-white/55">{C.q[i].q}</span><span className="h-card mt-1 block text-white">{L(v)}</span></span>
                <button type="button" onClick={() => setA((p) => { const n = { ...p }; Q.slice(i).forEach((y) => delete n[y.k]); return n; })} className="min-h-11 shrink-0 text-[14px] text-white/70 underline underline-offset-4 hover:text-white">{C.change}<span className="sr-only">{fmt(C.changeSr, { q: C.q[i].q })}</span></button>
              </li>
            );
            return (
              <li key={x.k} className="border-b border-white/12 py-6">
                <motion.fieldset initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease }}>
                  <legend className="flex items-baseline gap-4"><span className="idx w-7 !text-[var(--or)]">0{i + 1}</span><span className="h-sub text-white" tabIndex={-1} data-focus>{C.q[i].q}</span></legend>
                  <p className="mt-2 pl-11 text-[15px] text-white/60">{C.q[i].hint}</p>
                  <div className="mt-5 flex flex-wrap gap-2 pl-11">
                    {opts[x.k].map((o) => (
                      <button key={o} type="button" onClick={() => pick(x.k, o)} className="min-h-11 rounded-full bg-white/[.07] px-4 text-[15px] text-white ring-1 ring-white/10 transition-colors hover:bg-[var(--or)] hover:text-[var(--ink)]">{L(o)}</button>
                    ))}
                    {x.k === "industry" && rest.length > 0 && (
                      <label className="inline-flex"><span className="sr-only">{C.other}</span>
                        <select value="" onChange={(e) => e.target.value && pick("industry", e.target.value)} className="min-h-11 rounded-full bg-white/[.07] px-4 text-[15px] text-white ring-1 ring-white/10 [&>option]:text-[var(--ink)]">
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
        <p className="mt-6 text-[14px] leading-relaxed text-white/50">{fmt(C.rule, { n: live.length })}</p>
      </div>

      <div id="tv-ket-qua" className="scroll-mt-20 lg:col-span-7" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {!done ? (
            <motion.div key="wait" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="hidden h-full min-h-[320px] place-items-center rounded-[10px] border border-dashed border-white/20 p-8 text-center lg:grid">
              <div>
                <Curl className={`mx-auto size-10 ${reduce ? "" : "loading-curl"}`} />
                <p className="mt-5 text-[17px] text-white/80">{step === 0 ? C.start : fmt(C.left, { n: 3 - step })}</p>
                <p className="mt-1 text-[15px] text-white/50">{C.promise}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div key={best.s.code + JSON.stringify(a)} initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.55, ease }}>
              <a href={`/${l}/v6/mau/${best.s.code}`} aria-label={fmt(C.detailAria, { name: best.s.name })} className="block"><Frame s={best.s} alt={fmt(C.detailAria, { name: best.s.name })} /></a>
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-[14px] text-white/55">{best.s.industry === a.industry ? C.forYou : fmt(C.nearest, { x: lower(t, L(a.industry!)) })}</p>
                  <p className="h-sec mt-1 !text-[clamp(1.9rem,3vw,2.6rem)]">{best.s.name}</p>
                  <p className="mt-2 text-[15px] text-white/70">{L(best.s.industry)} · {best.s.style}</p>
                  <p className="mt-4 text-[15px] text-white/70">{C.level} <a href="#bang-gia" className="text-white underline decoration-[var(--or)] decoration-2 underline-offset-4">{t.levelNames[best.s.level]}</a></p>
                </div>
                <div>
                  <p className="text-[14px] text-white/55">{C.why}</p>
                  <ul className="mt-3 space-y-2.5">
                    {([[fmt(C.whyIndustry, { x: lower(t, L(a.industry!)) }), best.s.industry === a.industry], [fmt(C.whyFeel, { x: lower(t, L(a.feel!)) }), best.s.feel.includes(a.feel!)], [fmt(C.whyGoal, { x: lower(t, L(a.goal!)) }), best.s.functions.includes(a.goal!)]] as [string, boolean][]).map(([t, ok]) => (
                      <li key={t} className="flex items-start gap-3 text-[15px]">
                        <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${ok ? "bg-[var(--or)] text-[var(--ink)]" : "text-white/50 ring-1 ring-white/30"}`} aria-hidden><svg viewBox="0 0 24 24" className="size-3 fill-none stroke-current stroke-[3]"><path d={ok ? "m5 12 5 5 9-10" : "M7 12h10"} /></svg></span>
                        <span className={ok ? "text-white" : "text-white/55"}>{t}<span className="sr-only">{ok ? C.match : C.noMatch}</span></span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" onClick={() => registerInterest(best.s.name)} className="min-h-12 rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">{C.similar}</button>
                <a href={best.s.href} className="inline-flex min-h-12 items-center gap-1.5 rounded-full px-6 text-[15px] font-medium text-white ring-1 ring-white/30 transition-colors hover:bg-white/10">{C.open}<IconOpen /></a>
              </div>
              <div className="mt-10 border-t border-white/12 pt-6">
                <p className="text-[14px] text-white/55">{C.also}</p>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  {ranked.slice(1, 3).map(({ s }) => (
                    <a key={s.code} href={`/${l}/v6/mau/${s.code}`} className="group">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      <img src={s.shots.desktop} alt="" loading="lazy" className="aspect-[16/10] w-full rounded-md object-cover object-top opacity-85 transition-opacity group-hover:opacity-100" />
                      <p className="mt-2 text-[15px] text-white">{s.name} <span className="text-white/55">· {L(s.industry)}</span></p>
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
