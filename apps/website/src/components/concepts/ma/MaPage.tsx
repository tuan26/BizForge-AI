"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { useDays } from "../useDays";

// BF-DENTAL-001 Mạ Dental: a family dental clinic. Public price ranges, a 4-step first visit, booking by service, day and time.
const C = { bg: "#F3F7F5", ink: "#0F2E2F", teal: "#0F5C5A", mint: "#CFE6DF", coral: "#FF7A59", mute: "#4E6564", line: "rgba(15,46,47,.12)" };

const groups = [
  { k: "Khám & vệ sinh", items: [["Khám tổng quát, chụp phim", "Miễn phí lần đầu"], ["Cạo vôi, đánh bóng", "250.000 – 400.000 đ"], ["Bôi fluor cho trẻ em", "150.000 đ"]] },
  { k: "Trám & điều trị", items: [["Trám răng thẩm mỹ", "300.000 – 600.000 đ / răng"], ["Điều trị tuỷ", "1.200.000 – 2.500.000 đ / răng"], ["Nhổ răng khôn", "1.500.000 – 3.000.000 đ"]] },
  { k: "Niềng răng", items: [["Mắc cài kim loại", "28 – 35 triệu đ"], ["Mắc cài sứ", "35 – 45 triệu đ"], ["Khay trong suốt", "Báo giá sau khi chụp phim"]] },
  { k: "Thẩm mỹ", items: [["Tẩy trắng tại phòng khám", "2.500.000 đ"], ["Mặt dán sứ", "6 – 9 triệu đ / răng"], ["Bọc sứ", "3 – 8 triệu đ / răng"]] },
] as const;
const steps = [
  ["Hỏi và nghe", "Bạn kể răng đang khó chịu ở đâu. Bác sĩ hỏi tiền sử, thuốc đang dùng."],
  ["Khám và chụp phim", "Ảnh trong miệng hiện ngay trên màn hình, bạn nhìn cùng bác sĩ."],
  ["Phác đồ có giá", "Mỗi bước điều trị ghi rõ chi phí và số buổi. Bạn mang về suy nghĩ."],
  ["Hẹn lại khi bạn sẵn sàng", "Không làm ngay nếu bạn chưa đồng ý. Nhắc lịch qua Zalo."],
];
const faq = [
  ["Lần đầu đến có mất phí không?", "Khám và chụp phim lần đầu miễn phí. Chi phí chỉ phát sinh khi bạn đồng ý điều trị."],
  ["Trẻ em mấy tuổi thì nên khám?", "Từ khi mọc chiếc răng đầu tiên. Phòng khám có ghế và giờ hẹn riêng cho trẻ, buổi chiều thứ Bảy."],
  ["Có trả góp khi niềng răng không?", "Có thể chia theo từng giai đoạn điều trị. Điều kiện cụ thể tư vấn khi khám."],
];
const services = ["Khám lần đầu", "Cạo vôi", "Trám răng", "Tư vấn niềng", "Tẩy trắng", "Đau răng, cần khám sớm"];
const slots = ["8:30", "9:30", "10:30", "14:00", "15:00", "16:00", "17:30", "18:30"];
const busy = (d: number, s: number) => (d * 7 + s * 3) % 5 === 0; // deterministic "already booked" pattern for the demo
const dow = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

function Smile({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Hình minh hoạ chiếc răng và mầm lá">
      <circle cx="200" cy="200" r="190" fill={C.mint} />
      <motion.g initial={reduce ? false : { y: 16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}>
        <path d="M130 120c25-20 55-14 70 0 15-14 45-20 70 0 28 22 22 70 10 105-8 24-12 55-22 78-6 14-22 14-26-2l-12-54c-4-16-36-16-40 0l-12 54c-4 16-20 16-26 2-10-23-14-54-22-78-12-35-18-83 10-105z" fill="#fff" stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
        <path d="M168 196c18 14 46 14 64 0" fill="none" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
        <circle cx="172" cy="168" r="6" fill={C.ink} /><circle cx="228" cy="168" r="6" fill={C.ink} />
      </motion.g>
      <motion.g style={{ originX: "200px", originY: "112px" }} initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}>
        <path d="M200 112c0-22 6-40 20-52" fill="none" stroke={C.teal} strokeWidth="5" strokeLinecap="round" />
        <path d="M220 62c14-18 38-20 50-14-4 16-24 30-50 14z" fill={C.teal} />
        <path d="M206 82c-10-16-30-20-42-14 4 14 22 26 42 14z" fill="#3E9C86" />
      </motion.g>
    </svg>
  );
}

export function MaPage({ lang }: { lang: string }) {
  const days = useDays(7, 0);
  const [g, setG] = useState(0);
  const [svc, setSvc] = useState(services[0]); const [day, setDay] = useState(0); const [slot, setSlot] = useState<string | null>(null);
  const [open, setOpen] = useState<number | null>(0); const [sent, setSent] = useState(false);
  const btn = "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold transition-colors";
  const d = days[day];
  return (
    <div className="min-h-dvh [font-family:var(--f-ma-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="sticky top-0 z-30 border-b backdrop-blur-md" style={{ borderColor: C.line, background: "rgba(243,247,245,.88)" }}>
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
          <a href={`/${lang}/concepts/ma-dental`} className="flex items-center gap-2 text-[19px] font-bold tracking-[-0.01em]"><span aria-hidden className="grid size-7 place-items-center rounded-full text-[13px] text-white" style={{ background: C.teal }}>M</span>Mạ Dental</a>
          <nav aria-label="Mạ Dental" className="hidden gap-7 text-[15px] md:flex"><a href="#bang-gia" className="hover:underline">Bảng giá</a><a href="#lan-dau" className="hover:underline">Lần đầu đến</a><a href="#hoi-dap" className="hover:underline">Hỏi đáp</a></nav>
          <a href="#dat-lich" className={`${btn} min-h-10 px-5 text-white`} style={{ background: C.teal }}>Đặt lịch</a>
        </div>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.15fr_1fr] md:px-8 md:pb-24 md:pt-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[13px] font-semibold" style={{ background: C.mint, color: C.teal }}><span className="size-2 rounded-full" style={{ background: C.coral }} />Nha khoa gia đình · mở đến 20:00</p>
            <h1 className="mt-6 text-[clamp(2.5rem,5.4vw,4.4rem)] font-bold leading-[1.04] tracking-[-0.03em]">Khám răng, <span className="font-normal italic [font-family:var(--f-ma-r)]" style={{ color: C.teal }}>không còn là việc</span> phải trì hoãn.</h1>
            <p className="mt-6 max-w-[34rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Giá ghi trước khi làm. Bác sĩ giải thích trên phim chụp. Bạn quyết định sau khi đã hiểu, không bị thúc ép.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#dat-lich" className={`${btn} text-white`} style={{ background: C.teal }}>Đặt lịch khám miễn phí</a>
              <a href="#bang-gia" className={`${btn} ring-1 hover:bg-white`} style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>Xem bảng giá</a>
            </div>
            <dl className="mt-10 grid max-w-[30rem] grid-cols-3 gap-4 border-t pt-6 text-[14px]" style={{ borderColor: C.line }}>
              {[["8:30–20:00", "Thứ Hai đến thứ Bảy"], ["15 phút", "Chờ tối đa khi có hẹn"], ["Zalo", "Nhắc lịch, gửi phim chụp"]].map(([a, b]) => <div key={a}><dt className="text-[17px] font-bold">{a}</dt><dd className="mt-1" style={{ color: C.mute }}>{b}</dd></div>)}
            </dl>
          </div>
          <Smile className="mx-auto w-full max-w-[420px]" />
        </section>

        <section id="bang-gia" className="border-t px-5 py-20 md:px-8" style={{ borderColor: C.line, background: "#fff" }}>
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div><p className="text-[13px] font-semibold uppercase tracking-[.12em]" style={{ color: C.teal }}>Bảng giá công khai</p><h2 className="mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-bold tracking-[-0.02em]">Biết giá trước khi ngồi lên ghế.</h2></div>
              <div role="tablist" aria-label="Nhóm dịch vụ" className="flex flex-wrap gap-2">
                {groups.map((x, i) => <button key={x.k} role="tab" type="button" aria-selected={g === i} aria-controls="ma-gia" onClick={() => setG(i)} className={`min-h-11 rounded-full px-4 text-[14px] font-semibold transition-colors ${g === i ? "text-white" : "hover:bg-black/5"}`} style={g === i ? { background: C.ink } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x.k}</button>)}
              </div>
            </div>
            <div id="ma-gia" role="tabpanel"><ul className="mt-10 divide-y border-y" style={{ borderColor: C.line }}>
              {groups[g].items.map(([n, p]) => <li key={n} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5" style={{ borderColor: C.line }}><span className="text-[18px] font-semibold">{n}</span><span className="tnum text-[17px]" style={{ color: C.teal }}>{p}</span></li>)}
            </ul></div>
            <p className="mt-4 text-[14px]" style={{ color: C.mute }}>Giá tham khảo. Chi phí cuối cùng ghi trong phác đồ sau khi khám, trước khi bạn đồng ý.</p>
          </div>
        </section>

        <section id="lan-dau" className="px-5 py-20 md:px-8">
          <div className="mx-auto max-w-[1200px]">
            <h2 className="max-w-[18ch] text-[clamp(1.9rem,3.6vw,3rem)] font-bold tracking-[-0.02em]">Lần đầu đến, <span className="font-normal italic [font-family:var(--f-ma-r)]">chuyện gì sẽ xảy ra?</span></h2>
            <ol className="mt-12 grid gap-4 md:grid-cols-4">
              {steps.map(([t, s], i) => (
                <li key={t} className="rounded-[20px] p-6" style={{ background: i === 2 ? C.teal : "#fff", color: i === 2 ? "#fff" : C.ink }}>
                  <span className="grid size-10 place-items-center rounded-full text-[15px] font-bold" style={{ background: i === 2 ? C.coral : C.mint, color: C.ink }}>{i + 1}</span>
                  <h3 className="mt-6 text-[19px] font-bold">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed" style={{ opacity: 0.82 }}>{s}</p>
                </li>))}
            </ol>
          </div>
        </section>

        <section id="dat-lich" className="px-5 pb-20 md:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-10 rounded-[28px] p-6 md:grid-cols-[.8fr_1.2fr] md:p-12" style={{ background: C.ink, color: "#fff" }}>
            <div>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-bold tracking-[-0.02em]">Đặt lịch</h2>
              <p className="mt-4 max-w-[26rem] text-[17px] leading-relaxed text-white/75">Chọn việc cần làm, ngày và giờ. Phòng khám gọi lại trong giờ làm việc để xác nhận.</p>
              {d && slot && <p className="mt-8 rounded-[16px] bg-white/10 p-5 text-[16px]" aria-live="polite">{svc}<br /><b className="text-[20px]">{dow[d.getDay()]} {d.getDate()}/{d.getMonth() + 1} · {slot}</b></p>}
            </div>
            {sent ? <p role="status" className="self-start rounded-[16px] bg-white p-6 text-[17px]" style={{ color: C.ink }}>Đã ghi nhận lịch hẹn. (Bản mẫu: chưa gửi đi đâu.) Phòng khám sẽ gọi xác nhận.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); if (slot) setSent(true); }} className="space-y-6">
                <fieldset><legend className="text-[14px] font-semibold text-white/80">Bạn cần</legend>
                  <div className="mt-2 flex flex-wrap gap-2">{services.map((s) => <button key={s} type="button" aria-pressed={svc === s} onClick={() => setSvc(s)} className={`min-h-11 rounded-full px-4 text-[14px] font-semibold ${svc === s ? "" : "bg-white/10 hover:bg-white/15"}`} style={svc === s ? { background: C.coral, color: C.ink } : undefined}>{s}</button>)}</div>
                </fieldset>
                <fieldset><legend className="text-[14px] font-semibold text-white/80">Ngày</legend>
                  <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-7">{(days.length ? days : Array.from({ length: 7 }, () => null)).map((x, i) => (
                    <button key={i} type="button" disabled={!x} aria-pressed={day === i} onClick={() => { setDay(i); setSlot(null); }} className={`min-h-14 rounded-[14px] text-center ${day === i ? "bg-white" : "bg-white/10 hover:bg-white/15"}`} style={day === i ? { color: C.ink } : undefined}>
                      {x ? <><span className="block text-[12px] opacity-70">{dow[x.getDay()]}</span><span className="tnum text-[17px] font-bold">{x.getDate()}</span></> : <span className="opacity-40">·</span>}
                    </button>))}</div>
                </fieldset>
                <fieldset><legend className="text-[14px] font-semibold text-white/80">Giờ</legend>
                  <div className="mt-2 grid grid-cols-4 gap-2">{slots.map((s, i) => { const b = busy(day, i); return (
                    <button key={s} type="button" disabled={b} aria-pressed={slot === s} onClick={() => setSlot(s)} className={`tnum min-h-11 rounded-full text-[15px] ${b ? "cursor-not-allowed text-white/30 line-through" : slot === s ? "font-bold" : "bg-white/10 hover:bg-white/15"}`} style={slot === s ? { background: C.coral, color: C.ink } : undefined}>{s}<span className="sr-only">{b ? " (đã kín)" : ""}</span></button>); })}</div>
                </fieldset>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-[14px] font-semibold text-white/80">Họ tên<input required autoComplete="name" className="mt-2 block h-12 w-full rounded-[12px] bg-white px-4 text-[16px] font-normal text-[#0F2E2F] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]" /></label>
                  <label className="text-[14px] font-semibold text-white/80">Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-2 block h-12 w-full rounded-[12px] bg-white px-4 text-[16px] font-normal text-[#0F2E2F] focus:outline-none focus:ring-2 focus:ring-[#FF7A59]" /></label>
                </div>
                <button disabled={!slot} className={`${btn} w-full disabled:opacity-40 sm:w-auto`} style={{ background: C.coral, color: C.ink }}>{slot ? "Giữ lịch hẹn" : "Chọn giờ để tiếp tục"}</button>
              </form>)}
          </div>
        </section>

        <section id="hoi-dap" className="border-t px-5 py-20 md:px-8" style={{ borderColor: C.line }}>
          <div className="mx-auto max-w-[860px]">
            <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-bold tracking-[-0.02em]">Hỏi đáp</h2>
            <ul className="mt-8 divide-y border-y" style={{ borderColor: C.line }}>
              {faq.map(([q, a], i) => (
                <li key={q} style={{ borderColor: C.line }}>
                  <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left text-[18px] font-semibold">{q}<span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full text-[18px]" style={{ background: C.mint }}>{open === i ? "−" : "+"}</span></button>
                  {open === i && <p className="pb-6 pr-12 text-[16px] leading-relaxed" style={{ color: C.mute }}>{a}</p>}
                </li>))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="px-5 pb-20 pt-6 text-center text-[13px]" style={{ color: C.mute }}>Mạ Dental là phòng khám giả định trong bản mẫu của BizForge. Giá và lịch chỉ để minh hoạ. Hình vẽ bằng code.</footer>
    </div>
  );
}
