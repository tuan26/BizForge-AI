"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const Part3D = dynamic(() => import("./Part3D"), { ssr: false, loading: () => <div className="grid h-full place-items-center text-[13px] text-[#5B6474] [font-family:var(--f-hek-m)]">đang tải mô hình 3D…</div> });

const caps = [
  { t: "Phay CNC 5 trục", d: "Chi tiết phức tạp trong một lần gá: khuôn, cánh bơm, bích nối.", spec: "Hành trình 800 × 600 × 500 mm" },
  { t: "Tiện CNC", d: "Trục, bạc, ren theo bản vẽ, từ mẫu thử đến loạt nhỏ.", spec: "Ø tối đa 420 mm" },
  { t: "Mài phẳng & mài tròn", d: "Bề mặt lắp ghép cần độ nhám thấp.", spec: "Ra ≤ 0,4 µm" },
  { t: "Kiểm tra CMM", d: "Báo cáo đo kèm mỗi lô, theo bản vẽ khách hàng.", spec: "Sai số đo ± 2 µm" },
];
const field = "mt-1.5 w-full border-b border-[#0B1220]/25 bg-transparent py-2.5 text-[16px] focus:border-[#2340FF] focus:outline-none";

export function HekuraPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [exploded, setExploded] = useState(0);
  const [sent, setSent] = useState(false);
  return (
    <div className="min-h-dvh bg-[#EEF0F3] text-[#0B1220] [font-family:var(--f-hek-s)]">
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10">
        <a href={`/${lang}/concepts/hekura`} className="flex items-center gap-2.5 text-[19px] font-bold tracking-[-0.02em]"><span className="grid size-7 place-items-center bg-[#2340FF] text-[13px] text-white">H</span>Hekura Precision</a>
        <nav className="hidden gap-8 text-[14px] md:flex"><a href="#nang-luc">Năng lực</a><a href="#quy-trinh">Quy trình</a><a href="#bao-gia">Báo giá</a></nav>
        <a href="#bao-gia" className="bg-[#0B1220] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#2340FF]">Gửi bản vẽ</a>
      </header>

      <section className="mx-auto grid max-w-[1440px] gap-6 px-5 pb-16 pt-6 md:px-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h1 className="text-[clamp(2.5rem,5.4vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.045em]">Gia công chính xác cho nhà máy không được phép chờ.</h1>
          <p className="mt-6 max-w-[30rem] text-[18px] leading-relaxed text-[#3B4456]">Hekura nhận bản vẽ, báo giá trong 24 giờ làm việc và giao chi tiết kèm báo cáo đo cho từng lô.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#bao-gia" className="bg-[#2340FF] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[#1A31CC]">Yêu cầu báo giá</a>
            <a href="#nang-luc" className="px-6 py-3.5 text-[15px] font-medium ring-1 ring-[#0B1220]/30 hover:bg-white">Xem năng lực máy</a>
          </div>
        </div>
        <div className="relative lg:col-span-7">
          <div className="relative aspect-[4/3] w-full bg-[radial-gradient(circle_at_50%_40%,#FFFFFF,#E2E6EC_70%)]">
            <Part3D exploded={exploded} />
            <div className="pointer-events-none absolute left-4 top-4 space-y-1 text-[12px] text-[#3B4456] [font-family:var(--f-hek-m)]">
              <p>BÍCH NỐI · THÉP SUS304</p><p>Ø320 · 8 × M16</p><p>Dung sai ± 0,01 mm</p>
            </div>
            <label className="absolute bottom-4 left-4 right-4 flex items-center gap-4 bg-white/80 px-4 py-3 text-[13px] backdrop-blur [font-family:var(--f-hek-m)]">
              Tách chi tiết
              <input type="range" min={0} max={1} step={0.01} value={exploded} onChange={(e) => setExploded(+e.target.value)} className="flex-1 accent-[#2340FF]" aria-label="Tách chi tiết bulông" />
            </label>
          </div>
          <p className="mt-2 text-[12px] text-[#5B6474]">Kéo để xoay mô hình. Mô hình dựng bằng code, minh hoạ cho bản mẫu.</p>
        </div>
      </section>

      <section id="nang-luc" className="bg-[#0B1220] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <h2 className="max-w-[18ch] text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1] tracking-[-0.04em]">Một xưởng, bốn công đoạn, một đầu mối.</h2>
          <div className="mt-14 grid border-t border-white/15 md:grid-cols-2 lg:grid-cols-4">
            {caps.map((c, i) => (
              <motion.div key={c.t} initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ delay: i * 0.08, duration: 0.6 }}
                className="border-b border-white/15 py-8 md:pr-8 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
                <h3 className="text-[22px] font-bold tracking-[-0.02em]">{c.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/70">{c.d}</p>
                <p className="mt-6 text-[13px] text-[#8FA2FF] [font-family:var(--f-hek-m)]">{c.spec}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="quy-trinh" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <h2 className="text-[clamp(2rem,4vw,3.6rem)] font-bold tracking-[-0.04em]">Từ bản vẽ đến lô hàng</h2>
        <ol className="mt-12 grid gap-px bg-[#0B1220]/15 md:grid-cols-4">
          {["Gửi bản vẽ STEP/PDF", "Báo giá và tiến độ", "Gia công, đo kiểm từng lô", "Giao hàng kèm báo cáo đo"].map((t, i) => (
            <li key={t} className="bg-[#EEF0F3] p-6"><p className="text-[13px] text-[#2340FF] [font-family:var(--f-hek-m)]">BƯỚC {i + 1}</p><p className="mt-3 text-[19px] font-bold leading-snug">{t}</p></li>
          ))}
        </ol>
      </section>

      <section id="bao-gia" className="border-t border-[#0B1220]/15 bg-white">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5"><h2 className="text-[clamp(2rem,4vw,3.6rem)] font-bold leading-[1] tracking-[-0.04em]">Yêu cầu báo giá</h2>
            <p className="mt-5 max-w-[28rem] text-[17px] leading-relaxed text-[#3B4456]">Điền vật liệu, số lượng và hạn giao. Kỹ sư phụ trách phản hồi trong giờ làm việc.</p></div>
          {sent ? <p role="status" className="self-center border-l-4 border-[#2340FF] bg-[#EEF0F3] p-6 text-[17px] lg:col-span-6 lg:col-start-7">Đã ghi nhận (bản mẫu: biểu mẫu không gửi dữ liệu đi đâu).</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-6 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              <label className="text-[13px] text-[#5B6474]">Công ty<input required className={field} /></label>
              <label className="text-[13px] text-[#5B6474]">Email hoặc điện thoại<input required className={field} /></label>
              <label className="text-[13px] text-[#5B6474]">Vật liệu<select className={field}><option>Thép SUS304</option><option>Nhôm 6061</option><option>Thép C45</option><option>Đồng</option><option>Khác</option></select></label>
              <label className="text-[13px] text-[#5B6474]">Số lượng<input type="number" min={1} defaultValue={50} className={`${field} tabular-nums`} /></label>
              <label className="text-[13px] text-[#5B6474] sm:col-span-2">Bản vẽ (STEP, PDF)<input type="file" accept=".step,.stp,.pdf" className={`${field} file:mr-4 file:border-0 file:bg-[#0B1220] file:px-3 file:py-1.5 file:text-white`} /></label>
              <button className="bg-[#2340FF] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[#1A31CC] sm:col-span-2 sm:justify-self-start">Gửi yêu cầu</button>
            </form>
          )}
        </div>
      </section>
      <footer className="mx-auto max-w-[1440px] px-5 py-10 text-[13px] text-[#5B6474] md:px-10">Hekura Precision là thương hiệu giả định trong bản mẫu. Thông số máy chỉ để minh hoạ.</footer>
    </div>
  );
}
