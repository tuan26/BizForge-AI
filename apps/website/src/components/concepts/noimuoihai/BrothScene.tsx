"use client";
/**
 * L2 storytelling for Nồi Mười Hai: a pinned cut-away stockpot that lives through one 12-hour night as you scroll.
 * Bones sink, foam is skimmed and the broth clears, charred ginger and onion drop in, spices steep and darken it,
 * then the pot lifts away and the first bowl of the morning rises with steam. Clock and text follow.
 * Reduced motion: five static steps.
 */
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";

export const NIGHT = [
  { h: "18:00", t: "Bắt bếp", s: "Xương ống và xương sườn bò chần qua, rửa lại bằng nước lạnh rồi mới vào nồi." },
  { h: "20:00", t: "Hớt bọt", s: "Hai tiếng đầu, mười lăm phút hớt bọt một lần. Nước trong là từ đây." },
  { h: "23:00", t: "Gừng, hành nướng than", s: "Nướng đến cháy vỏ, cạo sạch, thả vào nồi. Lửa hạ nhỏ, chỉ lăn tăn." },
  { h: "03:00", t: "Hồi, quế, thảo quả", s: "Rang khô, cho vào túi vải, ngâm ba tiếng cuối rồi vớt ra để không đắng." },
  { h: "06:00", t: "Mở cửa", s: "Tô đầu tiên ra lúc sáu giờ. Hết nồi là nghỉ, thường trước một giờ chiều." },
];
const CUT = [0.18, 0.38, 0.58, 0.8];
const BONES = [{ x: 330, y: 700, r: -12, d: 0.02 }, { x: 520, y: 735, r: 8, d: 0.05 }, { x: 650, y: 690, r: 24, d: 0.08 }, { x: 430, y: 760, r: -30, d: 0.11 }];
const AROMA = [
  { x: 360, y: 560, d: 0.4, k: "g" }, { x: 600, y: 600, d: 0.43, k: "o" }, { x: 480, y: 520, d: 0.46, k: "g" }, { x: 660, y: 540, d: 0.49, k: "o" },
  { x: 410, y: 470, d: 0.6, k: "s" }, { x: 560, y: 450, d: 0.63, k: "c" }, { x: 630, y: 480, d: 0.66, k: "s" }, { x: 340, y: 500, d: 0.69, k: "c" },
] as const;
const STAR = Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * Math.PI * 2, r = k % 2 ? 9 : 26; return `${Math.round(Math.cos(a) * r)},${Math.round(Math.sin(a) * r)}`; }).join(" ");

function Drop({ p, d, x, y, children }: { p: MotionValue<number>; d: number; x: number; y: number; children: React.ReactNode }) {
  const ty = useTransform(p, [d, d + 0.05], [-y - 80, 0]), o = useTransform(p, [d, d + 0.01], [0, 1]), rot = useTransform(p, [d, 1], [0, 40]);
  return <g transform={`translate(${x} ${y})`}><motion.g style={{ y: ty, opacity: o, rotate: rot }}>{children}</motion.g></g>;
}
function Bubble({ p, x, k }: { p: MotionValue<number>; x: number; k: number }) {
  const cy = useTransform(p, (v) => 800 - ((v * (2600 + k * 700) + k * 90) % 430)), o = useTransform(p, [0, 0.8, 0.84], [0.55, 0.55, 0]);
  return <motion.circle cx={x} cy={cy} r={5 + (k % 3) * 3} fill="#fff" style={{ opacity: o }} />;
}
function Flame({ x, s }: { x: number; s: number }) {
  return <motion.path d={`M${x} 905c-22-20-26-46-4-74 4 22 16 20 18 4 20 24 22 52-14 70z`} fill="#E8742F" style={{ originY: 1 }} animate={{ scaleY: [1, s, 1] }} transition={{ duration: 0.9 + s * 0.3, repeat: Infinity, ease: "easeInOut" }} />;
}

export function BrothScene({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLElement>(null), { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bg = useTransform(p, [0, 0.6, 0.86, 0.92], ["#1E1410", "#140D0A", "#2A1A12", "#F4ECDD"]);
  const ink = useTransform(p, [0.88, 0.9], ["#F4ECDD", "#24170F"]);
  const broth = useTransform(p, [0, 0.18, 0.38, 0.6, 0.8], ["#CDBFA6", "#CDBFA6", "#D9AE6A", "#C88A3E", "#B5732F"]);
  const foam = useTransform(p, [0.08, 0.2, 0.36], [0, 0.95, 0]);
  const potY = useTransform(p, [0.8, 0.92], [0, -260]), potO = useTransform(p, [0.8, 0.9], [1, 0]);
  const bowlY = useTransform(p, [0.82, 0.95], [420, 0]), bowlO = useTransform(p, [0.8, 0.84], [0, 1]), steam = useTransform(p, [0.9, 1], [0, 0.7]);
  const fire = useTransform(p, [0.38, 0.45], [1, 0.55]);
  const hour = useTransform(p, [0, 0.18, 0.38, 0.58, 0.8, 1], [18, 20, 23, 27, 30, 30]);
  const clock = useTransform(hour, (h) => `${String(Math.floor(h) % 24).padStart(2, "0")}:00`);
  const [i, setI] = useState(0);
  useMotionValueEvent(p, "change", (v) => setI(CUT.filter((c) => v >= c).length));
  if (reduce) return (
    <section id="muoi-hai-gio" className="px-5 py-20 text-[#F4ECDD] md:px-12" style={{ background: "#1E1410" }}>
      <h2 className="text-[clamp(2.6rem,6vw,5rem)] uppercase [font-family:var(--f-nmh-d)]">Mười hai giờ một nồi</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-5">{NIGHT.map((d) => <li key={d.h}><span className="tnum text-[40px] [font-family:var(--f-nmh-d)]" style={{ color: "#E3B04B" }}>{d.h}</span><h3 className="mt-1 text-[19px] font-bold">{d.t}</h3><p className="mt-2 text-[16px] leading-relaxed opacity-85">{d.s}</p></li>)}</ol>
    </section>
  );
  return (
    <section id="muoi-hai-gio" ref={ref} aria-label="Mười hai giờ một nồi" className="relative h-[520svh]">
      <motion.div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden md:flex-row md:items-center" style={{ background: bg }}>
        <motion.div className="relative z-10 px-5 pt-[8svh] md:w-[44%] md:px-12 md:pt-0" style={{ color: ink }}>
          <p className="text-[13px] font-bold uppercase tracking-[.22em]" style={{ color: "#E3B04B" }}>Một đêm của nồi nước dùng</p>
          <motion.p className="tnum mt-2 text-[clamp(5rem,14vw,12rem)] leading-[.95] [font-family:var(--f-nmh-d)]">{clock}</motion.p>
          <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <h3 className="mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)] uppercase [font-family:var(--f-nmh-d)]">{NIGHT[i].t}</h3>
            <p className="mt-2 max-w-[27rem] text-[17px] leading-relaxed">{NIGHT[i].s}</p>
          </motion.div>
          <ol aria-hidden className="mt-6 flex gap-2">{NIGHT.map((s, k) => <li key={s.h} className="h-[3px] w-9 rounded-full transition-colors duration-500" style={{ background: k <= i ? "#C8382A" : "rgba(160,140,120,.35)" }} />)}</ol>
        </motion.div>
        <div aria-hidden className="relative flex-1 max-md:-mb-[10svh]">
          <svg viewBox="0 0 1000 1000" className="absolute left-1/2 top-1/2 h-[min(94svh,112vw)] w-[min(94svh,112vw)] -translate-x-1/2 -translate-y-1/2">
            <defs>
              <clipPath id="nmh-in"><path d="M232 330h536v420c0 40-30 70-70 70H302c-40 0-70-30-70-70z" /></clipPath>
              <linearGradient id="nmh-steel" x1="0" x2="1"><stop offset="0" stopColor="#4A4643" /><stop offset=".45" stopColor="#8B8784" /><stop offset=".6" stopColor="#5C5855" /><stop offset="1" stopColor="#3A3735" /></linearGradient>
              <linearGradient id="nmh-depth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".18" /><stop offset="1" stopColor="#000" stopOpacity=".35" /></linearGradient>
            </defs>
            <motion.g style={{ y: potY, opacity: potO }}>
              <motion.g style={{ opacity: fire }}>{[380, 450, 520, 590, 640].map((x, k) => <Flame key={x} x={x} s={0.7 + (k % 3) * 0.15} />)}</motion.g>
              <rect x="300" y="905" width="400" height="18" rx="4" fill="#2C2624" />
              <path d="M210 300h580v450c0 55-40 95-95 95H305c-55 0-95-40-95-95z" fill="url(#nmh-steel)" />
              <rect x="170" y="330" width="60" height="26" rx="13" fill="#3A3735" /><rect x="770" y="330" width="60" height="26" rx="13" fill="#3A3735" />
              <rect x="196" y="286" width="608" height="26" rx="8" fill="#6E6A67" />
              <g clipPath="url(#nmh-in)">
                <rect x="232" y="300" width="536" height="540" fill="#1A1210" />
                <motion.rect x="232" y="372" width="536" height="470" style={{ fill: broth }} />
                <rect x="232" y="372" width="536" height="470" fill="url(#nmh-depth)" />
                {BONES.map((b, k) => <Drop key={k} p={p} d={b.d} x={b.x} y={b.y}><g transform={`rotate(${b.r})`}><rect x="-70" y="-16" width="140" height="32" rx="14" fill="#EFE3CC" /><circle cx="-70" cy="-14" r="20" fill="#EFE3CC" /><circle cx="-70" cy="14" r="20" fill="#EFE3CC" /><circle cx="70" cy="-14" r="20" fill="#E5D6BB" /><circle cx="70" cy="14" r="20" fill="#E5D6BB" /><circle cx="70" cy="0" r="9" fill="#B9825C" /></g></Drop>)}
                {AROMA.map((a, k) => <Drop key={k} p={p} d={a.d} x={a.x} y={a.y}>
                  {a.k === "g" ? <g><path d="M-40 0c0-22 20-28 34-18 10-14 34-10 36 8 18 2 22 26 4 34-10 12-40 12-52 2-16 0-24-12-22-26z" fill="#C9A06B" /><path d="M-26 -8l12 6M4 -14l8 12M18 10l12-4" stroke="#2B1A10" strokeWidth="8" strokeLinecap="round" /></g>
                    : a.k === "o" ? <g><path d="M-34 0a34 34 0 0 1 68 0z" fill="#7A3B3B" /><path d="M-22 0a22 22 0 0 1 44 0M-10 0a10 10 0 0 1 20 0" fill="none" stroke="#E7C6B5" strokeWidth="4" /><path d="M-34 0h68" stroke="#2B1A10" strokeWidth="6" /></g>
                    : a.k === "s" ? <polygon points={STAR} fill="#6B3A22" stroke="#3E1F12" strokeWidth="3" />
                    : <g><rect x="-50" y="-9" width="100" height="18" rx="9" fill="#8A4F2C" /><path d="M-44 -2h88" stroke="#5A2F18" strokeWidth="3" /></g>}
                </Drop>)}
                {[300, 380, 470, 560, 640, 720].map((x, k) => <Bubble key={x} p={p} x={x} k={k} />)}
                <motion.g style={{ opacity: foam }}>{[280, 340, 410, 480, 560, 620, 690, 740].map((x, k) => <ellipse key={x} cx={x} cy={374 + (k % 2) * 4} rx={34 + (k % 3) * 8} ry="12" fill="#F3EBDC" />)}</motion.g>
              </g>
            </motion.g>
            <motion.g style={{ y: bowlY, opacity: bowlO }}>
              <motion.g style={{ opacity: steam }}>{[420, 500, 580].map((x, k) => <path key={x} d={`M${x} 470c-30-40 30-70 0-110s30-70 0-110`} fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="10" strokeLinecap="round" style={{ filter: "blur(4px)" }} transform={`translate(${k * 6 - 6} 0)`} />)}</motion.g>
              <ellipse cx="500" cy="900" rx="250" ry="30" fill="#000" opacity=".16" />
              <path d="M210 560h580c0 190-130 330-290 330S210 750 210 560z" fill="#FBF7EF" /><path d="M250 700c80 40 420 40 500 0" fill="none" stroke="#2F5D8A" strokeWidth="8" /><path d="M262 730c80 40 396 40 476 0" fill="none" stroke="#2F5D8A" strokeWidth="3" />
              <ellipse cx="500" cy="560" rx="290" ry="58" fill="#E9DFCC" /><ellipse cx="500" cy="562" rx="262" ry="46" fill="#C58A43" />
              <path d="M300 560c40-14 80 10 120-2s80-16 120 0 80 12 120-4" fill="none" stroke="#F1E6CF" strokeWidth="10" strokeLinecap="round" />
              <path d="M380 548l60-18 40 22-60 16zM520 536l70-12 28 24-66 14z" fill="#9C5B4A" /><path d="M390 552l50-12M528 540l58-8" stroke="#E8B9A6" strokeWidth="4" />
              {[[330, 566], [612, 572], [470, 576], [680, 556]].map(([x, y], k) => <path key={k} d={`M${x} ${y}c10-16 30-16 40 0-10 10-30 10-40 0z`} fill="#4E7A3A" />)}
              {[[560, 576], [430, 572]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="7" fill="#7DB04F" stroke="#F4ECDD" strokeWidth="3" />)}
            </motion.g>
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
