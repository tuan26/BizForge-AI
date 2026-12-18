"use client";
/**
 * Ghế Lá · L2 Creative Motion: L1's art direction, plus motion that carries the story:
 * a mask that opens into the room, a scrubbed "three layers" teardown, a horizontal fabric track with layered parallax,
 * a day that passes with a rolling clock, image wipes and a magnetic call to action. No WebGL on this level.
 */
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { BRAND, NOTE, Pic, vnd, type PicName } from "./Pic";

const caps = "text-[11px] font-semibold uppercase tracking-[0.28em]";
const ease = [0.22, 1, 0.36, 1] as const;

function useSection(h: string) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return { ref, p: scrollYProgress, h };
}

function Hero({ reduce }: { reduce: boolean }) {
  const { ref, p } = useSection("240svh");
  const scale = useTransform(p, [0, 0.55], reduce ? [1, 1] : [1.25, 1]);
  const ink = useTransform(p, [0.3, 0.5], ["#1E2A22", "#F6F2EB"]);
  const words = ["Ngồi", "lâu,", "vẫn", "nhẹ."], hint = useTransform(p, [0, 0.15], [1, 0]);
  const [wide, setWide] = useState(false);
  useEffect(() => { const m = matchMedia("(min-width: 768px)"), u = () => setWide(m.matches); u(); m.addEventListener("change", u); return () => m.removeEventListener("change", u); }, []);
  const clip = useTransform(p, [0, 0.55], reduce ? ["inset(0% 0% 0% 0% round 0px)", "inset(0% 0% 0% 0% round 0px)"] : [wide ? "inset(26% 30% 26% 30% round 28px)" : "inset(22% 8% 34% 8% round 22px)", "inset(0% 0% 0% 0% round 0px)"]);
  return (
    <section ref={ref} className="relative h-[240svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.div className="h-full w-full" style={{ scale }}><Pic name="r-1" alt="Phòng khách lúc 07:15 với Ghế Lá N°1" priority className="h-full w-full object-cover" /></motion.div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,18,15,0)_40%,rgba(20,18,15,.6)_100%)]" />
        </motion.div>
        <motion.h1 aria-label="Ngồi lâu, vẫn nhẹ." style={{ color: ink }} className="absolute inset-x-5 bottom-[8svh] flex flex-wrap gap-x-[0.22em] text-[clamp(3.4rem,11vw,11rem)] leading-[0.88] tracking-[-0.045em] [font-family:var(--f-ge-r)] md:inset-x-10">
          {words.map((w, i) => <Word key={w} p={p} i={i} reduce={reduce || !wide} italic={i > 1}>{w}</Word>)}
        </motion.h1>
        <motion.p style={{ opacity: hint }} className={`${caps} absolute left-5 top-24 text-[#8A4526] md:left-10`}>N°1 — Ghế thư giãn · cuộn để mở phòng</motion.p>
      </div>
    </section>
  );
}
function Word({ p, i, reduce, italic, children }: { p: MotionValue<number>; i: number; reduce: boolean; italic: boolean; children: string }) {
  const y = useTransform(p, [0, 0.6], reduce ? [0, 0] : [0, -i * 18]), x = useTransform(p, [0, 0.6], reduce ? [0, 0] : [0, i % 2 ? 30 : -10]);
  return <motion.span aria-hidden style={{ y, x }} className={italic ? "italic" : ""}>{children}</motion.span>;
}

function Layers({ reduce }: { reduce: boolean }) {
  const { ref, p } = useSection("300svh");
  const explode = useTransform(p, [0.15, 0.55], [0, 1]), bar = useTransform(p, [0, 1], ["0%", "100%"]), labels = [["Khung", "Sồi hoặc óc chó, uốn một dải từ chân lên tay."], ["Đai chun", "Năm dải đan ngang giữ đệm không võng."], ["Đệm", "Mút D40, lò xo túi, viền may tay."]] as const;
  return (
    <section ref={ref} className="relative h-[300svh] bg-[#E3DCD0]">
      <div className="sticky top-0 grid h-[100svh] items-center gap-6 overflow-hidden px-5 md:grid-cols-12 md:px-10">
        <div className="relative z-10 md:col-span-4">
          <p className={`${caps} text-[#8A4526]`}>Ba lớp</p>
          <h2 className="mt-4 text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.96] tracking-[-0.035em] [font-family:var(--f-ge-r)]">Mở ra, <i>không lớp nào giấu</i>.</h2>
          <ol className="mt-8 space-y-5">{labels.map(([h, d], i) => <Label key={h} p={p} i={i} reduce={reduce} h={h} d={d} />)}</ol>
        </div>
        <div className="relative aspect-[16/10] md:col-span-8">
          <Pic name="s-hero" alt="Ghế Lá N°1 lắp hoàn chỉnh" sizes="(min-width: 768px) 66vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
          <motion.div className="absolute inset-0" style={{ opacity: reduce ? 1 : explode }}><Pic name="s-explode" alt="Ghế Lá N°1 tách lớp: khung, đai chun, đệm" sizes="(min-width: 768px) 66vw, 100vw" className="h-full w-full object-cover" /></motion.div>
          <motion.div className="absolute bottom-0 left-0 h-[3px] bg-[#8A4526]" style={{ width: bar }} />
        </div>
      </div>
    </section>
  );
}
function Label({ p, i, reduce, h, d }: { p: MotionValue<number>; i: number; reduce: boolean; h: string; d: string }) {
  const o = useTransform(p, [0.3 + i * 0.12, 0.42 + i * 0.12], reduce ? [1, 1] : [0, 1]), x = useTransform(p, [0.3 + i * 0.12, 0.42 + i * 0.12], reduce ? [0, 0] : [-24, 0]);
  return <motion.li style={{ opacity: o, x }} className="border-t border-[#1E2A22]/20 pt-3"><p className="text-[18px] font-semibold">{h}</p><p className="mt-1 text-[15px] text-[#3D4A41]">{d}</p></motion.li>;
}

function Track({ reduce }: { reduce: boolean }) {
  const { ref, p } = useSection("420svh"), n = BRAND.fabrics.length;
  const x = useTransform(p, [0.05, 0.95], reduce ? ["0vw", "0vw"] : ["0vw", `-${(n - 1) * 78}vw`]);
  return (
    <section ref={ref} className={reduce ? "bg-[#1E2A22] py-20" : "relative h-[420svh] bg-[#1E2A22]"}>
      <div className={reduce ? "px-5" : "sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden"}>
        <p className={`${caps} px-5 text-[#D9A27E] md:px-10`}>Bảng màu · kéo theo cuộn</p>
        <motion.ul style={{ x }} className={`mt-6 flex gap-[4vw] px-5 md:px-10 ${reduce ? "flex-col" : ""}`}>
          {BRAND.fabrics.map((f, i) => <Panel key={f.k} p={p} i={i} n={n} reduce={reduce} f={f} />)}
        </motion.ul>
      </div>
    </section>
  );
}
function Panel({ p, i, n, reduce, f }: { p: MotionValue<number>; i: number; n: number; reduce: boolean; f: (typeof BRAND.fabrics)[number] }) {
  const c = i / (n - 1), inner = useTransform(p, [c - 0.35, c + 0.35], reduce ? ["0%", "0%"] : ["-9%", "9%"]), name = useTransform(p, [c - 0.35, c + 0.35], reduce ? ["0%", "0%"] : ["40%", "-40%"]);
  return (
    <li className="relative h-[62svh] w-[74vw] shrink-0 overflow-hidden rounded-[18px] md:w-[74vw]" style={{ background: f.c }}>
      <motion.div className="absolute inset-y-0 -left-[10%] w-[120%]" style={{ x: inner }}><Pic name={`s-front-${f.k}` as PicName} alt={`Ghế Lá N°1 màu ${f.n}`} sizes="74vw" className="h-full w-full object-cover" /></motion.div>
      <motion.p style={{ x: name }} className="absolute bottom-6 left-6 whitespace-nowrap text-[clamp(2.6rem,7vw,7rem)] italic leading-none text-[#F6F2EB] mix-blend-difference [font-family:var(--f-ge-r)]">{f.n}</motion.p>
      <span className="absolute right-5 top-5 text-[12px] tabular-nums text-[#F6F2EB] mix-blend-difference">BL-0{i + 1}</span>
    </li>
  );
}

const DAY: { t: string; img: PicName; cap: string }[] = [
  { t: "05:40", img: "r-0", cap: "Trời chưa sáng hẳn. Phòng còn yên." },
  { t: "07:15", img: "r-1", cap: "Nắng vẽ khung cửa lên sàn và tay ghế." },
  { t: "13:00", img: "r-4", cap: "Buổi trưa: đọc sách, gác chân lên đôn." },
  { t: "19:30", img: "r-5", cap: "Đèn bật. Vẫn là chỗ ngồi đầu tiên." },
];
function Day({ reduce }: { reduce: boolean }) {
  const { ref, p } = useSection("440svh");
  // Hold each time, then roll quickly to the next, so the clock never rests between two lines.
  const n = DAY.length - 1, stops = DAY.flatMap((_, i) => { const a = 0.1 + (i - 0.5) * (0.8 / n); return i === 0 ? [0] : [a, a + 0.08]; });
  const vals = DAY.flatMap((_, i) => (i === 0 ? [0] : [-(i - 1) * 1.1, -i * 1.1]));
  const rollN = useTransform(p, stops, reduce ? vals.map(() => 0) : vals), roll = useTransform(rollN, (v) => `${v}em`);
  return (
    <section ref={ref} className="relative h-[440svh] bg-[#14171F]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {DAY.map((d, i) => <DayImg key={d.t} p={p} i={i} d={d} reduce={reduce} />)}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,14,20,.7),rgba(12,14,20,0)_55%)]" />
        <div className="absolute bottom-[10svh] left-5 text-[#F2EADF] md:left-10">
          <p className={`${caps} text-[#F0B27A]`}>Một ngày với chiếc ghế</p>
          <div className="mt-3 h-[1.1em] overflow-hidden text-[clamp(4.5rem,13vw,12rem)] leading-[1.1] tracking-[-0.05em] tabular-nums [font-family:var(--f-ge-r)]">
            <motion.div style={{ y: roll }}>{DAY.map((d) => <p key={d.t} className="h-[1.1em]">{d.t}</p>)}</motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
function DayImg({ p, i, d, reduce }: { p: MotionValue<number>; i: number; d: (typeof DAY)[number]; reduce: boolean }) {
  const a = 0.1 + (i - 0.5) * (0.8 / (DAY.length - 1)), b = a + 0.12;
  const o = useTransform(p, i === 0 ? [0, 1] : [a, b], i === 0 ? [1, 1] : [0, 1]), s = useTransform(p, [a, a + 0.4], reduce ? [1, 1] : [1.08, 1]);
  return (
    <motion.figure className="absolute inset-0" style={{ opacity: reduce && i > 0 ? 0 : o }}>
      <motion.div className="h-full w-full" style={{ scale: s }}><Pic name={d.img} alt={`Phòng khách lúc ${d.t}`} className="h-full w-full object-cover" /></motion.div>
      <figcaption className="absolute right-5 top-24 max-w-[16rem] text-right md:bottom-[10svh] md:top-auto md:max-w-[18rem] text-[15px] text-[#F2EADF]/85 md:right-10">{d.cap}</figcaption>
    </motion.figure>
  );
}

function Wipe({ name, alt, n, cap, className, img, reduce }: { name: PicName; alt: string; n: string; cap: string; className: string; img: string; reduce: boolean }) {
  const ref = useRef<HTMLElement>(null), { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  return (
    <figure ref={ref} className={className}>
      <motion.div initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }} whileInView={{ clipPath: "inset(0 0% 0 0)" }} viewport={{ once: true, margin: "-15% 0px" }} transition={{ duration: 1.3, ease }} className="overflow-hidden">
        <Pic name={name} alt={alt} sizes="(min-width: 768px) 60vw, 100vw" className={`w-full object-cover ${img}`} />
      </motion.div>
      <motion.figcaption style={{ y }} className="mt-4 flex gap-3 text-[14px] text-[#5A665D]"><span className="text-[#8A4526]">{n}</span>{cap}</motion.figcaption>
    </figure>
  );
}

function Magnetic({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null), mx = useMotionValue(0), my = useMotionValue(0), x = useSpring(mx, { stiffness: 220, damping: 18 }), y = useSpring(my, { stiffness: 220, damping: 18 });
  return (
    <motion.a ref={ref} href={href} style={{ x, y }} onPointerMove={(e) => { const r = ref.current!.getBoundingClientRect(); mx.set((e.clientX - r.left - r.width / 2) * 0.35); my.set((e.clientY - r.top - r.height / 2) * 0.35); }} onPointerLeave={() => { mx.set(0); my.set(0); }}
      className="inline-grid size-44 place-items-center rounded-full bg-[#8A4526] text-center text-[16px] font-semibold text-[#F6F2EB] md:size-52">{children}</motion.a>
  );
}

export function L2Page({ lang }: { lang: string }) {
  const reduce = useReducedMotion() ?? false;
  const [curtain, setCurtain] = useState(true), [sent, setSent] = useState(false);
  useEffect(() => { const t = setTimeout(() => setCurtain(false), reduce ? 0 : 500); return () => clearTimeout(t); }, [reduce]);
  const { scrollYProgress } = useScroll();
  return (
    <div className="bg-[#F1ECE3] text-[#1E2A22] [font-family:var(--f-ge-s)]">
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-[#1E2A22]" initial={{ y: "0%" }} animate={{ y: curtain ? "0%" : "-100%" }} transition={{ duration: reduce ? 0 : 1.1, ease: [0.76, 0, 0.24, 1] }}>
        <span className="text-[30px] italic text-[#F1ECE3] [font-family:var(--f-ge-r)]">Ghế Lá</span>
      </motion.div>
      <motion.div aria-hidden className="fixed inset-x-0 top-0 z-40 h-[2px] origin-left bg-[#8A4526]" style={{ scaleX: scrollYProgress }} />
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 mix-blend-difference md:px-10">
        <a href={`/${lang}/concepts/ghe-la/l2`} className="text-[24px] italic text-white [font-family:var(--f-ge-r)]">Ghế Lá</a>
        <a href="#hen" className={`${caps} border-b border-white pb-1 text-white`}>Đặt hẹn</a>
      </header>
      <main>
        <Hero reduce={reduce} />
        <section className="mx-auto grid max-w-[1440px] gap-8 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <p className={`${caps} text-[#8A4526] md:col-span-3`}>Lời mở</p>
          <p className="text-[clamp(1.7rem,3vw,2.9rem)] leading-[1.18] tracking-[-0.02em] [font-family:var(--f-ge-r)] md:col-span-8">Chúng tôi chỉ làm một chiếc ghế, và làm nó thật chậm. Một dải gỗ uốn từ chân lên tay, hai tấm đệm may viền, <i>đủ để ngồi đọc hết một cuốn sách</i>.</p>
        </section>
        <Layers reduce={reduce} />
        <Track reduce={reduce} />
        <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <Wipe className="md:col-span-7" name="s-arm" alt="Tay vịn óc chó dẹt như mái chèo" n="02" cap="Tay vịn dẹt như mái chèo, đủ rộng cho một tách trà." img="aspect-[4/3]" reduce={reduce} />
          <Wipe className="md:col-span-4 md:col-start-9 md:mt-48" name="s-pipe" alt="Viền may trên đệm vải lá non" n="03" cap="Viền may tay giữ form góc đệm." img="aspect-[3/4]" reduce={reduce} />
        </section>
        <Day reduce={reduce} />
        <section id="hen" className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 py-28 md:grid-cols-12 md:px-10 md:py-40">
          <div className="md:col-span-6"><p className={`${caps} text-[#8A4526]`}>Showroom</p>
            <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.8rem)] leading-[0.96] tracking-[-0.035em] [font-family:var(--f-ge-r)]">Ngồi thử trước, <i>rồi hãy đặt</i>.</h2>
            <p className="mt-6 max-w-[28rem] text-[16px] leading-relaxed text-[#3D4A41]">Ghế từ {vnd(BRAND.price)}, đôn {vnd(BRAND.ottoman)}. Mở cửa mỗi ngày, mang theo ảnh phòng khách của bạn.</p>
            {sent ? <p role="status" className="mt-8 border-l-2 border-[#8A4526] pl-5 text-[17px]">Đã ghi nhận (bản mẫu: biểu mẫu không gửi dữ liệu đi đâu).</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 flex max-w-[28rem] gap-3">
                <label className="sr-only" htmlFor="l2tel">Số điện thoại</label>
                <input id="l2tel" required inputMode="tel" placeholder="Số điện thoại" className="flex-1 border-b border-[#1E2A22]/30 bg-transparent py-3 text-[17px] focus:border-[#1E2A22] focus:outline-none" />
                <button className="rounded-full bg-[#1E2A22] px-6 text-[15px] font-semibold text-[#F6F2EB]">Gọi lại cho tôi</button>
              </form>)}
          </div>
          <div className="grid place-items-center md:col-span-5 md:col-start-8"><Magnetic href="#hen">Đặt hẹn<br />ngồi thử</Magnetic></div>
        </section>
      </main>
      <footer className="border-t border-[#1E2A22]/15 px-5 pb-10 pt-16 md:px-10">
        <p className="text-[clamp(4rem,16vw,15rem)] italic leading-[0.8] tracking-[-0.05em] [font-family:var(--f-ge-r)]">Ghế Lá</p>
        <p className="mt-8 max-w-[44rem] text-[13px] text-[#5A665D]">{NOTE}</p>
      </footer>
    </div>
  );
}
