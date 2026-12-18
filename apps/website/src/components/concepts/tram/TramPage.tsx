"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import type { Config } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const LIQUIDS = [{ c: "#6B3A16", t: "Trầm cổ" }, { c: "#B8742A", t: "Hổ phách" }, { c: "#3B2A22", t: "Khói đêm" }, { c: "#C9B48A", t: "Gỗ non" }];
const CAPS: { k: Config["cap"]; t: string; c: string }[] = [{ k: "gold", t: "Đồng thau", c: "#C9A266" }, { k: "black", t: "Đen mờ", c: "#151515" }, { k: "silver", t: "Bạc", c: "#D8DADF" }];
const PRICE = { 30: 1290000, 50: 1890000, 100: 2990000 } as const;
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";

/** Hero wordmark: each letter thickens and lifts as the cursor comes near (variable-font axes, no re-render). */
function LiveType({ text, still }: { text: string; still: boolean }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || still) return;
    const spans = [...el.querySelectorAll<HTMLSpanElement>("span[data-l]")]; let mx = -1e4, my = -1e4, raf = 0;
    const tick = () => {
      for (const s of spans) {
        const r = s.getBoundingClientRect(), d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2)), k = Math.max(0, 1 - d / 320);
        s.style.fontVariationSettings = `"wght" ${Math.round(250 + 450 * k)}, "SOFT" ${Math.round(100 - 100 * k)}, "opsz" 144`;
        s.style.transform = `translateY(${(-0.06 * k).toFixed(3)}em)`;
      }
      raf = 0;
    };
    const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener("pointermove", move); return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, [still]);
  return (
    <h1 ref={ref} aria-label={text} className="select-none text-[clamp(4rem,15vw,15rem)] italic leading-[0.86] tracking-[-0.045em] [font-family:var(--f-tram-d)]">
      {Array.from(text).map((ch, i) => <span key={i} data-l aria-hidden className="inline-block transition-[font-variation-settings,transform] duration-300 ease-out" style={{ fontVariationSettings: '"wght" 250, "SOFT" 100, "opsz" 144' }}>{ch === " " ? "\u00A0" : ch}</span>)}
    </h1>
  );
}

function Chapter({ n, kicker, title, children, light = false, id }: { n: string; kicker: string; title: string; children: React.ReactNode; light?: boolean; id: string }) {
  const reduce = useReducedMotion();
  return (
    <section id={id} data-ch className={`relative flex min-h-[120svh] items-center px-5 md:px-12 ${light ? "text-[#1B140F]" : "text-[#F3E9DC]"}`}>
      <motion.div initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", y: 40 }} whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }} viewport={{ once: true, margin: "-20% 0px" }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[34rem] md:ml-[4vw]">
        <p className={`text-[12px] uppercase tracking-[0.28em] ${light ? "text-[#62442A]" : "text-[#C9A266]"}`}>{n} · {kicker}</p>
        <h2 className="mt-5 text-[clamp(2.4rem,5.4vw,5rem)] font-light leading-[0.98] tracking-[-0.03em] [font-family:var(--f-tram-d)]">{title}</h2>
        <div className={`mt-6 text-[17px] leading-relaxed ${light ? "text-[#4A3A2C]" : "text-[#F3E9DC]/75"}`}>{children}</div>
      </motion.div>
    </section>
  );
}

export function TramPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion() ?? false;
  const progress = useRef(0);
  const [config, setConfig] = useState<Config>({ size: 50, liquid: LIQUIDS[0].c, cap: "gold", name: "" });
  const [gl, setGl] = useState<boolean | null>(null), [lite, setLite] = useState(false), [added, setAdded] = useState(false), [curtain, setCurtain] = useState(true);
  useEffect(() => {
    const c = document.createElement("canvas"); setGl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    setLite(matchMedia("(max-width: 768px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);
    const t = setTimeout(() => setCurtain(false), reduce ? 0 : 700); return () => clearTimeout(t);
  }, [reduce]);
  // Scroll → progress: chapter i is at i/(n-1), so the camera keys line up with the text.
  useEffect(() => {
    const secs = [...document.querySelectorAll<HTMLElement>("[data-ch]")]; let raf = 0;
    const read = () => {
      const y = scrollY + innerHeight * 0.35, tops = secs.map((s) => s.offsetTop); let i = 0;
      while (i < tops.length - 1 && y >= tops[i + 1]) i++;
      const end = i < tops.length - 1 ? tops[i + 1] : document.documentElement.scrollHeight;
      // hold the chapter's camera while its text is read, travel to the next one in the last 55% of the section
      const local = Math.min(1, Math.max(0, (y - tops[i]) / (end - tops[i]))), move = Math.max(0, (local - 0.45) / 0.55);
      progress.current = Math.min(1, (i + move) / (secs.length - 1)); raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); }; read();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const set = (p: Partial<Config>) => { setConfig((c) => ({ ...c, ...p })); setAdded(false); };
  const swatch = "size-9 rounded-full ring-offset-2 ring-offset-[#EDE6DC] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62442A]";

  return (
    <div className="relative bg-[#16110D] text-[#F3E9DC] [font-family:var(--f-tram-s)]">
      {/* page transition: warm curtain lifts once the scene is ready */}
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-40 bg-[#0C0907]" initial={{ clipPath: "inset(0 0 0 0)" }} animate={{ clipPath: curtain ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }} transition={{ duration: reduce ? 0 : 1.2, ease: [0.76, 0, 0.24, 1] }} />
      <div className="fixed inset-0 z-0">
        {gl ? <Scene progress={progress} config={config} lite={lite} still={reduce} /> : <div className="h-full w-full bg-[radial-gradient(circle_at_60%_45%,#5A3519,#16110D_65%)]" />}
      </div>

      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 mix-blend-difference md:px-12">
        <a href={`/${lang}/concepts/mach-tram`} className="text-[20px] italic tracking-[-0.02em] text-white [font-family:var(--f-tram-d)]">Mạch Trầm</a>
        <nav className="hidden gap-8 text-[13px] uppercase tracking-[0.2em] text-white md:flex"><a href="#go">Gỗ dó</a><a href="#chung-cat">Chưng cất</a><a href="#cau-hinh">Chai của bạn</a></nav>
        <a href="#cau-hinh" className="rounded-full border border-white/60 px-5 py-2 text-[13px] text-white">Tạo chai riêng</a>
      </header>

      <main className="relative z-10">
        <section data-ch className="flex min-h-[100svh] flex-col justify-end px-5 pb-[12vh] md:px-12">
          <p className="mb-6 text-[12px] uppercase tracking-[0.3em] text-[#C9A266]">Tinh dầu trầm hương · Khánh Hoà</p>
          <LiveType text="Mạch Trầm" still={reduce} />
          <p className="mt-8 max-w-[30rem] text-[18px] leading-relaxed text-[#F3E9DC]/80">Mùi gỗ ấm, ngọt và khói nhẹ. Mỗi chai chưng cất từ gỗ dó bầu đã tạo trầm, khắc tên người nhận ngay tại xưởng.</p>
          <p className="mt-10 text-[12px] uppercase tracking-[0.3em] text-[#F3E9DC]/50">Cuộn để xem hành trình ↓</p>
        </section>

        <Chapter id="go" n="01" kicker="Gỗ dó bầu" title="Trầm hình thành chậm, trong lõi gỗ.">
          Cây dó bầu tự tiết nhựa để lành vết thương. Nhiều năm sau, phần nhựa thấm vào thớ gỗ, sẫm lại thành những vân trầm có mùi.
          <p className="mt-4 text-[14px] text-[#F3E9DC]/55">Mô hình gỗ trên trang được dựng bằng code, minh hoạ cho bản mẫu.</p>
        </Chapter>
        <Chapter id="chung-cat" n="02" kicker="Chưng cất" title="Bảy mươi hai giờ, lửa nhỏ, nồi đồng.">
          Gỗ được ngâm, rồi chưng cách thuỷ. Hơi nước mang theo tinh dầu, ngưng lại từng giọt. Một mẻ cho vài chục mililit.
        </Chapter>

        <section id="cau-hinh" data-ch className="relative min-h-[130svh] px-5 py-[14vh] text-[#1B140F] md:px-12">
          <div className="mt-[42svh] ml-auto max-w-[27rem] md:sticky md:top-[12vh] md:mt-0 rounded-[28px] bg-[#F7F2EA]/85 p-6 shadow-[0_30px_80px_-30px_rgba(40,20,5,.45)] backdrop-blur-xl md:mr-[2vw] md:p-8">
            <p className="text-[12px] uppercase tracking-[0.28em] text-[#62442A]">03 · Chai của bạn</p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-light leading-none tracking-[-0.03em] [font-family:var(--f-tram-d)]">Chọn, xoay và khắc tên.</h2>
            <fieldset className="mt-7"><legend className="text-[13px] text-[#4A3A2C]">Dung tích</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">{([30, 50, 100] as const).map((s) => (
                <label key={s} className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-[15px] transition ${config.size === s ? "border-[#1B140F] bg-[#1B140F] text-[#F7F2EA]" : "border-[#1B140F]/20 hover:border-[#1B140F]/60"}`}>
                  <input type="radio" name="size" className="sr-only" checked={config.size === s} onChange={() => set({ size: s })} />{s} ml</label>))}</div></fieldset>
            <fieldset className="mt-6"><legend className="text-[13px] text-[#4A3A2C]">Màu tinh dầu: <b className="font-medium">{LIQUIDS.find((l) => l.c === config.liquid)?.t}</b></legend>
              <div className="mt-3 flex gap-3">{LIQUIDS.map((l) => (
                <button key={l.c} type="button" aria-label={l.t} aria-pressed={config.liquid === l.c} onClick={() => set({ liquid: l.c })} className={`${swatch} ${config.liquid === l.c ? "ring-2 ring-[#1B140F]" : ""}`} style={{ background: l.c }} />))}</div></fieldset>
            <fieldset className="mt-6"><legend className="text-[13px] text-[#4A3A2C]">Nắp: <b className="font-medium">{CAPS.find((c) => c.k === config.cap)?.t}</b></legend>
              <div className="mt-3 flex gap-3">{CAPS.map((c) => (
                <button key={c.k} type="button" aria-label={c.t} aria-pressed={config.cap === c.k} onClick={() => set({ cap: c.k })} className={`${swatch} ${config.cap === c.k ? "ring-2 ring-[#1B140F]" : ""}`} style={{ background: `linear-gradient(135deg, ${c.c}, #00000033)` }} />))}</div></fieldset>
            <label className="mt-6 block text-[13px] text-[#4A3A2C]">Khắc tên trên chai (tối đa 16 ký tự)
              <input value={config.name} maxLength={16} onChange={(e) => set({ name: e.target.value })} placeholder="Mạch Trầm" className="mt-2 w-full border-b border-[#1B140F]/30 bg-transparent py-2 text-[20px] italic [font-family:var(--f-tram-d)] focus:border-[#1B140F] focus:outline-none" /></label>
            <div className="mt-8 flex items-end justify-between gap-4">
              <div><p className="text-[12px] text-[#62442A]">Giá minh hoạ</p><p className="text-[28px] font-light tracking-[-0.02em] [font-family:var(--f-tram-d)]">{vnd(PRICE[config.size])}</p></div>
              <button type="button" onClick={() => setAdded(true)} className="rounded-full bg-[#1B140F] px-6 py-3.5 text-[15px] text-[#F7F2EA] transition hover:bg-[#5A3519]">Đặt chai này</button>
            </div>
            <p role="status" className="mt-3 min-h-5 text-[13px] text-[#62442A]">{added ? "Bản concept: chưa có giỏ hàng hay thanh toán thật." : ""}</p>
          </div>
        </section>

        <section data-ch className="flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
          <h2 className="max-w-[16ch] text-[clamp(2.6rem,6.5vw,6rem)] font-light leading-[0.95] tracking-[-0.035em] [font-family:var(--f-tram-d)]">Ngửi trước khi chọn.</h2>
          <p className="mt-6 max-w-[30rem] text-[17px] leading-relaxed text-[#F3E9DC]/75">Phòng thử hương mở cửa mỗi ngày. Đặt lịch 30 phút, người pha hương giới thiệu từng mẻ đang có.</p>
          <a href="#cau-hinh" className="mt-10 rounded-full bg-[#C9A266] px-8 py-4 text-[15px] text-[#16110D] transition hover:bg-[#E0BE86]">Đặt lịch thử hương</a>
        </section>
      </main>
      <footer className="relative z-10 border-t border-white/10 px-5 py-10 text-[13px] text-[#F3E9DC]/55 md:px-12">
        Mạch Trầm là thương hiệu hư cấu do BizForge dựng làm mẫu. Sản phẩm, giá và quy trình chỉ để minh hoạ. Cảnh 3D, khói và chai được dựng bằng code (Three.js, React Three Fiber).
      </footer>
    </div>
  );
}
