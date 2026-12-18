"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

const Particles = dynamic(() => import("./Particles"), { ssr: false });

const ROAST = [{ t: "Rang sáng", n: "Chua thanh, hương hoa nhài, hậu trà", f: [8, 3, 6, 2] }, { t: "Rang vừa", n: "Ngọt caramel, hạnh nhân, cân bằng", f: [5, 7, 4, 5] }, { t: "Rang đậm", n: "Đắng sô-cô-la đen, khói gỗ, đậm thân", f: [2, 5, 2, 9] }];
const AXES = ["Chua", "Ngọt", "Hương hoa", "Đắng"];
const BREW = [{ k: "phin", t: "Phin", d: "25 g · 4 phút · nước 92°C", g: "Xay vừa thô" }, { k: "pour", t: "Pour-over", d: "15 g · 250 ml · 3 phút", g: "Xay vừa" }, { k: "esp", t: "Espresso", d: "18 g → 36 g · 28 giây", g: "Xay mịn" }];
const PRICE = 245000;

/** Headline letters lean away from the cursor like grains pushed by a finger (no re-render: style writes in rAF). */
function PushType({ text, still }: { text: string; still: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || still) return; const spans = [...el.querySelectorAll<HTMLSpanElement>("span[data-l]")]; let mx = -1e4, my = -1e4, raf = 0;
    const tick = () => { for (const s of spans) { const r = s.getBoundingClientRect(), dx = r.left + r.width / 2 - mx, dy = r.top + r.height / 2 - my, d = Math.hypot(dx, dy), k = Math.max(0, 1 - d / 260);
      s.style.transform = `translate(${(dx / (d || 1)) * k * 18}px, ${(dy / (d || 1)) * k * 18}px) rotate(${(dx / (d || 1)) * k * 10}deg)`; s.style.fontVariationSettings = `"wght" ${Math.round(800 - 500 * k)}`; } raf = 0; };
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener("pointermove", move); return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, [still]);
  return <h1 ref={ref} aria-label={text} className="text-[clamp(3.6rem,13vw,12.5rem)] uppercase leading-[0.86] tracking-[-0.04em] [font-family:var(--f-hm-d)]">
    {text.split(" ").map((w, j) => <span key={j} className="block whitespace-nowrap">{Array.from(w).map((ch, i) => <span key={i} data-l aria-hidden className="inline-block transition-transform duration-500 ease-out" style={{ fontVariationSettings: '"wght" 800' }}>{ch}</span>)}</span>)}
  </h1>;
}

/** Flavour radar for the chosen roast, drawn in SVG and tweened by Motion. */
function Radar({ f }: { f: number[] }) {
  const pt = (v: number, i: number) => { const a = -Math.PI / 2 + (i * Math.PI * 2) / f.length, r = (v / 10) * 80; return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r]; };
  const d = f.map((v, i) => pt(v, i).join(",")).join(" ");
  return (
    <svg viewBox="-24 -6 248 212" className="h-44 w-48 shrink-0" role="img" aria-label={`Hồ sơ vị: ${AXES.map((a, i) => `${a} ${f[i]}/10`).join(", ")}`}>
      {[0.25, 0.5, 0.75, 1].map((s) => <polygon key={s} points={f.map((_, i) => pt(10 * s, i).join(",")).join(" ")} fill="none" stroke="rgba(243,226,200,.18)" />)}
      <motion.polygon animate={{ points: d }} initial={false} transition={{ duration: 0.6 }} fill="rgba(233,183,122,.35)" stroke="#E9B77A" strokeWidth="1.5" />
      {AXES.map((a, i) => { const [x, y] = pt(12.2, i); return <text key={a} x={x} y={y} fill="#F3E2C8" fontSize="10" textAnchor="middle" dominantBaseline="middle">{a}</text>; })}
    </svg>
  );
}

function Ch({ id, n, k, t, children }: { id: string; n: string; k: string; t: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <section id={id} data-ch className="flex min-h-[115svh] items-end px-5 pb-[14vh] md:items-center md:px-12 md:pb-0">
      <motion.div initial={reduce ? false : { opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-25% 0px" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="max-w-[29rem]">
        <p className="text-[12px] uppercase tracking-[0.25em] text-[#E9B77A] [font-family:var(--f-hm-m)]">{n} — {k}</p>
        <h2 className="mt-4 text-[clamp(2.2rem,4.6vw,4.2rem)] uppercase leading-[0.92] tracking-[-0.03em] [font-family:var(--f-hm-d)] [font-variation-settings:'wght'_650]">{t}</h2>
        <div className="mt-5 text-[17px] leading-relaxed text-[#F3E2C8]/80">{children}</div>
      </motion.div>
    </section>
  );
}

export function HatMayPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion() ?? false, progress = useRef(0);
  const [gl, setGl] = useState<boolean | null>(null), [lite, setLite] = useState(false), [roast, setRoast] = useState(1), [brew, setBrew] = useState("phin"), [qty, setQty] = useState(1), [done, setDone] = useState(false);
  useEffect(() => { const c = document.createElement("canvas"); setGl(!!(c.getContext("webgl2") || c.getContext("webgl"))); setLite(matchMedia("(max-width: 768px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4); }, []);
  useEffect(() => { // shape i at chapter i; the last chapter (order) keeps the cup
    const secs = [...document.querySelectorAll<HTMLElement>("[data-ch]")]; let raf = 0;
    const read = () => { const y = scrollY + innerHeight * 0.4, tops = secs.map((s) => s.offsetTop); let i = 0; while (i < tops.length - 1 && y >= tops[i + 1]) i++;
      const end = i < tops.length - 1 ? tops[i + 1] : document.documentElement.scrollHeight, local = Math.min(1, Math.max(0, (y - tops[i]) / (end - tops[i]))), move = Math.max(0, (local - 0.4) / 0.6);
      progress.current = Math.min(1, (i + move) / 3); raf = 0; };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); }; read();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const R = ROAST[roast], B = BREW.find((b) => b.k === brew)!;
  const chip = (on: boolean) => `rounded-full border px-4 py-2.5 text-[14px] transition ${on ? "border-[#E9B77A] bg-[#E9B77A] text-[#120C09]" : "border-[#F3E2C8]/25 hover:border-[#F3E2C8]/60"}`;

  return (
    <div className="relative bg-[#120C09] text-[#F3E2C8] [font-family:var(--f-hm-m)]">
      <div className="fixed inset-0 z-0">{gl ? <Particles progress={progress} roast={roast} lite={lite} still={reduce} /> : <div className="h-full w-full bg-[radial-gradient(circle_at_65%_45%,#4A2512,#120C09_60%)]" />}</div>
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 md:px-12">
        <a href={`/${lang}/concepts/hat-may`} className="text-[18px] uppercase tracking-[-0.02em] [font-family:var(--f-hm-d)] [font-variation-settings:'wght'_800]">Hạt Mây</a>
        <nav className="hidden gap-7 text-[12px] uppercase tracking-[0.2em] md:flex"><a href="#vung-trong">Vùng trồng</a><a href="#rang">Rang</a><a href="#dat-hang">Đặt hàng</a></nav>
        <a href="#dat-hang" className="rounded-full bg-[#E9B77A] px-5 py-2.5 text-[13px] font-medium text-[#120C09]">Chọn gói hạt</a>
      </header>
      <main className="relative z-10">
        <section data-ch className="flex min-h-[100svh] flex-col justify-end px-5 pb-[11vh] md:px-12">
          <p className="mb-5 text-[12px] uppercase tracking-[0.3em] text-[#E9B77A]">Roastery · Arabica Cầu Đất · 1.500 m</p>
          <PushType text="Hạt Mây" still={reduce} />
          <p className="mt-7 max-w-[30rem] text-[17px] leading-relaxed text-[#F3E2C8]/80">Hai mươi sáu nghìn hạt sáng trên màn hình là một hạt cà phê. Cuộn xuống, chúng thành đồi, thành lò rang rồi thành tách của bạn. Đưa chuột qua để gạt hạt.</p>
        </section>
        <Ch id="vung-trong" n="01" k="Vùng trồng" t="Sườn đồi sương mù, hái tay từng quả chín.">Arabica trồng xen dưới tán thông, thu hoạch tháng 11 đến tháng 1, sơ chế ướt ngay trong ngày.</Ch>
        <Ch id="rang" n="02" k="Rang" t="Mười hai phút trong lồng quay.">Mỗi mẻ 5 kg, theo dõi nhiệt độ từng 10 giây. Hạt nghỉ 5 ngày trước khi đóng gói để khí thoát ra.</Ch>
        <Ch id="tach" n="03" k="Tách" t="Mùi thơm lên trước khi uống.">Chọn độ rang ở phần dưới: đám hạt trên màn hình đổi màu theo, và hồ sơ vị đổi theo.</Ch>
        <section id="dat-hang" data-ch className="min-h-[120svh] px-5 py-[14vh] md:px-12">
          <div className="mt-[42svh] max-w-[30rem] rounded-[24px] border border-[#F3E2C8]/15 bg-[#120C09]/75 p-6 backdrop-blur-xl md:ml-[2vw] md:mt-0 md:p-8">
            <p className="text-[12px] uppercase tracking-[0.25em] text-[#E9B77A]">04 — Gói hạt của bạn</p>
            <fieldset className="mt-5"><legend className="text-[13px] text-[#F3E2C8]/75">Độ rang</legend><div className="mt-2 flex flex-wrap gap-2">
              {ROAST.map((r, i) => <button key={r.t} type="button" aria-pressed={roast === i} onClick={() => { setRoast(i); setDone(false); }} className={chip(roast === i)}>{r.t}</button>)}</div></fieldset>
            <div className="mt-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4"><Radar f={R.f} /><p className="text-[15px] leading-relaxed text-[#F3E2C8]/85">{R.n}</p></div>
            <fieldset className="mt-4"><legend className="text-[13px] text-[#F3E2C8]/75">Cách pha</legend><div className="mt-2 flex flex-wrap gap-2">
              {BREW.map((b) => <button key={b.k} type="button" aria-pressed={brew === b.k} onClick={() => { setBrew(b.k); setDone(false); }} className={chip(brew === b.k)}>{b.t}</button>)}</div>
              <p className="mt-3 text-[13.5px] text-[#F3E2C8]/80">{B.g} · {B.d}</p></fieldset>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F3E2C8]/15 pt-5">
              <div className="flex items-center gap-3" role="group" aria-label="Số gói 250 g">
                <button type="button" aria-label="Bớt một gói" onClick={() => setQty((q) => Math.max(1, q - 1))} className="size-10 rounded-full border border-[#F3E2C8]/30 text-[18px]">−</button>
                <output className="w-14 text-center text-[15px]" aria-live="polite">{qty} gói</output>
                <button type="button" aria-label="Thêm một gói" onClick={() => setQty((q) => Math.min(9, q + 1))} className="size-10 rounded-full border border-[#F3E2C8]/30 text-[18px]">+</button>
              </div>
              <p className="text-[24px] [font-family:var(--f-hm-d)] [font-variation-settings:'wght'_600]">{(PRICE * qty).toLocaleString("vi-VN")}đ</p>
            </div>
            <button type="button" onClick={() => setDone(true)} className="mt-5 w-full rounded-full bg-[#E9B77A] py-3.5 text-[15px] font-medium text-[#120C09] hover:bg-[#F3CB96]">Đặt {qty} gói {R.t.toLowerCase()}, xay cho {B.t}</button>
            <p role="status" className="mt-3 min-h-5 text-[13px] text-[#F3E2C8]/75">{done ? "Bản concept: chưa có giỏ hàng hay thanh toán thật." : "Giá minh hoạ, thương hiệu hư cấu. Gói 250 g."}</p>
          </div>
        </section>
      </main>
      <footer className="relative z-10 border-t border-[#F3E2C8]/10 px-5 py-10 text-[13px] text-[#F3E2C8]/60 md:px-12">Hạt Mây là thương hiệu hư cấu do BizForge dựng làm mẫu. Vùng trồng, quy trình và giá chỉ để minh hoạ. Hạt được dựng bằng shader GPU (Three.js, React Three Fiber).</footer>
    </div>
  );
}
