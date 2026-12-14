"use client";
import { useRef, useState } from "react";
import { all, type Item } from "./data";
import { Shot } from "./Shot";
/** Studio-style index: numbered rows; hovering shows a floating preview that follows the pointer (desktop). */
export function IndexList({ accent }: { accent: string }) {
  const [hover, setHover] = useState<Item | null>(null);
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className="relative" onPointerMove={(e) => { if (box.current) box.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`; }} onPointerLeave={() => setHover(null)}>
      <ol className="border-t border-[#DCD9D0]">
        {all.map((it, i) => (
          <li key={it.key} onPointerEnter={() => setHover(it)}>
            <a href={it.href ?? "#"} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-[#DCD9D0] py-6 md:grid-cols-[4rem_1.2fr_1fr_1fr_6rem]">
              <span className="text-[13px] text-[#8C877C] tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[clamp(1.6rem,3vw,2.6rem)] font-light leading-none tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2 [font-family:var(--f-nsd)]">{it.name}</span>
              <span className="hidden text-[14px] text-[#6B675E] md:block">{it.industry}</span>
              <span className="hidden text-[14px] text-[#6B675E] md:block">{it.style}</span>
              <span className="text-right text-[13px]" style={{ color: it.href ? accent : "#8C877C" }}>{it.href ? "Mở thử ↗" : "Sắp có"}</span>
            </a>
          </li>
        ))}
      </ol>
      <div ref={box} aria-hidden className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[340px] transition-opacity duration-300 lg:block" style={{ opacity: hover ? 1 : 0 }}>
        {hover && <Shot it={hover} className="aspect-[16/10] rounded-lg shadow-2xl" />}
      </div>
    </div>
  );
}
