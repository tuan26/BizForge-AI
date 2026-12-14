"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { all } from "./data";
import { Shot } from "./Shot";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** GSAP ScrollTrigger: vertical scroll drives a pinned horizontal gallery (desktop, motion allowed only). */
export function HorizontalGallery() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const t = track.current!;
      gsap.to(t, { x: () => -(t.scrollWidth - innerWidth), ease: "none",
        scrollTrigger: { trigger: wrap.current, pin: true, scrub: 0.6, end: () => "+=" + (t.scrollWidth - innerWidth), invalidateOnRefresh: true } });
    });
    return () => mm.revert();
  }, { scope: wrap });
  return (
    <div ref={wrap} className="overflow-hidden">
      <ul ref={track} className="flex flex-col gap-6 px-5 py-10 lg:h-dvh lg:w-max lg:flex-row lg:items-center lg:gap-8 lg:px-[6vw] lg:py-0">
        {all.map((it, i) => (
          <li key={it.key} className="relative flex shrink-0 flex-col justify-between overflow-hidden rounded-[28px] p-6 lg:h-[76vh] lg:w-[min(72vw,1100px)] lg:p-10" style={{ background: it.bg, color: it.ink }}>
            <div className="flex items-start justify-between">
              <span className="text-[clamp(4rem,10vw,9rem)] font-medium leading-[0.8] tracking-[-0.06em]">{String(i + 1).padStart(2, "0")}</span>
              <div className="text-right text-[14px]"><p className="text-[22px] font-medium">{it.name}</p><p className="opacity-70">{it.industry} · {it.style} · {it.level}</p></div>
            </div>
            <Shot it={it} className="mt-6 aspect-[16/9] rounded-2xl ring-1 ring-black/10 lg:mt-0 lg:aspect-auto lg:h-[56%] lg:w-[78%] lg:self-end" />
          </li>
        ))}
      </ul>
    </div>
  );
}
