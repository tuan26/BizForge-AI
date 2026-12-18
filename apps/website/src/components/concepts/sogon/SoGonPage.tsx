"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-PRO-001 Sổ Gọn: an independent bookkeeper for household businesses and small companies.
// Ledger-paper look, a monthly-fee calculator, what's included, a free 20-minute call booking.
const C = { bg: "#FBFAF6", ink: "#14213D", blue: "#1D4ED8", yellow: "#FDE68A", mute: "#525C70", line: "rgba(20,33,61,.12)", rule: "rgba(29,78,216,.10)" };
const types = [
  { k: "Hộ kinh doanh", base: 800000, note: "Kê khai thuế khoán hoặc theo từng lần phát sinh" },
  { k: "Công ty mới thành lập", base: 1500000, note: "Năm đầu: đăng ký thuế, chữ ký số, hoá đơn điện tử" },
  { k: "Công ty đang hoạt động", base: 2000000, note: "Sổ sách, báo cáo tài chính, quyết toán năm" },
] as const;
const included = [
  ["Kê khai thuế định kỳ", "Tháng hoặc quý tuỳ loại hình. Bạn nhận bản nháp để xem trước khi nộp."],
  ["Hoá đơn điện tử", "Xuất, điều chỉnh, lưu trữ. Gửi ảnh chứng từ qua Zalo là đủ."],
  ["Lương và bảo hiểm", "Bảng lương, bảo hiểm xã hội, thuế thu nhập cá nhân cho nhân viên."],
  ["Báo cáo một trang mỗi tháng", "Doanh thu, chi phí, tiền thuế sắp nộp. Không thuật ngữ."],
];
const vnd = (n: number) => n.toLocaleString("vi-VN") + " đ";
const slots = ["T3 · 9:00", "T3 · 14:00", "T4 · 10:00", "T5 · 15:30", "T6 · 9:00", "T6 · 16:00"];

export function SoGonPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [t, setT] = useState(0); const [inv, setInv] = useState(40); const [staff, setStaff] = useState(2); const [vat, setVat] = useState(true);
  const [slot, setSlot] = useState<string | null>(null); const [sent, setSent] = useState(false);
  const fee = Math.round((types[t].base + Math.max(0, inv - 20) * 12000 + staff * 150000 + (vat && t > 0 ? 300000 : 0)) / 50000) * 50000;
  const rows = [["Phí cơ bản", types[t].base], ["Hoá đơn trên 20 / tháng", Math.max(0, inv - 20) * 12000], [`Lương, bảo hiểm · ${staff} người`, staff * 150000], ...(t > 0 ? [["Thuế GTGT theo tháng", vat ? 300000 : 0]] : [])] as [string, number][];
  return (
    <div className="min-h-dvh [font-family:var(--f-sg-s)]" style={{ background: C.bg, color: C.ink, backgroundImage: `repeating-linear-gradient(transparent 0 39px, ${C.rule} 39px 40px)` }}>
      <header className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/so-gon`} className="flex items-center gap-2 text-[20px] font-semibold [font-family:var(--f-sg-r)]"><span aria-hidden className="inline-block h-5 w-1.5" style={{ background: C.blue }} />Sổ Gọn</a>
        <nav aria-label="Sổ Gọn" className="hidden gap-7 text-[15px] md:flex"><a href="#phi" className="hover:underline">Tính phí</a><a href="#gom" className="hover:underline">Bao gồm</a><a href="#goi" className="hover:underline">Gọi tư vấn</a></nav>
        <a href="#goi" className="inline-flex min-h-10 items-center rounded-[8px] px-4 text-[15px] font-semibold text-white" style={{ background: C.blue }}>Gọi 20 phút</a>
      </header>
      <main>
        <section className="mx-auto max-w-[1160px] px-5 pb-16 pt-14 md:px-8 md:pb-24 md:pt-24">
          <p className="text-[15px]" style={{ color: C.mute }}>Kế toán độc lập · hộ kinh doanh và công ty dưới 20 người</p>
          <h1 className="mt-4 max-w-[16ch] text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1.05] tracking-[-0.02em]">Sổ sách gọn, <span className="relative whitespace-nowrap"><motion.span aria-hidden className="absolute inset-x-[-4px] bottom-[6%] -z-0 h-[38%] origin-left" style={{ background: C.yellow }} initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }} /><span className="relative">thuế đúng hạn</span></span>, chủ shop ngủ ngon.</h1>
          <p className="mt-6 max-w-[36rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Bạn chụp chứng từ gửi Zalo. Tôi lo kê khai, hoá đơn, lương, báo cáo. Giá cố định mỗi tháng, biết trước từ hôm nay.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#phi" className="inline-flex min-h-12 items-center rounded-[10px] px-6 text-[16px] font-semibold text-white" style={{ background: C.ink }}>Tính phí của bạn</a><a href="#gom" className="inline-flex min-h-12 items-center rounded-[10px] px-6 text-[16px] font-semibold" style={{ boxShadow: `inset 0 0 0 1.5px ${C.ink}` }}>Xem việc tôi làm</a></div>
        </section>

        <section id="phi" className="border-y bg-white px-5 py-16 md:px-8 md:py-24" style={{ borderColor: C.line }}>
          <div className="mx-auto grid max-w-[1160px] gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.02em]">Tính phí trong 30 giây</h2>
              <fieldset className="mt-8"><legend className="text-[15px] font-semibold">Bạn là</legend>
                <div className="mt-3 grid gap-2">{types.map((x, i) => (
                  <label key={x.k} className="flex cursor-pointer items-start gap-3 rounded-[10px] p-4" style={{ boxShadow: `inset 0 0 0 ${t === i ? 2 : 1}px ${t === i ? C.blue : C.line}`, background: t === i ? "#F3F6FF" : "#fff" }}>
                    <input type="radio" name="sg-loai" checked={t === i} onChange={() => setT(i)} className="mt-1 accent-[#1D4ED8]" /><span><b className="text-[16px] font-semibold">{x.k}</b><span className="block text-[14px]" style={{ color: C.mute }}>{x.note}</span></span>
                  </label>))}</div>
              </fieldset>
              <label className="mt-8 block text-[15px] font-semibold">Hoá đơn mỗi tháng: <output className="tnum [font-family:var(--f-sg-r)]">{inv}</output><input type="range" min={0} max={200} step={5} value={inv} onChange={(e) => setInv(+e.target.value)} className="mt-3 block w-full accent-[#1D4ED8]" /></label>
              <label className="mt-6 block text-[15px] font-semibold">Nhân viên đóng bảo hiểm: <output className="tnum [font-family:var(--f-sg-r)]">{staff}</output><input type="range" min={0} max={20} value={staff} onChange={(e) => setStaff(+e.target.value)} className="mt-3 block w-full accent-[#1D4ED8]" /></label>
              {t > 0 && <label className="mt-6 flex items-center gap-3 text-[15px]"><input type="checkbox" checked={vat} onChange={(e) => setVat(e.target.checked)} className="size-5 accent-[#1D4ED8]" />Kê khai thuế GTGT theo tháng</label>}
            </div>
            <aside className="self-start rounded-[14px] p-6 md:p-8" style={{ background: C.ink, color: "#fff" }} aria-live="polite">
              <p className="text-[14px] text-white/70">Phí dự kiến mỗi tháng</p>
              <p className="tnum mt-2 text-[clamp(2.4rem,5vw,3.6rem)] font-semibold [font-family:var(--f-sg-r)]">{vnd(fee)}</p>
              <table className="mt-6 w-full text-[15px]"><caption className="sr-only">Cách tính phí</caption><tbody>
                {rows.map(([k, v]) => <tr key={k} className="border-t border-white/15"><th scope="row" className="py-2.5 text-left font-normal text-white/75">{k}</th><td className="tnum py-2.5 text-right [font-family:var(--f-sg-r)]">{v ? vnd(v) : "–"}</td></tr>)}
              </tbody></table>
              <p className="mt-5 text-[13px] text-white/60">Làm tròn đến 50.000 đ. Quyết toán năm tính riêng, báo trước khi làm.</p>
              <a href="#goi" className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-[10px] text-[16px] font-semibold" style={{ background: C.yellow, color: C.ink }}>Gọi 20 phút, miễn phí</a>
            </aside>
          </div>
        </section>

        <section id="gom" className="mx-auto max-w-[1160px] px-5 py-16 md:px-8 md:py-24">
          <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.02em]">Mỗi tháng, bạn nhận được</h2>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-[14px] md:grid-cols-2" style={{ background: C.line, boxShadow: `inset 0 0 0 1px ${C.line}` }}>
            {included.map(([k, s], i) => <li key={k} className="bg-white p-6 md:p-8"><span className="tnum text-[14px] [font-family:var(--f-sg-r)]" style={{ color: C.blue }}>0{i + 1}</span><h3 className="mt-2 text-[20px] font-semibold">{k}</h3><p className="mt-2 text-[16px] leading-relaxed" style={{ color: C.mute }}>{s}</p></li>)}
          </ul>
          <div className="mt-10 rounded-[14px] p-6 md:p-8" style={{ background: C.yellow }}>
            <p className="text-[13px] font-semibold uppercase tracking-[.12em]">Báo cáo mẫu · tháng 11</p>
            <dl className="mt-4 grid grid-cols-2 gap-6 md:grid-cols-4 [font-family:var(--f-sg-r)]">
              {[["Doanh thu", "186.400.000"], ["Chi phí", "121.750.000"], ["Lãi trước thuế", "64.650.000"], ["Thuế cần nộp quý này", "9.320.000"]].map(([k, v]) => <div key={k}><dt className="text-[14px] [font-family:var(--f-sg-s)]">{k}</dt><dd className="tnum mt-1 text-[clamp(1.2rem,2.2vw,1.7rem)] font-semibold">{v}</dd></div>)}
            </dl>
            <p className="mt-4 text-[13px]">Số liệu minh hoạ cho một cửa hàng giả định.</p>
          </div>
        </section>

        <section id="goi" className="border-t bg-white px-5 py-16 md:px-8 md:py-24" style={{ borderColor: C.line }}>
          <div className="mx-auto grid max-w-[1160px] gap-10 md:grid-cols-2">
            <div><h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.02em]">Gọi 20 phút</h2><p className="mt-4 max-w-[28rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Kể tôi nghe bạn đang bán gì, sổ sách đang ở đâu. Cuối cuộc gọi bạn có báo giá cố định, hoặc lời khuyên miễn phí nếu bạn tự làm được.</p></div>
            {sent ? <p role="status" className="self-start rounded-[12px] p-6 text-[17px]" style={{ background: "#F3F6FF" }}>Đã giữ lịch {slot}. (Bản mẫu: chưa gửi đi đâu.)</p> : (
              <form onSubmit={(e) => { e.preventDefault(); if (slot) setSent(true); }}>
                <fieldset><legend className="text-[15px] font-semibold">Chọn giờ tuần này</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">{slots.map((s) => <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)} className="tnum min-h-12 rounded-[10px] text-[15px] font-medium" style={slot === s ? { background: C.blue, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{s}</button>)}</div>
                </fieldset>
                <label className="mt-6 block text-[15px] font-semibold">Số điện thoại<input required inputMode="tel" className="mt-2 block h-12 w-full rounded-[10px] px-4 text-[16px] font-normal focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                <button disabled={!slot} className="mt-5 min-h-12 rounded-[10px] px-6 text-[16px] font-semibold text-white disabled:opacity-40" style={{ background: C.ink }}>{slot ? "Giữ lịch gọi" : "Chọn giờ trước"}</button>
              </form>)}
          </div>
        </section>
      </main>
      <footer className="px-5 pb-20 pt-6 text-center text-[13px]" style={{ color: C.mute }}>Sổ Gọn là dịch vụ giả định trong bản mẫu của BizForge. Phí và số liệu chỉ để minh hoạ, không phải tư vấn thuế.</footer>
    </div>
  );
}
