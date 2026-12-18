"use client";
/** BF-3D-001 Ghế Lá, L3 Selective 3D: one chair, a camera that tells its story, then the visitor takes over in the configurator. */
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { FABRICS, WOODS } from "./Furniture";
import type { Key } from "./ChairStage";

const ChairStage = dynamic(() => import("./ChairStage"), { ssr: false });

const KEYS: Key[] = [
  { pos: [2.5, 1.32, 3.05], target: [0.05, 0.44, 0] },
  { pos: [3.1, 0.72, 0.22], target: [0, 0.45, 0] },
  { pos: [2.4, 1.9, 2.5], target: [0, 0.62, 0], explode: 1 },
  { pos: [0.78, 0.6, 0.98], target: [0.16, 0.44, 0.3] },
  { pos: [2.3, 1.2, 2.9], target: [0.1, 0.42, 0.3] },
  { pos: [2.3, 1.7, 2.5], target: [0, 0.42, 0], dims: true },
];
const BASE = 12900000, WOOD_ADD = [0, 1800000], BOLSTER = 450000, OTTOMAN = 4200000;
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";

function Ch({ i, kicker, title, children, wide = false }: { i: number; kicker: string; title: React.ReactNode; children: React.ReactNode; wide?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <section data-ch className={`flex min-h-[78svh] items-end pb-[8svh] md:min-h-[100svh] md:items-center md:pb-0 ${wide ? "" : ""}`}>
      <motion.div initial={reduce ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ margin: "-25% 0px" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="w-full rounded-[22px] bg-[#E3DCD0]/88 p-5 backdrop-blur-md md:bg-transparent md:p-0 md:backdrop-blur-none">
        <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#8A4526]">{String(i).padStart(2, "0")} · {kicker}</p>
        <h2 className="mt-4 text-[clamp(2.2rem,4.2vw,4.2rem)] leading-[0.98] tracking-[-0.03em] [font-family:var(--f-ge-r)]">{title}</h2>
        <div className="mt-5 max-w-[30rem] text-[16px] leading-relaxed text-[#3D4A41] md:text-[17px]">{children}</div>
      </motion.div>
    </section>
  );
}

export function GheLaPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion() ?? false;
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0), [gl, setGl] = useState<boolean | null>(null), [lite, setLite] = useState(false);
  const [f, setF] = useState(0), [w, setW] = useState(0), [bolster, setBolster] = useState(false), [ottoman, setOttoman] = useState(false), [added, setAdded] = useState(false);
  useEffect(() => {
    const c = document.createElement("canvas"); setGl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    setLite(matchMedia("(max-width: 768px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);
  }, []);
  useEffect(() => {
    const secs = [...document.querySelectorAll<HTMLElement>("[data-ch]")]; let raf = 0;
    const read = () => {
      const y = scrollY + innerHeight * 0.5, tops = secs.map((s) => s.getBoundingClientRect().top + scrollY); let i = 0;
      while (i < tops.length - 1 && y >= tops[i + 1]) i++;
      const end = i < tops.length - 1 ? tops[i + 1] : tops[i] + secs[i].offsetHeight;
      const local = Math.min(1, Math.max(0, (y - tops[i]) / (end - tops[i]))), move = Math.max(0, (local - 0.5) / 0.5);
      progress.current = y < tops[0] ? 0 : Math.min(secs.length - 1, i + (i < secs.length - 1 ? move : 0)); setChapter(Math.round(progress.current)); raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); }; read();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const price = BASE + WOOD_ADD[w] + (bolster ? BOLSTER : 0) + (ottoman ? OTTOMAN : 0);
  const pick = "rounded-full px-3.5 py-2 text-[14px] ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A4526]";
  const on = "bg-[#1E2A22] text-[#F6F2EB] ring-[#1E2A22]", off = "ring-[#1E2A22]/25 hover:ring-[#1E2A22]";
  const touch = () => setAdded(false);

  return (
    <div className="bg-[#E3DCD0] text-[#1E2A22] [font-family:var(--f-ge-s)]">
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 md:px-10">
        <a href={`/${lang}/concepts/ghe-la`} className="text-[22px] italic tracking-[-0.01em] [font-family:var(--f-ge-r)]">Ghế Lá</a>
        <nav className="hidden gap-8 text-[14px] md:flex"><a href="#cau-hinh">Tuỳ chọn</a><a href="#xuong">Xưởng</a><a href="#showroom">Showroom</a></nav>
        <a href="#cau-hinh" className="rounded-full bg-[#1E2A22] px-4 py-2 text-[13px] text-[#F6F2EB]">Đặt ghế</a>
      </header>

      <div className="relative md:grid md:grid-cols-12">
        <div className="sticky top-0 z-0 h-[56svh] md:order-2 md:col-span-7 md:h-[100svh]">
          {gl === false ? <img src="/concepts/ghela/photos/s-hero-1600.webp" alt="Ghế Lá N°1, vải bouclé kem, khung sồi" className="h-full w-full object-cover" /> :
            gl && <ChairStage progress={progress} keys={KEYS} finish={{ fabric: FABRICS[f].c, wood: WOODS[w].c }} bolster={bolster} ottoman={ottoman} free={chapter === 4} lite={lite} still={reduce} bg="#E3DCD0" />}
          <p aria-hidden className="pointer-events-none absolute bottom-4 right-5 text-[12px] text-[#4A564D]">{chapter === 4 ? "Kéo để xoay ghế" : "Mô hình 3D dựng bằng code"}</p>
        </div>

        <main className="relative z-10 px-5 md:order-1 md:col-span-5 md:pl-10 md:pr-6">
          <section data-ch className="-mx-2 mt-[-6svh] flex min-h-[50svh] flex-col justify-end rounded-[22px] bg-[#E3DCD0]/90 px-2 pb-10 pt-6 backdrop-blur-md md:mx-0 md:mt-0 md:min-h-[100svh] md:justify-center md:rounded-none md:bg-transparent md:p-0 md:backdrop-blur-none">
            <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#8A4526]">Ghế thư giãn N°1 · Xưởng Bình Dương</p>
            <h1 className="mt-5 text-[clamp(3.2rem,6.4vw,6.4rem)] leading-[0.92] tracking-[-0.04em] [font-family:var(--f-ge-r)]">Ngồi lâu,<br /><i className="text-[#8A4526]">vẫn nhẹ.</i></h1>
            <p className="mt-6 max-w-[27rem] text-[17px] leading-relaxed text-[#3D4A41]">Khung gỗ uốn một dải, đệm lò xo túi, vải bouclé tháo giặt được. Cuộn để xem chiếc ghế được làm thế nào, rồi chọn phiên bản của bạn.</p>
          </section>
          <Ch i={1} kicker="Khung" title={<>Một dải gỗ, <i>uốn từ chân lên tay</i>.</>}>Chân trước, tay vịn và chân sau là một đường liền. Không ốc lộ, không góc vuông chạm vào người ngồi.</Ch>
          <Ch i={2} kicker="Ba lớp" title={<>Mở ra, <i>không lớp nào giấu</i>.</>}>
            <ul className="space-y-2"><li><b>Khung:</b> sồi hoặc óc chó ghép mộng.</li><li><b>Đai chun:</b> năm dải đan ngang, giữ đệm không võng.</li><li><b>Đệm:</b> mút D40 và lò xo túi, bọc vải có khoá kéo.</li></ul>
          </Ch>
          <Ch i={3} kicker="Đường viền" title={<>Viền may tay <i>ôm theo mép đệm</i>.</>}>Mỗi tấm đệm có hai đường viền trên và dưới, giữ form góc sau nhiều năm ngồi.</Ch>

          <section id="cau-hinh" data-ch className="flex min-h-[100svh] items-end pb-[6svh] md:items-center md:pb-0">
            <div className="w-full rounded-[22px] bg-[#F6F2EB]/92 p-5 shadow-[0_30px_80px_-40px_rgba(30,42,34,.5)] backdrop-blur-md md:p-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-[#8A4526]">04 · Phiên bản của bạn</p>
              <h2 className="mt-3 text-[clamp(2rem,3vw,2.8rem)] leading-none tracking-[-0.03em] [font-family:var(--f-ge-r)]">Chọn vải, gỗ, <i>rồi xoay xem</i>.</h2>
              <fieldset className="mt-6"><legend className="text-[13px] text-[#3D4A41]">Vải: <b>{FABRICS[f].n}</b></legend>
                <div className="mt-2 flex flex-wrap gap-2">{FABRICS.map((x, i) => (
                  <button key={x.k} type="button" aria-pressed={i === f} onClick={() => { setF(i); touch(); }} className={`${pick} flex items-center gap-2 ${i === f ? on : off}`}>
                    <span className="size-4 rounded-full ring-1 ring-black/15" style={{ background: x.c }} />{x.n}</button>))}</div></fieldset>
              <fieldset className="mt-5"><legend className="text-[13px] text-[#3D4A41]">Gỗ: <b>{WOODS[w].n}</b></legend>
                <div className="mt-2 flex flex-wrap gap-2">{WOODS.map((x, i) => (
                  <button key={x.k} type="button" aria-pressed={i === w} onClick={() => { setW(i); touch(); }} className={`${pick} flex items-center gap-2 ${i === w ? on : off}`}>
                    <span className="size-4 rounded-full" style={{ background: x.c }} />{x.n}{WOOD_ADD[i] ? ` +${vnd(WOOD_ADD[i])}` : ""}</button>))}</div></fieldset>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" aria-pressed={bolster} onClick={() => { setBolster(!bolster); touch(); }} className={`${pick} ${bolster ? on : off}`}>Gối tựa tròn +{vnd(BOLSTER)}</button>
                <button type="button" aria-pressed={ottoman} onClick={() => { setOttoman(!ottoman); touch(); }} className={`${pick} ${ottoman ? on : off}`}>Kèm đôn gác chân +{vnd(OTTOMAN)}</button>
              </div>
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-[#1E2A22]/15 pt-5">
                <div><p className="text-[12px] text-[#4A564D]">Giá minh hoạ</p><p className="text-[28px] tabular-nums tracking-[-0.02em] [font-family:var(--f-ge-r)]">{vnd(price)}</p></div>
                <button type="button" onClick={() => setAdded(true)} className="rounded-full bg-[#1E2A22] px-6 py-3.5 text-[15px] font-semibold text-[#F6F2EB] hover:bg-[#2F4236]">Đặt ghế này</button>
              </div>
              <p role="status" className="mt-2 min-h-5 text-[13px] text-[#8A4526]">{added ? "Bản concept: chưa có giỏ hàng hay thanh toán thật." : ""}</p>
            </div>
          </section>

          <Ch i={5} kicker="Kích thước" title={<>Vừa phòng khách <i>căn hộ</i>.</>}>Rộng 78, sâu 80, cao 94 cm. Mặt ngồi 46 cm, hợp người cao 1m50 đến 1m85. Đôn gác chân 56 × 42 cm.</Ch>
        </main>
      </div>

      <section id="xuong" className="relative z-10 bg-[#1E2A22] text-[#EDE7DC]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <h2 className="text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[0.98] tracking-[-0.03em] [font-family:var(--f-ge-r)] md:col-span-5">Hai mươi mốt ngày, <i className="text-[#D9A27E]">một người thợ</i>.</h2>
          <ol className="grid gap-8 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            {[["Ngày 1–6", "Chọn gỗ, uốn hơi nước, để khô."], ["Ngày 7–12", "Ghép mộng, chà nhám, lau dầu ba lớp."], ["Ngày 13–18", "Cắt vải, may viền, nhồi đệm."], ["Ngày 19–21", "Lắp, kiểm tra, giao và đặt ghế tận phòng."]].map(([d, t]) => (
              <li key={d} className="border-t border-[#EDE7DC]/20 pt-4"><p className="text-[13px] tabular-nums text-[#D9A27E]">{d}</p><p className="mt-2 text-[17px] leading-relaxed">{t}</p></li>))}
          </ol>
        </div>
      </section>
      <section id="showroom" className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 text-center md:px-10">
        <h2 className="text-[clamp(2.2rem,4vw,3.6rem)] tracking-[-0.03em] [font-family:var(--f-ge-r)]">Ngồi thử trước, <i>rồi hãy đặt</i>.</h2>
        <p className="mx-auto mt-4 max-w-[34rem] text-[16px] text-[#3D4A41]">Showroom mở cửa mỗi ngày. Địa chỉ, giờ mở cửa và giá trong bản mẫu là minh hoạ.</p>
      </section>
      <footer className="relative z-10 px-5 pb-16 text-center text-[13px] text-[#4A564D]">Ghế Lá là thương hiệu giả định trong bản mẫu của BizForge. Ghế, đôn và cảnh 3D được dựng bằng code (Three.js, React Three Fiber); ánh sáng HDRI CC0 từ Poly Haven.</footer>
    </div>
  );
}
