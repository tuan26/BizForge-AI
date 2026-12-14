"use client";
import { useRef } from "react";
import { motion } from "motion/react";
import { all } from "./data";
import { Shot } from "./Shot";

// Desktop positions (% of hero box) and tilt for each sticker.
// Kept outside the centre block (x 22–78%, y 28–72%) so stickers never cover the headline.
const pos = [[2, 8, -8], [80, 6, 6], [81, 50, -5], [3, 52, 7], [57, 77, -3], [25, 78, 4], [30, 0, -4], [53, 0, 5]] as const;

/** Draggable collage of samples around the headline (Motion drag, kept inside the hero). Mobile: swipe row. */
export function Stickers({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={box} className="relative hidden h-[min(88vh,860px)] min-h-[640px] lg:block">
        {all.map((it, i) => (
          <motion.div key={it.key} drag dragConstraints={box} dragElastic={0.15} whileDrag={{ scale: 1.06, rotate: 0, zIndex: 30 }} whileHover={{ scale: 1.03 }}
            initial={{ opacity: 0, scale: 0.8, rotate: pos[i][2] }} animate={{ opacity: 1, scale: 1, rotate: pos[i][2] }} transition={{ delay: 0.15 + i * 0.07, type: "spring", stiffness: 160, damping: 18 }}
            className="absolute w-[17vw] max-w-[280px] cursor-grab touch-none active:cursor-grabbing" style={{ left: `${pos[i][0]}%`, top: `${pos[i][1]}%` }}>
            <Shot it={it} className="pointer-events-none aspect-[4/3] rounded-2xl shadow-[0_24px_50px_-20px_rgba(0,0,0,.35)] ring-1 ring-black/5" />
          </motion.div>
        ))}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">{children}</div>
      </div>
      <div className="lg:hidden">
        <div className="px-5 pt-10">{children}</div>
        <ul className="mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none]">
          {all.map((it, i) => <li key={it.key} className="w-[70vw] shrink-0 snap-center" style={{ rotate: `${pos[i][2] / 2}deg` }}><Shot it={it} className="aspect-[4/3] rounded-2xl shadow-lg" /></li>)}
        </ul>
      </div>
    </>
  );
}
