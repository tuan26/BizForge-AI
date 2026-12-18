"use client";
/**
 * BF-CORP-001 Hekura Precision, L3 Selective 3D: one machined flange assembly carries the story.
 * Scroll walks the camera through overview, section cut, tolerances, exploded assembly and CMM inspection;
 * then the visitor rotates the part, picks material and finish, and sees an illustrative lead time.
 */
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { LIFT, MATERIALS, type MatKey, type PKey } from "./spec";

const PartStage = dynamic(() => import("./PartStage"), { ssr: false, loading: () => <div className="grid h-full place-items-center text-[12px] text-white/50 [font-family:var(--f-hek-m)]">đang tải mô hình 3D…</div> });

const y = LIFT;
const KEYS: PKey[] = [
  { pos: [3.9, y + 2.6, 4.4], target: [0, y + 0.25, 0] },
  { pos: [1.1, y + 1.6, 6.6], target: [0, y + 0.1, 0], cut: 1 },
  { pos: [3.7, y + 3.6, 4.3], target: [0, y + 0.2, 0], tol: 1 },
  { pos: [4.6, y + 1.5, 4.6], target: [0, y + 0.5, 0], explode: 1 },
  { pos: [3.5, y + 2.9, 4.0], target: [0.2, y + 0.35, 0.2], probe: 1 },
  { pos: [3.6, y + 2.4, 4.2], target: [0, y + 0.3, 0] },
];
const MKEYS = Object.keys(MATERIALS) as MatKey[];
const FINISH = ["Tiện tinh Ra 0.4", "Phun cát mờ"] as const;
const mono = "[font-family:var(--f-hek-m)]";

function Ch({ i, kicker, title, children }: { i: number; kicker: string; title: React.ReactNode; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <section data-ch className="flex min-h-[80svh] items-end pb-[8svh] md:min-h-[100svh] md:items-center md:pb-0">
      <motion.div initial={reduce ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ margin: "-25% 0px" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full border border-white/10 bg-[#0D1015]/85 p-5 backdrop-blur-md md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
        <p className={`text-[12px] uppercase tracking-[0.18em] text-[#8FA2FF] ${mono}`}>{String(i).padStart(2, "0")} / {kicker}</p>
        <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.8rem)] font-bold leading-[0.98] tracking-[-0.04em]">{title}</h2>
        <div className="mt-5 max-w-[30rem] text-[16px] leading-relaxed text-white/70 md:text-[17px]">{children}</div>
      </motion.div>
    </section>
  );
}

export function HekuraPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion() ?? false;
  const progress = useRef(0);
  const [chapter, setChapter] = useState(0), [gl, setGl] = useState<boolean | null>(null), [lite, setLite] = useState(false);
  const [mat, setMat] = useState<MatKey>("sus304"), [finish, setFinish] = useState<0 | 1>(0), [qty, setQty] = useState(50), [sent, setSent] = useState(false);
  useEffect(() => {
    const c = document.createElement("canvas"); setGl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    setLite(matchMedia("(max-width: 768px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);
  }, []);
  useEffect(() => {
    const secs = [...document.querySelectorAll<HTMLElement>("[data-ch]")]; let raf = 0;
    const read = () => {
      const yy = scrollY + innerHeight * 0.5, tops = secs.map((s) => s.getBoundingClientRect().top + scrollY); let i = 0;
      while (i < tops.length - 1 && yy >= tops[i + 1]) i++;
      const end = i < tops.length - 1 ? tops[i + 1] : tops[i] + secs[i].offsetHeight;
      const local = Math.min(1, Math.max(0, (yy - tops[i]) / (end - tops[i]))), move = Math.max(0, (local - 0.5) / 0.5);
      progress.current = yy < tops[0] ? 0 : Math.min(secs.length - 1, i + (i < secs.length - 1 ? move : 0)); setChapter(Math.round(progress.current)); raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); }; read();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  // Illustrative lead time only: no unit prices are shown for a machining shop without a drawing.
  const lead = (qty <= 10 ? 5 : qty <= 100 ? 9 : qty <= 500 ? 14 : 21) + (mat === "ti" ? 4 : 0) + (mat === "al6061" ? 2 : 0) + finish;
  const pick = `px-3.5 py-2 text-[13px] ring-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FA2FF] ${mono}`;
  const on = "bg-white text-[#0B1220] ring-white", off = "text-white/80 ring-white/25 hover:ring-white";
  const field = "mt-1.5 w-full border-b border-[#0B1220]/25 bg-transparent py-2.5 text-[16px] focus:border-[#2340FF] focus:outline-none";

  return (
    <div className="bg-[#0D1015] text-white [font-family:var(--f-hek-s)]">
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-4 md:px-10">
        <a href={`/${lang}/concepts/hekura`} className="flex items-center gap-2.5 text-[18px] font-bold tracking-[-0.02em]"><span className="grid size-7 place-items-center bg-[#2340FF] text-[13px]">H</span>Hekura Precision</a>
        <nav className={`hidden gap-8 text-[13px] text-white/70 md:flex ${mono}`}><a href="#cau-hinh">VẬT LIỆU</a><a href="#nang-luc">NĂNG LỰC</a><a href="#bao-gia">BÁO GIÁ</a></nav>
        <a href="#bao-gia" className="bg-[#2340FF] px-4 py-2 text-[13px] font-medium hover:bg-[#1A31CC]">Gửi bản vẽ</a>
      </header>

      <div className="relative md:grid md:grid-cols-12">
        <div className="sticky top-0 z-0 h-[56svh] md:order-2 md:col-span-7 md:h-[100svh]">
          {gl === false ? <div className="grid h-full place-items-center px-8 text-center text-white/60">Trình duyệt không bật WebGL. Bích nối Ø320, SUS304, 8 bulông M16.</div> :
            gl && <PartStage progress={progress} keys={KEYS} mat={mat} finish={finish} free={chapter === 5} lite={lite} still={reduce} />}
          <div aria-hidden className={`pointer-events-none absolute bottom-4 left-5 right-5 flex justify-between text-[11px] text-white/45 ${mono}`}>
            <span>BF-01 · BÍCH NỐI Ø320 · {MATERIALS[mat].n.toUpperCase()}</span><span>{chapter === 5 ? "KÉO ĐỂ XOAY" : `${chapter + 1}/6`}</span>
          </div>
        </div>

        <main className="relative z-10 px-5 md:order-1 md:col-span-5 md:pl-10 md:pr-6">
          <section data-ch className="-mx-2 mt-[-6svh] flex min-h-[50svh] flex-col justify-end bg-[#0D1015]/90 px-2 pb-10 pt-6 backdrop-blur-md md:mx-0 md:mt-0 md:min-h-[100svh] md:justify-center md:bg-transparent md:p-0 md:backdrop-blur-none">
            <p className={`text-[12px] tracking-[0.18em] text-[#8FA2FF] ${mono}`}>GIA CÔNG CNC · ĐO KIỂM CMM · BẮC NINH</p>
            <h1 className="mt-5 text-[clamp(2.6rem,5.2vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.05em]">Đúng bản vẽ, <span className="text-[#8FA2FF]">đến từng micromet.</span></h1>
            <p className="mt-6 max-w-[28rem] text-[17px] leading-relaxed text-white/70">Cuộn để xem một bích nối được cắt, đo và lắp như thế nào. Sau đó tự xoay chi tiết và chọn vật liệu.</p>
          </section>
          <Ch i={1} kicker="Mặt cắt" title={<>Cắt đôi để thấy <span className="text-[#F0663A]">bên trong</span>.</>}>Mặt cắt cho thấy lỗ trục Ø109, vai trục tiện liền một lần gá và gioăng làm kín. Kỹ sư kiểm tra bản vẽ bằng chính góc nhìn này trước khi báo giá.</Ch>
          <Ch i={2} kicker="Dung sai" title={<>Mỗi kích thước <span className="text-[#8FA2FF]">có một con số</span>.</>}>
            <ul className={`space-y-2 text-[14px] ${mono}`}><li>Ø320 h7 · +0 / −0,057</li><li>Ø200 g6 · Ra 0,4 µm</li><li>8 × Ø20 · PCD 256 ± 0,02</li><li>Độ phẳng mặt A · 0,01</li></ul>
          </Ch>
          <Ch i={3} kicker="Lắp ráp" title={<>Năm chi tiết, <span className="text-[#8FA2FF]">một đầu mối</span>.</>}>Trục, bích, moay-ơ, gioăng và tám bulông M16 có ren được gia công, kiểm và đóng gói cùng một lô.</Ch>
          <Ch i={4} kicker="Đo kiểm CMM" title={<>Đo trước khi <span className="text-[#7CF29A]">giao</span>.</>}>Đầu dò chạm từng điểm theo bản vẽ. Mỗi lô có báo cáo đo đi kèm, sai số máy đo ± 2 µm (số liệu minh hoạ).</Ch>

          <section id="cau-hinh" data-ch className="flex min-h-[100svh] items-end pb-[6svh] md:items-center md:pb-0">
            <div className="w-full border border-white/15 bg-[#151A22]/92 p-5 backdrop-blur-md md:p-7">
              <p className={`text-[12px] tracking-[0.18em] text-[#8FA2FF] ${mono}`}>05 / VẬT LIỆU & BỀ MẶT</p>
              <h2 className="mt-3 text-[clamp(1.8rem,2.8vw,2.6rem)] font-bold leading-none tracking-[-0.04em]">Chọn vật liệu, rồi xoay xem.</h2>
              <fieldset className="mt-6"><legend className="text-[13px] text-white/60">Vật liệu: <b className="text-white">{MATERIALS[mat].n}</b></legend>
                <div className="mt-2 flex flex-wrap gap-2">{MKEYS.map((k) => (
                  <button key={k} type="button" aria-pressed={k === mat} onClick={() => setMat(k)} className={`${pick} flex items-center gap-2 ${k === mat ? on : off}`}>
                    <span className="size-3.5 rounded-full ring-1 ring-black/20" style={{ background: MATERIALS[k].color }} />{MATERIALS[k].n}</button>))}</div></fieldset>
              <fieldset className="mt-5"><legend className="text-[13px] text-white/60">Bề mặt</legend>
                <div className="mt-2 flex flex-wrap gap-2">{FINISH.map((n, i) => (
                  <button key={n} type="button" aria-pressed={i === finish} onClick={() => setFinish(i as 0 | 1)} className={`${pick} ${i === finish ? on : off}`}>{n}</button>))}</div></fieldset>
              <label className="mt-5 block text-[13px] text-white/60">Số lượng: <b className={`text-white ${mono}`}>{qty}</b>
                <input type="range" min={1} max={1000} value={qty} onChange={(e) => setQty(+e.target.value)} className="mt-2 w-full accent-[#2340FF]" /></label>
              <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/15 pt-5">
                <div><p className="text-[12px] text-white/50">Thời gian gia công ước tính</p><p className={`text-[30px] tabular-nums tracking-[-0.02em] ${mono}`}>{lead} ngày</p></div>
                <a href="#bao-gia" className="bg-[#2340FF] px-5 py-3 text-[14px] font-medium hover:bg-[#1A31CC]">Báo giá theo bản vẽ</a>
              </div>
              <p className="mt-2 text-[12px] text-white/60">Số ngày là minh hoạ. Giá chỉ báo sau khi kỹ sư xem bản vẽ.</p>
            </div>
          </section>
        </main>
      </div>

      <section id="nang-luc" className="relative z-10 border-t border-white/10 bg-[#0B0E13]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1] tracking-[-0.04em]">Một xưởng, bốn công đoạn, một đầu mối.</h2>
          <div className="mt-14 grid border-t border-white/15 md:grid-cols-2 lg:grid-cols-4">
            {[["Phay CNC 5 trục", "Khuôn, cánh bơm, bích nối trong một lần gá.", "800 × 600 × 500 mm"], ["Tiện CNC", "Trục, bạc, ren theo bản vẽ, từ mẫu thử đến loạt nhỏ.", "Ø tối đa 420 mm"], ["Mài phẳng & tròn", "Bề mặt lắp ghép cần độ nhám thấp.", "Ra ≤ 0,4 µm"], ["Đo CMM", "Báo cáo đo kèm mỗi lô.", "± 2 µm"]].map(([t, d, s]) => (
              <div key={t} className="border-b border-white/15 py-8 md:pr-8 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
                <h3 className="text-[21px] font-bold tracking-[-0.02em]">{t}</h3><p className="mt-3 text-[15px] leading-relaxed text-white/65">{d}</p><p className={`mt-6 text-[13px] text-[#8FA2FF] ${mono}`}>{s}</p>
              </div>))}
          </div>
        </div>
      </section>

      <section id="bao-gia" className="relative z-10 bg-[#EEF0F3] text-[#0B1220]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5"><h2 className="text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1] tracking-[-0.04em]">Gửi bản vẽ, nhận báo giá.</h2>
            <p className="mt-5 max-w-[28rem] text-[17px] leading-relaxed text-[#3B4456]">Kỹ sư phụ trách phản hồi trong giờ làm việc. Vật liệu đã chọn: <b>{MATERIALS[mat].n}</b>, {qty} chi tiết.</p></div>
          {sent ? <p role="status" className="self-center border-l-4 border-[#2340FF] bg-white p-6 text-[17px] lg:col-span-6 lg:col-start-7">Đã ghi nhận (bản mẫu: biểu mẫu không gửi dữ liệu đi đâu).</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              <label className="text-[13px] text-[#5B6474]">Công ty<input required className={field} /></label>
              <label className="text-[13px] text-[#5B6474]">Email hoặc điện thoại<input required className={field} /></label>
              <label className="text-[13px] text-[#5B6474] sm:col-span-2">Bản vẽ (STEP, PDF)<input type="file" accept=".step,.stp,.pdf" className={`${field} file:mr-4 file:border-0 file:bg-[#0B1220] file:px-3 file:py-1.5 file:text-white`} /></label>
              <button className="bg-[#2340FF] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[#1A31CC] sm:col-span-2 sm:justify-self-start">Gửi yêu cầu</button>
            </form>)}
        </div>
      </section>
      <footer className="relative z-10 bg-[#EEF0F3] px-5 pb-12 text-[13px] text-[#5B6474] md:px-10">Hekura Precision là thương hiệu giả định trong bản mẫu của BizForge. Chi tiết máy dựng bằng code (Three.js, React Three Fiber), ánh sáng HDRI CC0 từ Poly Haven. Thông số máy và dung sai chỉ để minh hoạ.</footer>
    </div>
  );
}
