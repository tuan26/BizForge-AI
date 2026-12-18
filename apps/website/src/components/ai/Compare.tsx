"use client";
import { useState } from "react";

/**
 * Before/after slider (V2 direction C, moved into the website section). "Before" is a neutral, generic page drawn in
 * grey blocks (no mockery of real sites); "after" is the Lặng concept screenshot. Keyboard: the range input.
 */
export function Compare({ after, alt, t }: { after: string; alt: string; t: { before: string; after: string; drag: string; beforeT: string; afterT: string } }) {
  const [v, setV] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[var(--paper-2)] ring-1 ring-[var(--line)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-top" />
        <div aria-hidden className="absolute inset-0 bg-[#EFEFEC] p-[5%]" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
          <div className="flex h-[7%] items-center gap-[3%]"><div className="h-full w-[14%] rounded bg-[#D2D2CD]" /><div className="ml-auto h-1/2 w-[40%] rounded bg-[#DCDCD7]" /></div>
          <div className="mt-[6%] h-[34%] rounded bg-[#DCDCD7]" />
          <div className="mt-[4%] h-[4%] w-[60%] rounded bg-[#D2D2CD]" />
          <div className="mt-[2%] h-[4%] w-[45%] rounded bg-[#DCDCD7]" />
          <div className="mt-[5%] grid h-[22%] grid-cols-3 gap-[3%]"><div className="rounded bg-[#E2E2DE]" /><div className="rounded bg-[#E2E2DE]" /><div className="rounded bg-[#E2E2DE]" /></div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--or)]" style={{ left: `${v}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[13px] font-semibold shadow ring-1 ring-[var(--line-2)]">↔</span>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[12.5px] font-medium">{t.before}</span>
        <span className="absolute right-3 top-3 rounded-full bg-[var(--ink)] px-2.5 py-1 text-[12.5px] font-medium text-white">{t.after}</span>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label={t.drag}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
      </div>
      <figcaption className="mt-3 grid gap-2 text-[14px] text-[var(--ink-2)] sm:grid-cols-2">
        <p><b className="font-semibold">{t.before}:</b> {t.beforeT}</p>
        <p><b className="font-semibold">{t.after}:</b> {t.afterT}</p>
      </figcaption>
    </figure>
  );
}
