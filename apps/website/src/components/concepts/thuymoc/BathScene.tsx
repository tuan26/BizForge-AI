"use client";
/**
 * L2 storytelling for Thuỷ Mộc: a pinned, top-down wooden tub that lives through one 90-minute ritual as you scroll.
 * Water tints as herbs steep, leaves fall and drift, ripples spread, steam rises, hot stones arrive, tea is poured; the minute counter and text follow.
 * Reduced motion: four static steps.
 */
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";

export const STEPS = [
  { m: "0′", t: "Ngâm chân", s: "Nước gừng và sả ấm 40 độ. Người làm hỏi bạn ngủ có ngon không, rồi mới bắt đầu." },
  { m: "20′", t: "Bồn lá", s: "Lá bưởi, hương nhu, sả, vỏ quế nấu từ sáng sớm. Nước ngả màu hổ phách sau mười phút." },
  { m: "50′", t: "Đá nóng", s: "Ba viên đá suối hơ ấm đặt dọc vai và lưng, dầu dừa ủ quế, không ép, không đau." },
  { m: "80′", t: "Trà và nghỉ", s: "Trà gừng mật ong bên hồ sen. Không ai giục, không có nhạc dạy thiền." },
];
const LEAVES = [
  { x: 380, y: 400, r: 20, d: 0.12 }, { x: 600, y: 360, r: -40, d: 0.16 }, { x: 520, y: 600, r: 70, d: 0.2 },
  { x: 340, y: 590, r: 130, d: 0.24 }, { x: 650, y: 540, r: -110, d: 0.28 }, { x: 470, y: 300, r: 200, d: 0.31 }, { x: 430, y: 690, r: -20, d: 0.34 },
];
const LEAF = "M0 -52C34 -30 34 30 0 52C-34 30 -34 -30 0 -52z";

function Leaf({ p, x, y, r, d, i }: { p: MotionValue<number>; x: number; y: number; r: number; d: number; i: number }) {
  const o = useTransform(p, [d, d + 0.04, 0.9, 1], [0, 1, 1, 0.85]);
  const s = useTransform(p, [d, d + 0.05], [1.9, 1]);
  const rot = useTransform(p, [d, 1], [r - 30, r + 60 + i * 8]);
  const dx = useTransform(p, [d, 1], [0, (i % 2 ? 1 : -1) * 26]);
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g style={{ opacity: o, x: dx }}>
        <motion.g style={{ rotate: rot, scale: s }}>
          <path d={LEAF} fill={i % 3 === 0 ? "#6E8B5B" : i % 3 === 1 ? "#4F6B45" : "#8FA36B"} />
          <path d="M0 -48V48M0 -18l14 -12M0 6l16 -12M0 -6l-14 -12M0 18l-16 -12" stroke="#2F4229" strokeOpacity=".4" strokeWidth="2" fill="none" />
        </motion.g>
      </motion.g>
    </g>
  );
}
function Ripple({ p, a, b }: { p: MotionValue<number>; a: number; b: number }) {
  const r = useTransform(p, [a, b], [20, 260]), o = useTransform(p, [a, a + 0.02, b], [0, 0.55, 0]);
  return <motion.circle cx="500" cy="500" r={r} fill="none" stroke="#fff" strokeWidth="3" style={{ opacity: o }} />;
}
function Steam({ p, x, k }: { p: MotionValue<number>; x: number; k: number }) {
  const y = useTransform(p, [0.3, 0.75], [560 - k * 30, 120 - k * 40]), o = useTransform(p, [0.3, 0.42, 0.66, 0.78], [0, 0.6, 0.45, 0]);
  return <motion.ellipse cx={x} cy={y} rx={60 + k * 14} ry={26 + k * 6} fill="#fff" style={{ opacity: o, filter: "blur(18px)" }} />;
}
function Stone({ p, x, y, rx, k }: { p: MotionValue<number>; x: number; y: number; rx: number; k: number }) {
  const o = useTransform(p, [0.5 + k * 0.03, 0.55 + k * 0.03], [0, 1]), dy = useTransform(p, [0.5 + k * 0.03, 0.56 + k * 0.03], [-60, 0]);
  return (
    <motion.g style={{ opacity: o, y: dy }}>
      <ellipse cx={x + 6} cy={y + 10} rx={rx} ry={rx * 0.62} fill="#000" opacity=".18" style={{ filter: "blur(6px)" }} />
      <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.62} fill="#2E302D" /><ellipse cx={x - rx * 0.3} cy={y - rx * 0.2} rx={rx * 0.35} ry={rx * 0.16} fill="#fff" opacity=".12" />
    </motion.g>
  );
}

export function BathScene({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLElement>(null), { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bg = useTransform(p, [0, 0.35, 0.7, 0.84, 0.9], ["#E9E3D4", "#DCD3BC", "#C9B79A", "#C9B79A", "#2B2A24"]);
  const ink = useTransform(p, [0.85, 0.88], ["#1F2A24", "#EFE9DD"]);
  const water = useTransform(p, [0, 0.12, 0.45, 1], ["#C9D8CF", "#C9D8CF", "#C7A869", "#9C7A3E"]);
  const shine = useTransform(p, [0, 1], [0, 140]);
  const cupO = useTransform(p, [0.78, 0.86], [0, 1]), cupX = useTransform(p, [0.78, 0.86], [80, 0]);
  const tub = useTransform(p, [0, 1], [-8, 14]);
  const minutes = useTransform(p, (v) => `${Math.min(90, Math.max(0, Math.round(v * 90)))}`);
  const [i, setI] = useState(0);
  useMotionValueEvent(p, "change", (v) => setI(v < 0.2 ? 0 : v < 0.5 ? 1 : v < 0.8 ? 2 : 3));
  if (reduce) return (
    <section id="chin-muoi-phut" className="px-5 py-20 md:px-12" style={{ background: "#DCD3BC" }}>
      <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] [font-family:var(--f-tm-r)]">Chín mươi phút ở Thuỷ Mộc</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-4">{STEPS.map((d) => <li key={d.m}><span className="text-[44px] italic [font-family:var(--f-tm-r)]">{d.m}</span><h3 className="mt-1 text-[20px] font-semibold">{d.t}</h3><p className="mt-2 text-[16px] leading-relaxed">{d.s}</p></li>)}</ol>
    </section>
  );
  return (
    <section id="chin-muoi-phut" ref={ref} aria-label="Chín mươi phút ở Thuỷ Mộc" className="relative h-[460svh]">
      <motion.div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden md:flex-row md:items-center" style={{ background: bg }}>
        <motion.div className="relative z-10 px-5 pt-[9svh] md:w-[42%] md:px-12 md:pt-0" style={{ color: ink }}>
          <p className="text-[13px] uppercase tracking-[.2em]">Một liệu trình, cuộn để trải qua</p>
          <p className="mt-3 flex items-baseline gap-3 [font-family:var(--f-tm-r)]"><motion.span className="tnum text-[clamp(4.5rem,12vw,10rem)] leading-none">{minutes}</motion.span><span className="text-[28px] italic">/ 90 phút</span></p>
          <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
            <h3 className="mt-4 text-[clamp(1.6rem,3vw,2.4rem)] italic [font-family:var(--f-tm-r)]">{STEPS[i].t}</h3>
            <p className="mt-2 max-w-[26rem] text-[17px] leading-relaxed">{STEPS[i].s}</p>
          </motion.div>
          <ol aria-hidden className="mt-6 flex gap-2">{STEPS.map((s, k) => <li key={s.m} className="h-[3px] w-10 rounded-full transition-colors duration-500" style={{ background: k <= i ? "currentColor" : "rgba(127,127,127,.3)" }} />)}</ol>
        </motion.div>
        <div aria-hidden className="relative flex-1 max-md:-mb-[18svh] max-md:mt-2">
          <motion.svg viewBox="0 0 1000 1000" className="absolute left-1/2 top-1/2 h-[min(92svh,118vw)] w-[min(92svh,118vw)] -translate-x-1/2 -translate-y-1/2" style={{ rotate: tub }}>
            <defs>
              <radialGradient id="tm-wood" cx="50%" cy="45%" r="55%"><stop offset="70%" stopColor="#B07A4F" /><stop offset="100%" stopColor="#7A5034" /></radialGradient>
              <radialGradient id="tm-deep" cx="45%" cy="40%" r="60%"><stop offset="0%" stopColor="#fff" stopOpacity=".28" /><stop offset="100%" stopColor="#000" stopOpacity=".18" /></radialGradient>
              <clipPath id="tm-water"><circle cx="500" cy="500" r="352" /></clipPath>
            </defs>
            <circle cx="520" cy="530" r="440" fill="#000" opacity=".16" style={{ filter: "blur(22px)" }} />
            <circle cx="500" cy="500" r="430" fill="url(#tm-wood)" />
            {Array.from({ length: 28 }, (_, k) => { const a = (k / 28) * Math.PI * 2, q = (n: number) => Math.round(n * 10) / 10; return <line key={k} x1={q(500 + Math.cos(a) * 360)} y1={q(500 + Math.sin(a) * 360)} x2={q(500 + Math.cos(a) * 430)} y2={q(500 + Math.sin(a) * 430)} stroke="#5C3B25" strokeOpacity=".35" strokeWidth="2" />; })}
            <circle cx="500" cy="500" r="395" fill="none" stroke="#3B3B38" strokeWidth="10" /><circle cx="500" cy="500" r="395" fill="none" stroke="#fff" strokeOpacity=".15" strokeWidth="2" />
            <circle cx="500" cy="500" r="358" fill="#8A5E3E" />
            <g clipPath="url(#tm-water)">
              <motion.circle cx="500" cy="500" r="352" style={{ fill: water }} />
              <circle cx="500" cy="500" r="352" fill="url(#tm-deep)" />
              <motion.ellipse cx="420" cy="380" rx="170" ry="40" fill="#fff" opacity=".18" style={{ x: shine, rotate: -24 }} />
              <Ripple p={p} a={0.1} b={0.24} /><Ripple p={p} a={0.18} b={0.32} /><Ripple p={p} a={0.27} b={0.42} /><Ripple p={p} a={0.55} b={0.68} />
              {LEAVES.map((l, k) => <Leaf key={k} p={p} {...l} i={k} />)}
              <Stone p={p} x={430} y={470} rx={58} k={0} /><Stone p={p} x={560} y={430} rx={46} k={1} /><Stone p={p} x={540} y={560} rx={52} k={2} />
            </g>
            {[380, 500, 620].map((x, k) => <Steam key={x} p={p} x={x} k={k} />)}
            <motion.g style={{ opacity: cupO, x: cupX }}>
              <ellipse cx="800" cy="130" rx="78" ry="78" fill="#000" opacity=".2" style={{ filter: "blur(8px)" }} />
              <circle cx="790" cy="120" r="78" fill="#EFE9DD" /><circle cx="790" cy="120" r="58" fill="#B5734E" /><circle cx="773" cy="105" r="16" fill="#fff" opacity=".25" />
            </motion.g>
          </motion.svg>
        </div>
      </motion.div>
    </section>
  );
}
