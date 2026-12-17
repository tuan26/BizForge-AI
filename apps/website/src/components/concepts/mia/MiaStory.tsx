"use client";
/**
 * L2 storytelling for Mía Mía: "từ cây mía đến chai" pinned scene (canes slide in and get pressed, the bottle fills with scroll,
 * the cap drops on at the end, the clock rolls), then a horizontal flavour track whose background colour follows the scroll.
 * Reduced motion: the scene shows its final state and the track becomes a plain list.
 */
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { Bottle } from "./Bottle";

const STEPS = [
  { t: "05:00", h: "chặt mía lau", d: "Mía lau Long An, chặt lúc trời còn tối để giữ ngọt." },
  { t: "05:40", h: "cạo vỏ, rửa ba lần", d: "Cạo sạch vỏ, rửa nước lọc, để ráo trên giá inox." },
  { t: "06:10", h: "ép lạnh", d: "Ép chậm, không gia nhiệt, không thêm đường." },
  { t: "06:30", h: "lọc hai lần", d: "Lọc qua lưới mịn để nước trong, giữ vị mía." },
  { t: "06:45", h: "đóng chai, ướp đá", d: "Chai thuỷ tinh 330ml, uống trong ngày." },
];
type F = { id: string; name: string; note: string; bg: string; ink: string; label: string; liquid: string };

function Cane({ p, side, i }: { p: MotionValue<number>; side: -1 | 1; i: number }) {
  const x = useTransform(p, [0, 0.18, 0.36, 0.48], [`${side * 60}vw`, `${side * (14 + i * 5)}vw`, `${side * (8 + i * 3)}vw`, `${side * 2}vw`]);
  const sx = useTransform(p, [0.36, 0.48], [1, 0.15]), o = useTransform(p, [0.44, 0.5], [1, 0]);
  return (
    <motion.div aria-hidden style={{ x, scaleX: sx, opacity: o, rotate: side * (6 + i * 4) }} className="absolute left-1/2 top-[18%] h-[64%] w-[22px] -translate-x-1/2 md:w-[30px]">
      <div className="h-full w-full rounded-full bg-[repeating-linear-gradient(180deg,#7DA43A_0_88px,#4E6B22_88px_94px)] shadow-[inset_-6px_0_0_rgba(0,0,0,.15)]" />
    </motion.div>
  );
}

export function MiaStory({ f, reduce }: { f: F; reduce: boolean }) {
  const ref = useRef<HTMLElement>(null), { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [lv, setLv] = useState(reduce ? 1 : 0), [cap, setCap] = useState(reduce ? 0 : 1), [step, setStep] = useState(reduce ? STEPS.length - 1 : 0);
  useMotionValueEvent(p, "change", (v) => {
    if (reduce) return;
    setLv(Math.min(1, Math.max(0, (v - 0.46) / 0.36))); setCap(1 - Math.min(1, Math.max(0, (v - 0.86) / 0.08)));
    setStep(Math.min(STEPS.length - 1, Math.floor(v * STEPS.length * 0.999)));
  });
  const bottleY = useTransform(p, [0, 0.42, 0.5], reduce ? [0, 0, 0] : [120, 120, 0]), bottleO = useTransform(p, [0.38, 0.48], reduce ? [1, 1] : [0, 1]);
  const roll = useTransform(p, (v) => `${-Math.min(STEPS.length - 1, Math.floor(v * STEPS.length * 0.999)) * 1.1}em`);
  const s = STEPS[step];
  return (
    <section ref={ref} aria-label="Từ cây mía đến chai" className={reduce ? "relative" : "relative h-[420svh]"}>
      <div className={reduce ? "relative h-[100svh] overflow-hidden" : "sticky top-0 h-[100svh] overflow-hidden"}>
        {!reduce && [0, 1, 2].map((i) => <Cane key={`l${i}`} p={p} side={-1} i={i} />)}
        {!reduce && [0, 1, 2].map((i) => <Cane key={`r${i}`} p={p} side={1} i={i} />)}
        <motion.div style={{ y: bottleY, opacity: bottleO }} className="absolute left-1/2 top-[14%] w-[min(34vw,210px)] -translate-x-1/2 drop-shadow-[0_40px_40px_rgba(0,0,0,.25)] md:top-[12%]">
          <Bottle label={f.label} ink={f.ink} liquid={f.liquid} level={lv} cap={cap} className="w-full" />
        </motion.div>
        <div className="absolute inset-x-5 bottom-[7svh] flex flex-col gap-3 md:inset-x-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-extrabold uppercase tracking-[0.2em]">Một buổi sáng ở xưởng</p>
            <div className="mt-1 h-[1.1em] overflow-hidden text-[clamp(3.4rem,10vw,8.5rem)] font-black leading-[1.1] tracking-[-0.06em] tabular-nums [font-family:var(--f-mia-d)]">
              <motion.div style={{ y: reduce ? 0 : roll }} transition={{ type: "spring" }}>{STEPS.map((x) => <p key={x.t} className="h-[1.1em]">{x.t}</p>)}</motion.div>
            </div>
          </div>
          <div className="max-w-[24rem] md:text-right">
            <motion.h3 key={s.h} initial={reduce ? false : { y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.45 }} className="text-[clamp(1.8rem,3.4vw,3rem)] font-black lowercase leading-none tracking-[-0.05em] [font-family:var(--f-mia-d)]">{s.h}</motion.h3>
            <motion.p key={s.d} initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, delay: 0.08 }} className="mt-2 text-[16px] font-semibold md:text-[17px]">{s.d}</motion.p>
            <div aria-hidden className="mt-4 flex gap-1.5 md:justify-end">{STEPS.map((x, i) => <span key={x.t} className={`h-1.5 rounded-full bg-current transition-all ${i === step ? "w-8" : "w-3 opacity-30"}`} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Panel({ x, i, n, p }: { x: F; i: number; n: number; p: MotionValue<number> }) {
  const c = i / (n - 1), r = useTransform(p, [c - 0.5, c, c + 0.5], [-14, 0, 14]), sc = useTransform(p, [c - 0.4, c, c + 0.4], [0.82, 1, 0.82]);
  return (
    <div className="flex h-full w-[100vw] shrink-0 flex-col items-center justify-center gap-6 px-6 md:flex-row md:gap-16" style={{ color: x.ink }}>
      <motion.div style={{ rotate: r, scale: sc }} className="w-[min(36vw,230px)] drop-shadow-[0_40px_40px_rgba(0,0,0,.25)]"><Bottle label={x.label} ink={x.ink} liquid={x.liquid} className="w-full" /></motion.div>
      <div className="max-w-[26rem] text-center md:text-left">
        <p className="text-[13px] font-extrabold uppercase tracking-[0.2em]">Vị {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>
        <h3 className="mt-2 text-[clamp(3rem,9vw,8rem)] font-black lowercase leading-[0.85] tracking-[-0.07em] [font-family:var(--f-mia-d)]">{x.name}</h3>
        <p className="mt-4 text-[18px] font-bold">{x.note}</p>
      </div>
    </div>
  );
}

export function FlavorTrack({ flavors, reduce }: { flavors: F[]; reduce: boolean }) {
  const ref = useRef<HTMLElement>(null), { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = flavors.length, stops = flavors.map((_, i) => i / (n - 1));
  const x = useTransform(p, [0, 1], ["0vw", `-${(n - 1) * 100}vw`]), bg = useTransform(p, stops, flavors.map((f) => f.bg));
  if (reduce) return null;
  return (
    <section ref={ref} aria-label="Ba vị" className="relative" style={{ height: `${n * 100}svh` }}>
      <motion.div style={{ backgroundColor: bg }} className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ x }} className="flex h-full">{flavors.map((f, i) => <Panel key={f.id} x={f} i={i} n={n} p={p} />)}</motion.div>
      </motion.div>
    </section>
  );
}
