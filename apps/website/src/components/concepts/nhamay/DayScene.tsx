"use client";
/**
 * L2 storytelling for Nhà Mây: a pinned hillside that lives through one day as you scroll.
 * Sky colour, sun arc, fog drifting off the valley, house window lighting up at night; the clock and text follow.
 * Reduced motion: four static cards.
 */
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";

const DAY = [
  { t: "6:00", s: "Mây tràn qua thung lũng. Cà phê phin trên hiên." },
  { t: "8:00", s: "Bữa sáng: bánh mì nướng, trứng gà vườn, rau cải." },
  { t: "15:00", s: "Đạp xe xuống đồi chè, chủ nhà vẽ đường đi." },
  { t: "19:00", s: "Lẩu gà lá é quanh lò sưởi, đặt trước buổi trưa." },
];
const ST = [0, 0.3, 0.62, 1];

export function DayScene({ reduce, pine, ink, fog }: { reduce: boolean; pine: string; ink: string; fog: string }) {
  const ref = useRef<HTMLElement>(null), { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const sky = useTransform(p, ST, ["#E9D6C6", "#CFE0E6", "#F2D9A6", "#232B45"]), skyLow = useTransform(p, ST, ["#F6E7DA", "#EEF3F1", "#F6E6C7", "#7A5A62"]);
  const bg = useTransform([sky, skyLow] as never, ([a, b]: string[]) => `linear-gradient(${a} 0%, ${b} 70%)`);
  const sunX = useTransform(p, [0, 0.85], ["8%", "86%"]), sunY = useTransform(p, [0, 0.42, 0.85], ["62%", "12%", "70%"]);
  const sunC = useTransform(p, [0, 0.4, 0.8], ["#F6C7A1", "#FFF4D6", "#F08A5D"]), sunO = useTransform(p, [0.8, 0.9], [1, 0]);
  const moonO = useTransform(p, [0.86, 0.96], [0, 1]), stars = useTransform(p, [0.86, 1], [0, 1]);
  const fogX = useTransform(p, [0, 0.4], ["0%", "-60%"]), fogO = useTransform(p, [0, 0.3], [0.95, 0]);
  const hill = useTransform(p, ST, ["#7F9886", "#7F9886", "#8C9A6E", "#2F3B44"]), near = useTransform(p, ST, [pine, pine, "#4B5E3C", "#18222A"]);
  const win = useTransform(p, [0.8, 0.92], ["#F6C7A1", "#FFD27A"]), glow = useTransform(p, [0.82, 0.95], [0, 1]);
  const textC = useTransform(p, [0.8, 0.9], [ink, "#F2EEE8"]);
  const [i, setI] = useState(0);
  useMotionValueEvent(p, "change", (v) => setI(v < 0.2 ? 0 : v < 0.48 ? 1 : v < 0.8 ? 2 : 3));
  if (reduce) return (
    <section id="mot-ngay" className="px-5 py-20 md:px-12" style={{ background: fog }}>
      <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] [font-family:var(--f-nm-r)]">Một ngày ở Nhà Mây</h2>
      <ol className="mt-10 grid gap-6 md:grid-cols-4">{DAY.map((d) => <li key={d.t}><span className="text-[40px] italic [font-family:var(--f-nm-r)]" style={{ color: pine }}>{d.t}</span><p className="mt-3 text-[16px] leading-relaxed">{d.s}</p></li>)}</ol>
    </section>
  );
  return (
    <section id="mot-ngay" ref={ref} aria-label="Một ngày ở Nhà Mây" className="relative h-[420svh]">
      <motion.div className="sticky top-0 h-[100svh] overflow-hidden" style={{ background: bg }}>
        <motion.div aria-hidden className="absolute inset-0" style={{ opacity: stars }}>
          {Array.from({ length: 40 }, (_, k) => <span key={k} className="absolute size-[2px] rounded-full bg-white" style={{ left: `${(k * 37) % 100}%`, top: `${(k * 53) % 45}%`, opacity: 0.4 + ((k * 7) % 6) / 10 }} />)}
        </motion.div>
        <motion.div aria-hidden className="absolute size-[clamp(60px,8vw,120px)] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: sunX, top: sunY, background: sunC, opacity: sunO, boxShadow: "0 0 80px 20px rgba(255,220,170,.45)" }} />
        <motion.div aria-hidden className="absolute right-[14%] top-[14%] size-[clamp(40px,5vw,72px)] rounded-full bg-[#F4F1E6] shadow-[0_0_60px_10px_rgba(244,241,230,.35)]" style={{ opacity: moonO }} />
        <svg aria-hidden viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute bottom-[16%] h-[40%] w-full"><motion.path d="M0 220c160-60 320 40 520 0s380-140 560-80 260 80 360 60v200H0z" style={{ fill: hill }} /></svg>
        <svg aria-hidden viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute -bottom-[4%] h-[38%] w-full">
          <motion.path d="M0 200c240-90 480 20 720-20s480-110 720-30v250H0z" style={{ fill: near }} />
        </svg>
        <svg aria-hidden viewBox="-20 -10 150 125" className="absolute bottom-[13%] left-[66%] w-[clamp(64px,9vw,130px)]"><rect x="0" y="40" width="110" height="70" fill="#E8E2D8" /><path d="M-14 44 55 -6l69 50z" fill="#C98B6B" />
            <motion.rect x="20" y="62" width="22" height="22" style={{ fill: win }} /><motion.circle cx="31" cy="73" r="40" fill="#FFD27A" style={{ opacity: glow, filter: "blur(12px)" }} /><rect x="66" y="62" width="22" height="48" fill="#20262E" /></svg>
        <motion.div aria-hidden className="absolute bottom-[14%] left-0 h-[30%] w-[220%]" style={{ x: fogX, opacity: fogO, background: "radial-gradient(ellipse 18% 50% at 20% 60%, rgba(255,255,255,.9), transparent 70%), radial-gradient(ellipse 22% 45% at 48% 55%, rgba(255,255,255,.85), transparent 70%), radial-gradient(ellipse 20% 50% at 78% 62%, rgba(255,255,255,.9), transparent 70%)" }} />
        <motion.div className="absolute inset-x-5 top-[12svh] md:inset-x-12" style={{ color: textC }}>
          <p className="text-[13px] uppercase tracking-[.18em]">Một ngày ở Nhà Mây</p>
          <div className="mt-2 h-[1.15em] overflow-hidden text-[clamp(4rem,11vw,9rem)] italic leading-[1.15] [font-family:var(--f-nm-r)]">
            <motion.div animate={{ y: `${-i * 1.15}em` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>{DAY.map((d) => <p key={d.t} className="h-[1.15em]">{d.t}</p>)}</motion.div>
          </div>
          <motion.p key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-3 max-w-[24rem] text-[18px] leading-relaxed">{DAY[i].s}</motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
}
