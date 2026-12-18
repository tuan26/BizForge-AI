"use client";
import { useState } from "react";

/**
 * Before/after slider. "Before" is a typical dated small-business page for the same fictional concept brand, drawn in
 * HTML (no screenshot of any real site, no stock images): generic text, no prices, a hotline instead of booking.
 * "After" is the Lặng concept screenshot. Sizes use container units so the drawing scales with the frame.
 * Keyboard: the range input.
 */
type Old = { brand: string; tag: string; nav: string[]; welcome: string; cat: string; cats: string[]; title: string; body: string; price: string; hotline: string; counter: string };
function OldPage({ o }: { o: Old }) {
  return (
    <div className="flex h-full flex-col bg-white text-[1.55cqw] leading-[1.35] text-[#333]" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
      <div className="flex items-end justify-between bg-[linear-gradient(#2f6fb5,#1d4f8a)] px-[2.5cqw] py-[1.6cqw] text-white">
        <div><p className="text-[3.4cqw] font-bold tracking-wide" style={{ fontFamily: "'Times New Roman', serif" }}>{o.brand}</p><p className="text-[1.4cqw] italic opacity-90">{o.tag}</p></div>
        <p className="font-bold text-[#ffe14d]">{o.hotline}</p>
      </div>
      <div className="flex gap-[2.2cqw] border-b-[0.3cqw] border-[#c00] bg-[#e9eef5] px-[2.5cqw] py-[0.8cqw] text-[1.5cqw] font-bold text-[#1d4f8a] underline">{o.nav.map((n) => <span key={n}>{n}</span>)}</div>
      <p className="bg-[#fff7c2] px-[2.5cqw] py-[0.6cqw] text-[1.45cqw] font-bold text-[#c00]">★ {o.welcome} ★</p>
      <div className="flex min-h-0 flex-1 gap-[2cqw] px-[2.5cqw] py-[1.8cqw]">
        <div className="w-[24%] shrink-0 border border-[#9db3d0]">
          <p className="bg-[#1d4f8a] px-[1cqw] py-[0.5cqw] font-bold text-white">{o.cat}</p>
          <ul className="px-[1cqw] py-[0.6cqw]">{o.cats.map((c) => <li key={c} className="border-b border-dotted border-[#9db3d0] py-[0.55cqw] text-[#1d4f8a]">» {c}</li>)}</ul>
        </div>
        <div className="min-w-0 flex-1">
          <p className="border-b-[0.25cqw] border-[#1d4f8a] pb-[0.4cqw] font-bold text-[#1d4f8a]">{o.title}</p>
          <p className="mt-[1cqw] text-justify">{o.body}</p>
          <div className="mt-[1.4cqw] grid grid-cols-3 gap-[1.2cqw]">
            {o.cats.slice(0, 3).map((c) => (
              <div key={c} className="border border-[#ccc] p-[0.6cqw] text-center">
                <div className="aspect-[4/3] bg-[repeating-linear-gradient(45deg,#e4e4e4_0_0.8cqw,#efefef_0.8cqw_1.6cqw)]" />
                <p className="mt-[0.5cqw] font-bold text-[#1d4f8a]">{c}</p>
                <p className="font-bold text-[#c00]">{o.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="bg-[#1d4f8a] px-[2.5cqw] py-[0.8cqw] text-[1.3cqw] text-white/85">© {o.brand} · {o.counter}</p>
    </div>
  );
}

export function Compare({ after, alt, t }: { after: string; alt: string; t: { before: string; after: string; drag: string; beforeT: string; afterT: string; old: Old } }) {
  const [v, setV] = useState(50);
  return (
    <figure>
      <div className="@container relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[var(--paper-2)] ring-1 ring-[var(--line)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-top" />
        <div aria-hidden className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}><OldPage o={t.old} /></div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--or)]" style={{ left: `${v}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[13px] font-semibold shadow ring-1 ring-[var(--line-2)]">↔</span>
        </div>
        <span className="absolute bottom-2 left-2 rounded-full bg-[var(--ink)] px-2 py-0.5 text-[11px] font-medium text-white sm:bottom-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[12.5px]">{t.before}</span>
        <span className="absolute bottom-2 right-2 rounded-full bg-[var(--ink)] px-2 py-0.5 text-[11px] font-medium text-white sm:bottom-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-[12.5px]">{t.after}</span>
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
