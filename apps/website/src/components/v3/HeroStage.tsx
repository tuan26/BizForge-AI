"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolio } from "./portfolio";

/** Real screenshots of the running concept sites; rotates every 6 s until the visitor takes over. */
export function HeroStage({ lang }: { lang: string }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  const hover = useRef(false);
  useEffect(() => {
    if (!auto || reduce) return;
    const t = setInterval(() => { if (!hover.current) setI((x) => (x + 1) % portfolio.length); }, 6000);
    return () => clearInterval(t);
  }, [auto, reduce]);
  const c = portfolio[i];
  const pick = (k: number) => { setAuto(false); setI(k); };

  return (
    <div onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}>
      <div className="relative">
        <div className="overflow-hidden rounded-[14px] bg-white shadow-[0_1px_0_rgba(17,24,39,.06),0_30px_60px_-30px_rgba(17,24,39,.35)] ring-1 ring-black/[.07]">
          <div className="flex items-center gap-2 border-b border-black/[.06] px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>{[0, 1, 2].map((k) => <span key={k} className="size-2.5 rounded-full bg-black/10" />)}</span>
            <span className="mx-auto truncate rounded-md bg-black/[.04] px-3 py-1 text-[12px] text-muted">demo.bizforge.io.vn/{c.slug}</span>
          </div>
          <div className="relative aspect-[16/10] bg-cloud">
            <AnimatePresence initial={false}>
              <motion.img key={c.id} src={`/v3/shots/${c.id}-desktop.webp`} alt={`Trang chủ website concept ${c.brand} (${c.field})`}
                className="absolute inset-0 size-full object-cover object-top" initial={{ opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }} />
            </AnimatePresence>
          </div>
        </div>
        <div className="absolute -bottom-8 -right-4 hidden w-[21%] overflow-hidden rounded-[22px] bg-white p-1.5 shadow-[0_24px_50px_-20px_rgba(17,24,39,.45)] ring-1 ring-black/10 sm:block lg:-right-8">
          <div className="relative aspect-[390/844] overflow-hidden rounded-[17px] bg-cloud">
            <AnimatePresence initial={false}>
              <motion.img key={c.id} src={`/v3/shots/${c.id}-mobile.webp`} alt="" className="absolute inset-0 size-full object-cover object-top"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }} />
            </AnimatePresence>
          </div>
        </div>
        <span className="absolute right-3 top-14 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink ring-1 ring-black/10">Concept · thương hiệu hư cấu</span>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 sm:pr-[22%] lg:pr-[17%]">
        <div role="tablist" aria-label="Chọn mẫu website" className="flex flex-wrap gap-1.5">
          {portfolio.map((p, k) => (
            <button key={p.id} role="tab" aria-selected={k === i} onClick={() => pick(k)}
              className={`relative rounded-full px-3.5 py-2 text-[13px] transition-colors ${k === i ? "text-white" : "text-ink-2 ring-1 ring-line-strong hover:text-ink"}`}>
              {k === i && <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
              <span className="relative">{p.tab}</span>
              {k === i && auto && !reduce && <motion.span key={`bar${i}`} className="absolute inset-x-3 bottom-1 h-px origin-left bg-white/50" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 6, ease: "linear" }} />}
            </button>
          ))}
        </div>
        <a href={`/${lang}/concepts/${c.slug}`} className="text-[14px] font-medium text-accent-ink underline-offset-4 hover:underline">Mở bản chạy thật ↗</a>
      </div>
    </div>
  );
}
