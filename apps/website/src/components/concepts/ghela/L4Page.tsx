"use client";
/** BF-HOME-005 Ghế Lá · Một ngày (L4 flagship): the same chair, now inside a room that lives through a day as you scroll. */
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { FABRICS, WOODS } from "./Furniture";
import type { RoomKey } from "./Room";

const Room = dynamic(() => import("./Room"), { ssr: false });
const KEYS: RoomKey[] = [
  { pos: [2.9, 1.55, 3.7], target: [-0.3, 0.9, -0.4], tod: 0.03 },
  { pos: [-1.25, 1.15, 2.6], target: [0.15, 0.6, -0.15], tod: 0.27 },
  { pos: [2.5, 2.2, 2.9], target: [0.2, 0.85, 0], tod: 0.45, explode: 2.2 },
  { pos: [0.95, 0.82, 1.15], target: [0.38, 0.58, 0.12], tod: 0.52 },
  { pos: [2.3, 1.35, 3.0], target: [0.25, 0.5, 0.2], tod: 0.58 },
  { pos: [2.7, 1.3, 3.3], target: [0.4, 0.85, -0.6], tod: 1 },
];
const KEYS_M: RoomKey[] = [
  { pos: [0.9, 1.5, 4.6], target: [0.0, 0.8, -0.3], tod: 0.03 },
  { pos: [-1.1, 1.2, 3.2], target: [0.15, 0.65, -0.1], tod: 0.27 },
  { pos: [1.2, 2.4, 3.9], target: [0.2, 0.9, 0], tod: 0.45, explode: 2.2 },
  { pos: [0.85, 0.95, 1.9], target: [0.35, 0.6, 0.1], tod: 0.52 },
  { pos: [1.2, 1.5, 4.0], target: [0.25, 0.55, 0.2], tod: 0.58 },
  { pos: [1.3, 1.4, 4.3], target: [0.5, 0.9, -0.6], tod: 1 },
];
const WALLS = [{ n: "Vôi trắng", c: "#E6DDCF" }, { n: "Xanh rêu", c: "#A3AA8F" }, { n: "Đất nung nhạt", c: "#D2B096" }];
const BASE = 12900000, WOOD_ADD = [0, 1800000], OTT = 4200000;
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";

/** Masked line reveal. The observer sits on the (unclipped) mask, not on the moving line, so it always fires. */
function Line({ children, d = 0 }: { children: React.ReactNode; d?: number }) {
  const reduce = useReducedMotion(), ref = useRef<HTMLSpanElement>(null), seen = useInView(ref, { once: true, margin: "-10% 0px" });
  return <span ref={ref} className="block overflow-hidden pb-[0.06em]"><motion.span className="block" initial={reduce ? false : { y: "110%" }} animate={seen || reduce ? { y: "0%" } : { y: "110%" }} transition={{ duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.span></span>;
}
function Ch({ n, time, title, children, dark = false }: { n: string; time: string; title: string[]; children: React.ReactNode; dark?: boolean }) {
  return (
    <section data-ch className="flex min-h-[130svh] items-end px-5 pb-[14svh] md:items-center md:px-12 md:pb-0">
      <div className={`max-w-[33rem] rounded-[24px] p-6 backdrop-blur-md md:p-8 ${dark ? "bg-[#14171F]/70 text-[#F2EADF]" : "bg-[#F4EEE5]/78 text-[#1E2A22]"}`}>
        <p className={`text-[12px] font-semibold uppercase tracking-[0.26em] ${dark ? "text-[#F0B27A]" : "text-[#8A4526]"}`}>{n} · <span className="tabular-nums">{time}</span></p>
        <h2 className="mt-4 text-[clamp(2.3rem,4.6vw,4.4rem)] leading-[0.96] tracking-[-0.035em] [font-family:var(--f-ge-r)]">{title.map((t, i) => <Line key={i} d={i * 0.08}>{t}</Line>)}</h2>
        <div className={`mt-5 text-[16px] leading-relaxed md:text-[17px] ${dark ? "text-[#F2EADF]/80" : "text-[#3D4A41]"}`}>{children}</div>
      </div>
    </section>
  );
}

export function GheLaL4Page({ lang }: { lang: string }) {
  const reduce = useReducedMotion() ?? false;
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0), [gl, setGl] = useState<boolean | null>(null), [lite, setLite] = useState(false), [curtain, setCurtain] = useState(true), [night, setNight] = useState(0);
  const [f, setF] = useState(0), [w, setW] = useState(1), [wall, setWall] = useState(0), [added, setAdded] = useState(false);
  useEffect(() => {
    const c = document.createElement("canvas"); setGl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    setLite(matchMedia("(max-width: 768px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);
    const t = setTimeout(() => setCurtain(false), reduce ? 0 : 900); return () => clearTimeout(t);
  }, [reduce]);
  useEffect(() => {
    const secs = [...document.querySelectorAll<HTMLElement>("[data-ch]")]; let raf = 0;
    const read = () => {
      const y = scrollY + innerHeight * 0.4, tops = secs.map((s) => s.offsetTop); let i = 0;
      while (i < tops.length - 1 && y >= tops[i + 1]) i++;
      const end = i < tops.length - 1 ? tops[i + 1] : document.documentElement.scrollHeight;
      const local = Math.min(1, Math.max(0, (y - tops[i]) / (end - tops[i]))), move = Math.max(0, (local - 0.4) / 0.6);
      progress.current = Math.min(secs.length - 1, i + move); setChapter(Math.round(progress.current)); raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); }; read();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const pick = "rounded-full px-3.5 py-2 text-[14px] ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4526]";
  const on = "bg-[#1E2A22] text-[#F6F2EB] ring-[#1E2A22]", off = "ring-[#1E2A22]/25 hover:ring-[#1E2A22]";
  const ink = night > 0.5 ? "text-[#F2EADF]" : "text-[#1E2A22]";

  return (
    <div className="relative bg-[#E9DFD1] text-[#1E2A22] [font-family:var(--f-ge-s)]">
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-40 grid place-items-center bg-[#1E2A22]" initial={{ clipPath: "inset(0 0 0 0)" }} animate={{ clipPath: curtain ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }} transition={{ duration: reduce ? 0 : 1.3, ease: [0.76, 0, 0.24, 1] }}>
        <span className="text-[28px] italic text-[#E9DFD1] [font-family:var(--f-ge-r)]">Ghế Lá</span>
      </motion.div>
      <div className="fixed inset-0 z-0">
        {gl === false ? <img src="/concepts/ghela/room-1600.webp" alt="Phòng khách có Ghế Lá N°1 trong nắng sớm" className="h-full w-full object-cover" /> :
          gl && <Room progress={progress} keys={KEYS} keysM={KEYS_M} finish={{ fabric: FABRICS[f].c, wood: WOODS[w].c }} wall={WALLS[wall].c} free={chapter === 4} lite={lite} still={reduce} setNight={setNight} />}
      </div>

      <header className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 transition-colors duration-700 md:px-12 ${ink}`}>
        <a href={`/${lang}/concepts/ghe-la/l4`} className="text-[22px] italic [font-family:var(--f-ge-r)]">Ghế Lá</a>
        <p className="hidden text-[13px] tabular-nums md:block" aria-live="off">{["05:40", "07:15", "10:00", "11:30", "13:00", "19:30"][chapter]} · một ngày trong phòng khách</p>
        <a href="#phong" className={`rounded-full px-4 py-2 text-[13px] ring-1 ${night > 0.5 ? "ring-[#F2EADF]/60" : "ring-[#1E2A22]/40"}`}>Đặt ghế</a>
      </header>

      <main className="relative z-10">
        <section data-ch className="flex min-h-[130svh] items-end px-5 pb-[14svh] md:px-12">
          <div className="rounded-[28px] bg-[#F4EEE5]/78 p-6 backdrop-blur-md md:p-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-[#8A4526]">Ghế Lá N°1 · 05:40</p>
          <h1 className="mt-5 text-[clamp(3.2rem,8.4vw,8.6rem)] leading-[0.86] tracking-[-0.045em] [font-family:var(--f-ge-r)]"><Line>Một ngày</Line><Line d={0.1}><i>với chiếc ghế.</i></Line></h1>
          <p className="mt-6 max-w-[30rem] text-[17px] leading-relaxed text-[#3D4A41]">Cuộn để đi qua một ngày: nắng sớm, buổi trưa, đèn tối. Chiếc ghế ở yên, ánh sáng thay đổi quanh nó.</p>
          </div>
        </section>
        <Ch n="01" time="07:15" title={["Nắng vào", "qua khung cửa."]}>Ánh nắng vẽ khung cửa lên sàn gỗ và tay ghế. Vải bouclé giữ ánh sáng mềm, gỗ óc chó sẫm lại theo giờ.</Ch>
        <Ch n="02" time="10:00" title={["Tháo ra,", "để thấy cách làm."]}>Khung uốn một dải, năm đai chun, hai tấm đệm có viền may tay. Mọi chi tiết đều thay được khi cần sửa.</Ch>
        <Ch n="03" time="11:30" title={["Gần hơn,", "chỗ tay chạm."]}>Tay vịn dẹt như mái chèo, đủ rộng để đặt tách trà. Mép gỗ được vê tròn bằng tay.</Ch>

        <section id="phong" data-ch className="relative min-h-[150svh] px-5 md:px-12">
          <div className="sticky top-[12svh] ml-auto mt-[50svh] max-w-[25rem] rounded-[24px] bg-[#F4EEE5]/90 p-6 shadow-[0_30px_80px_-30px_rgba(30,42,34,.45)] backdrop-blur-xl md:mt-[10svh] md:p-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.26em] text-[#8A4526]">04 · 13:00 · Phòng của bạn</p>
            <h2 className="mt-3 text-[clamp(2rem,3vw,2.7rem)] leading-none tracking-[-0.03em] [font-family:var(--f-ge-r)]">Đổi tường, vải, gỗ. <i>Kéo để đi quanh.</i></h2>
            <fieldset className="mt-5"><legend className="text-[13px] text-[#3D4A41]">Màu tường: <b>{WALLS[wall].n}</b></legend>
              <div className="mt-2 flex flex-wrap gap-2">{WALLS.map((x, i) => <button key={x.n} type="button" aria-pressed={i === wall} onClick={() => setWall(i)} className={`${pick} flex items-center gap-2 ${i === wall ? on : off}`}><span className="size-4 rounded-full ring-1 ring-black/15" style={{ background: x.c }} />{x.n}</button>)}</div></fieldset>
            <fieldset className="mt-4"><legend className="text-[13px] text-[#3D4A41]">Vải: <b>{FABRICS[f].n}</b></legend>
              <div className="mt-2 flex flex-wrap gap-2">{FABRICS.map((x, i) => <button key={x.k} type="button" aria-label={x.n} aria-pressed={i === f} onClick={() => { setF(i); setAdded(false); }} className={`size-9 rounded-full ring-offset-2 ring-offset-[#F4EEE5] ${i === f ? "ring-2 ring-[#1E2A22]" : "ring-1 ring-black/15"}`} style={{ background: x.c }} />)}</div></fieldset>
            <fieldset className="mt-4"><legend className="text-[13px] text-[#3D4A41]">Gỗ: <b>{WOODS[w].n}</b></legend>
              <div className="mt-2 flex flex-wrap gap-2">{WOODS.map((x, i) => <button key={x.k} type="button" aria-pressed={i === w} onClick={() => { setW(i); setAdded(false); }} className={`${pick} ${i === w ? on : off}`}>{x.n}{WOOD_ADD[i] ? ` +${vnd(WOOD_ADD[i])}` : ""}</button>)}</div></fieldset>
            <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#1E2A22]/15 pt-5">
              <div><p className="text-[12px] text-[#5A665D]">Ghế + đôn, giá minh hoạ</p><p className="text-[26px] tabular-nums [font-family:var(--f-ge-r)]">{vnd(BASE + WOOD_ADD[w] + OTT)}</p></div>
              <button type="button" onClick={() => setAdded(true)} className="rounded-full bg-[#1E2A22] px-5 py-3 text-[15px] font-semibold text-[#F6F2EB]">Đặt bộ này</button>
            </div>
            <p role="status" className="mt-2 min-h-5 text-[13px] text-[#8A4526]">{added ? "Bản concept: chưa có giỏ hàng hay thanh toán thật." : ""}</p>
          </div>
        </section>

        <section data-ch className="flex min-h-[120svh] items-center justify-center px-5 text-center text-[#F2EADF]">
          <div className="flex max-w-[44rem] flex-col items-center rounded-[28px] bg-[#14171F]/72 px-6 py-12 backdrop-blur-md md:px-12">
          <p className="text-[12px] font-semibold uppercase tracking-[0.3em] text-[#F0B27A]">05 · 19:30</p>
          <h2 className="mt-5 max-w-[14ch] text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.94] tracking-[-0.04em] [font-family:var(--f-ge-r)]"><Line>Tối đến,</Line><Line d={0.1}><i>vẫn là chỗ ngồi đầu tiên.</i></Line></h2>
          <p className="mt-6 max-w-[30rem] text-[17px] leading-relaxed text-[#F2EADF]/80">Ghé showroom ngồi thử. Đặt lịch 30 phút, mang theo ảnh phòng khách của bạn.</p>
          <a href="#phong" className="mt-10 rounded-full bg-[#F0B27A] px-8 py-4 text-[15px] font-semibold text-[#14171F] hover:bg-[#F6C79A]">Đặt lịch ngồi thử</a>
          </div>
        </section>
      </main>
      <footer className="relative z-10 bg-[#14171F] px-5 py-10 text-[13px] text-[#F2EADF]/65 md:px-12">
        Ghế Lá là thương hiệu giả định trong bản mẫu của BizForge; giá và giờ mở cửa là minh hoạ. Căn phòng, ghế và đồ vật được dựng bằng code (Three.js, React Three Fiber, postprocessing); ánh sáng HDRI CC0 từ Poly Haven. Bật “giảm chuyển động” trong máy để xem bản tĩnh.
      </footer>
    </div>
  );
}
