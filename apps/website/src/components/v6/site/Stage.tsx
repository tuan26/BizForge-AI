"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { animate, useMotionValue, useReducedMotion } from "motion/react";
import { heroReel, type Sample } from "@/content/showroom";
import { registerInterest } from "@/components/v4/interest";
import { IconOpen } from "@/components/v4/icons";
import { fmt, tr, type V6Dict } from "@/i18n/v6/util";

/**
 * Hero A+C: running samples on a concave CSS-3D wall around the visitor (A: depth, parallax) that the visitor
 * drives directly: drag, arrows, keys or industry chips (C: interactive showroom). CSS 3D instead of WebGL keeps
 * the first paint to one <img> (LCP) and the JS small. Only items near the front are visible, so it scales to any catalog size.
 */
const STEP = 40; // degrees between neighbours
const wrap = (d: number, n: number) => ((((d + n / 2) % n) + n) % n) - n / 2;
const place = (d: number) => {
  const a = Math.abs(d);
  return {
    transform: `translate(-50%,-50%) rotateY(${(d * STEP).toFixed(3)}deg) translateZ(calc(var(--w) * -1.45)) scale(${(1 - Math.min(1, a) * 0.06).toFixed(4)})`,
    opacity: a > 2.2 ? 0 : a > 1.6 ? (2.2 - a) / 0.6 : 1,
    visibility: (a > 2.2 ? "hidden" : "visible") as "hidden" | "visible",
    // Far-away cards leave layout entirely: with 10 samples their 3D boxes otherwise widen the page on phones.
    display: a > 2.6 ? "none" : "block",
    zIndex: String(100 - Math.round(a * 10)),
    dim: Math.min(0.42, a * 0.3),
  };
};

export function StageV6({ items = heroReel, l, t }: { items?: Sample[]; l: string; t: Pick<V6Dict, "stage" | "vocab" | "showroom"> }) {
  const T = t.stage, L = (x: string) => tr(t, x);
  const n = items.length;
  const reduce = useReducedMotion();
  const pos = useMotionValue(0);
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const [touched, setTouched] = useState(false);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const dims = useRef<(HTMLDivElement | null)[]>([]);
  const ring = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; p: number; moved: boolean } | null>(null);

  useEffect(() => pos.on("change", (p) => {
    refs.current.forEach((el, i) => { if (!el) return; const s = place(wrap(i - p, n)); el.style.transform = s.transform; el.style.opacity = String(s.opacity); el.style.visibility = s.visibility; el.style.display = s.display; el.style.zIndex = s.zIndex; const v = dims.current[i]; if (v) v.style.opacity = String(s.dim); });
    setActive(((Math.round(p) % n) + n) % n);
  }), [pos, n]);

  const go = useCallback((to: number) => {
    const cur = pos.get(); const target = cur + wrap(to - cur, n);
    animate(pos, Math.round(target), reduce ? { duration: 0 } : { type: "spring", stiffness: 110, damping: 24, mass: 1 });
  }, [pos, n, reduce]);

  // Auto-advance until the visitor takes over. Never for reduced motion.
  useEffect(() => {
    if (reduce || hold || touched) return;
    const t = setTimeout(() => go(Math.round(pos.get()) + 1), 5200);
    return () => clearTimeout(t);
  }, [active, hold, touched, reduce, go, pos]);

  // Pointer parallax: the whole wall tilts a little toward the cursor.
  useEffect(() => {
    if (reduce || !matchMedia("(pointer:fine)").matches) return;
    let raf = 0;
    const on = (e: PointerEvent) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      if (!ring.current) return; const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      ring.current.style.transform = `rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
    }); };
    addEventListener("pointermove", on); return () => { removeEventListener("pointermove", on); cancelAnimationFrame(raf); };
  }, [reduce]);

  const down = (e: React.PointerEvent) => { if (e.button !== 0) return; drag.current = { x: e.clientX, p: pos.get(), moved: false }; setTouched(true); };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return; const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6 && !d.moved) { d.moved = true; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }
    if (d.moved) pos.set(d.p - dx / Math.max(260, (e.currentTarget as HTMLElement).clientWidth * 0.45));
  };
  const up = () => { const d = drag.current; drag.current = null; if (d?.moved) go(Math.round(pos.get())); };

  // Small screens show the industry chips in one swipeable row: keep the current one in view (horizontal only, never moves the page).
  useEffect(() => {
    const row = chips.current; const on = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !on || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const industries = [...new Map(items.map((s, i) => [s.industry, i])).entries()];
  const s = items[active];
  return (
    <div onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <div role="region" aria-roledescription="carousel" aria-label={T.region} tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { setTouched(true); go(active + 1); } if (e.key === "ArrowLeft") { setTouched(true); go(active - 1); } }}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        className="relative h-[calc(var(--w)*0.78)] cursor-grab touch-pan-y select-none overflow-x-clip [--w:min(84vw,900px)] active:cursor-grabbing md:h-[calc(var(--w)*0.74)]"
        style={{ perspective: "calc(var(--w) * 1.9)" }}>
        <div ref={ring} className="absolute inset-0 transition-transform duration-700 ease-out [transform-style:preserve-3d]">
          <div className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]" style={{ transform: "translateZ(calc(var(--w) * 1.45))" }}>
            {items.map((x, i) => (
              <div key={x.code} ref={(el) => { refs.current[i] = el; }} style={place(wrap(i, n))} aria-hidden={i !== active}
                className="absolute left-0 top-0 w-[var(--w)] [transform-style:preserve-3d] [backface-visibility:hidden]">
                <div className="relative overflow-hidden rounded-[10px] bg-white shadow-[0_50px_90px_-40px_rgba(14,14,12,.5),0_2px_8px_-2px_rgba(14,14,12,.12)] ring-1 ring-black/[.06]">
                  <div ref={(el) => { dims.current[i] = el; }} aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-white" style={{ opacity: Math.min(0.42, Math.abs(wrap(i, n)) * 0.3) }} />
                  <div className="flex items-center gap-1.5 border-b border-[#EEEDE8] px-3 py-2" aria-hidden>{[0, 1, 2].map((d) => <i key={d} className="size-[7px] rounded-full bg-[#DEDDD7]" />)}<span className="ml-3 truncate text-[11px] text-[#6B6B65]">{x.name.toLowerCase().replace(/\s+/g, "")}.concept</span></div>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static preview export, pre-sized webp */}
                  <img src={x.shots.desktop} alt={i === active ? fmt(T.alt, { name: x.name, industry: L(x.industry) }) : ""} draggable={false}
                    className="aspect-[16/10] w-full object-cover object-top" loading={i < 2 || i === n - 1 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" />
                </div>
                <div className={`absolute -bottom-[6%] right-[-3%] w-[21%] overflow-hidden rounded-[16px] bg-[#0E0E0C] p-[4px] shadow-[0_30px_50px_-20px_rgba(14,14,12,.6)] transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`} style={{ transform: "translateZ(70px)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
                  <img src={x.shots.mobile} alt="" draggable={false} className="aspect-[520/1125] w-full rounded-[12px] object-cover object-top" loading="lazy" decoding="async" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1440px] flex-col gap-6 px-5 md:px-10 lg:flex-row lg:items-end lg:justify-between">
        <div aria-live="polite">
          <p className="idx">{s.code} · {L(s.industry)} · {t.showroom.badge[s.kind]}</p>
          <p className="h-sub mt-1 !text-[clamp(1.6rem,2.6vw,2.25rem)]">{s.name}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={s.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#2a2a27]">{T.open}<IconOpen /></a>
            <a href={`/${l}/v6/mau/${s.code}`} className="rounded-full px-5 py-3 text-[15px] font-medium ring-1 ring-[var(--line-2)] transition-colors hover:bg-[var(--paper-2)]">{T.detail}</a>
            <button type="button" onClick={() => registerInterest(s.name)} className="rounded-full px-5 py-3 text-[15px] font-medium underline decoration-[var(--or)] decoration-2 underline-offset-[6px] hover:decoration-[var(--ink)]">{T.similar}</button>
          </div>
        </div>
        <div className="flex flex-col gap-3 lg:items-end">
          <div ref={chips} className="relative -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:-mx-10 md:px-10 lg:mx-0 lg:flex-wrap lg:justify-end lg:overflow-visible lg:px-0 lg:pb-0" role="group" aria-label={T.industries}>
            {industries.map(([ind, i]) => (
              <button key={ind} type="button" aria-pressed={s.industry === ind} onClick={() => { setTouched(true); go(i); }}
                className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 text-[14px] transition-colors ${s.industry === ind ? "bg-[var(--or)] text-[var(--ink)]" : "bg-[var(--paper-2)] text-[var(--ink-2)] hover:bg-[var(--line)]"}`}>{L(ind)}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="mr-2 text-[14px] text-[var(--muted)]"><span className="tnum">{active + 1} / {n}</span><span className="hidden sm:inline"> · {T.hint}</span></span>
            {[[T.prev, -1, "m15 6-6 6 6 6"], [T.next, 1, "m9 6 6 6-6 6"]].map(([t, d, p]) => (
              <button key={t as string} type="button" onClick={() => { setTouched(true); go(active + (d as number)); }} className="grid size-12 place-items-center rounded-full ring-1 ring-[var(--line-2)] transition-colors hover:bg-[var(--ink)] hover:text-white">
                <span className="sr-only">{t}</span><svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-[1.8]"><path d={p as string} /></svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
