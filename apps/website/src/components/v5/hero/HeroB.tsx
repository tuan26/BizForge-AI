"use client";
import { useRef, useState } from "react";
import { live } from "@/content/showroom";

/** Concept B · Editorial Premium: oversized asymmetric type, an index of samples; hovering a row floats its screenshot. */
export function HeroB({ l }: { l: string }) {
  const [hover, setHover] = useState<number | null>(null);
  const img = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => { if (img.current) img.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`; };
  return (
    <section className="px-5 pb-24 pt-10 md:px-10" onPointerMove={move}>
      <h1 className="fd-x font-semibold uppercase leading-[0.82] tracking-[-0.03em]">
        <span className="v5-line block text-[clamp(3.6rem,13vw,13rem)]"><span>Website</span></span>
        <span className="v5-line block text-right text-[clamp(3.6rem,13vw,13rem)]"><span>khác biệt.</span></span>
      </h1>
      <div className="mt-8 grid gap-8 md:grid-cols-12">
        <p className="fd text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] md:col-span-5">Kinh doanh bứt phá. Bạn bấm thử trước, quyết định sau.</p>
        <ol className="md:col-span-7" onPointerLeave={() => setHover(null)}>
          {live.map((s, i) => (
            <li key={s.code} className="border-t border-[var(--line-2)] last:border-b">
              <a href={`/${l}/v5/mau/${s.code}`} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
                className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-4 transition-[padding,color] duration-300 hover:pl-3 hover:text-[var(--or-ink)] md:grid-cols-[1fr_1fr_auto]">
                <span className="fd text-[clamp(1.4rem,2.6vw,2.2rem)] font-semibold tracking-[-0.03em]">{s.name}</span>
                <span className="hidden text-[15px] text-[var(--muted)] md:block">{s.industry}, {s.style}</span>
                <span className="tnum text-[13px] text-[var(--muted)]">{s.code}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div ref={img} aria-hidden className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[360px] transition-opacity duration-200 lg:block" style={{ opacity: hover === null ? 0 : 1 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        {hover !== null && <img src={live[hover].shots.desktop} alt="" className="w-full rounded-[4px] shadow-[0_30px_60px_-20px_rgba(14,14,12,.5)]" />}
      </div>
    </section>
  );
}
