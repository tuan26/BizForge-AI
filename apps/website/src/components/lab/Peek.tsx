"use client";
import { useEffect, useRef } from "react";
import { Mark } from "@/components/v3/Logo";
/** Mascot micro-interaction: the squirrel turns toward the pointer (disabled for reduced motion / touch). */
export function Peek({ className = "size-14" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current; if (!el) return;
        const r = el.getBoundingClientRect(); const dx = e.clientX - (r.left + r.width / 2); const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `rotate(${Math.max(-14, Math.min(14, dx / 40))}deg) translateY(${Math.max(-4, Math.min(4, dy / 80))}px) scaleX(${dx < -40 ? -1 : 1})`;
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return <span ref={ref} className="inline-block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]"><Mark className={className} /></span>;
}
