"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { featured as live } from "@/content/showroom";
import { Frame } from "./Frame";
import { IconOpen } from "./icons";

const ease = [0.16, 1, 0.3, 1] as const;
/** Hero = the showroom itself: real running samples cycle in a large frame. Pauses on hover/focus; no autoplay for reduced motion. */
export function HeroReel() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (reduce || hold) return;
    const t = setTimeout(() => setI((n) => (n + 1) % live.length), 5200);
    return () => clearTimeout(t);
  }, [i, hold, reduce]);
  const s = live[i];
  return (
    <div onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <motion.div initial={reduce ? false : { clipPath: "inset(18% 6% 0% 6% round 16px)", y: 40, opacity: 0 }} animate={{ clipPath: "inset(0% 0% 0% 0% round 0px)", y: 0, opacity: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.15 }} className="relative">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.a key={s.slug} href={s.href} target="_blank" rel="noopener" aria-label={`Mở website concept ${s.name}`} className="block"
            initial={reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(8px)", scale: 0.985 }} animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(6px)" }} transition={{ duration: 0.7, ease }}>
            <Frame s={s} priority />
          </motion.a>
        </AnimatePresence>
      </motion.div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <div role="tablist" aria-label="Mẫu website" className="flex gap-1 rounded-full bg-[#F3F3F0] p-1">
          {live.map((x, n) => (
            <button key={x.slug} role="tab" aria-selected={n === i} onClick={() => setI(n)}
              className={`relative rounded-full px-4 py-2 text-[14px] transition-colors ${n === i ? "text-white" : "text-[#5E5E58] hover:text-[#0E0E0C]"}`}>
              {n === i && <motion.span layoutId="reel-pill" className="absolute inset-0 rounded-full bg-[#0E0E0C]" transition={{ duration: 0.45, ease }} />}
              <span className="relative">{x.name}</span>
            </button>
          ))}
        </div>
        <p className="text-[14px] text-[#5E5E58]"><span className="text-[#0E0E0C]">{s.industry}</span>, {s.style}. Thương hiệu giả định (Concept).</p>
        <a href={s.href} target="_blank" rel="noopener" className="ml-auto inline-flex items-center gap-1.5 text-[14px] font-medium text-[#0E0E0C] underline decoration-[#FF5B1F] decoration-2 underline-offset-[6px]">Mở bản chạy thật<IconOpen /></a>
      </div>
    </div>
  );
}
