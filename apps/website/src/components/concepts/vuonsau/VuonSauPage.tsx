"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-FARM-001 Vườn Sáu: a small vegetable farm delivering weekly boxes. Choose box size and frequency, swap items you
// do not eat, see the box drawn in code fill up, and the price per delivery and per month. Produce and prices are invented.
const C = { bg: "#F3F1E4", ink: "#1F2A1C", g: "#3E7B27", soil: "#7A5233", mute: "#5C6656", line: "rgba(31,42,28,.14)", crate: "#C89A62" };
type Veg = { id: string; k: string; c: string };
const pool: Veg[] = [
  { id: "cai", k: "Cải ngọt", c: "#5FA83B" }, { id: "muong", k: "Rau muống", c: "#3E7B27" }, { id: "ca", k: "Cà chua", c: "#D9452B" },
  { id: "bi", k: "Bí đỏ", c: "#E39B2C" }, { id: "dua", k: "Dưa leo", c: "#7DB257" }, { id: "carot", k: "Cà rốt", c: "#EE7F2B" },
  { id: "xa", k: "Xà lách", c: "#9BCB63" }, { id: "khoai", k: "Khoai lang", c: "#8E4E6B" }, { id: "ot", k: "Ớt chuông", c: "#C9302C" },
];
const boxes = [{ k: "Nhỏ", n: 5, kg: "2,5 kg", p: 159 }, { k: "Gia đình", n: 7, kg: "4 kg", p: 239 }, { k: "Lớn", n: 9, kg: "6 kg", p: 319 }];
const freq = [{ k: "Mỗi tuần", per: 4, off: 0.1 }, { k: "Hai tuần một lần", per: 2, off: 0.05 }, { k: "Một lần", per: 1, off: 0 }];
const vnd = (n: number) => `${Math.round(n * 1000).toLocaleString("vi-VN")} đ`;

export function VuonSauPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [b, setB] = useState(1); const [fq, setFq] = useState(0); const [no, setNo] = useState<string[]>(["ot"]); const [sent, setSent] = useState(false);
  const inBox = pool.filter((v) => !no.includes(v.id)).slice(0, boxes[b].n);
  const each = boxes[b].p * (1 - freq[fq].off);
  return (
    <div className="min-h-dvh [font-family:var(--f-vs-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/vuon-sau`} className="text-[28px] font-bold italic [font-family:var(--f-vs-d)]">Vườn Sáu</a>
        <nav aria-label="Vườn Sáu" className="flex gap-6 text-[15px] font-medium"><a href="#hop" className="hover:underline">Đặt hộp rau</a><a href="#vuon" className="hover:underline">Vườn</a></nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-14 pt-6 md:grid-cols-2 md:px-8 md:pt-12">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[.18em]" style={{ color: C.g }}>Hái sáng thứ Sáu · giao chiều thứ Sáu</p>
            <h1 className="mt-4 text-[clamp(2.8rem,7vw,5.8rem)] font-bold leading-[1] [font-family:var(--f-vs-d)]">Rau hái sáng,<br /><i style={{ color: C.g }}>tối đã lên mâm.</i></h1>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Vườn hai hecta ở ngoại thành, trồng theo mùa. Mỗi tuần một hộp, rau gì đang ngon thì có, không có thì thay.</p>
          </div>
          <svg viewBox="0 0 400 260" className="w-full" aria-hidden>
            <rect y="170" width="400" height="90" fill={C.soil} opacity=".85" />
            {Array.from({ length: 5 }, (_, r) => Array.from({ length: 9 }, (_, i) => (
              <motion.g key={`${r}-${i}`} initial={reduce ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 0.6, delay: (r * 9 + i) * 0.015 }} style={{ originY: `${180 + r * 16}px` }}>
                <path d={`M${20 + i * 44 + (r % 2) * 20} ${180 + r * 16} q-8 -16 0 -26 q8 10 0 26 q10 -12 18 -6 q-8 8 -18 6`} fill={r % 2 ? C.g : "#6BAA3F"} />
              </motion.g>)))}
            <motion.circle cx="330" cy="60" r="30" fill="#F2C14E" animate={reduce ? undefined : { y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity }} />
          </svg>
        </section>

        <section id="hop" className="px-5 py-16 md:px-8" style={{ background: "#fff" }}>
          <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="min-w-0 space-y-8">
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold [font-family:var(--f-vs-d)]">Hộp rau của bạn</h2>
              <div role="group" aria-label="Cỡ hộp" className="grid grid-cols-3 gap-2">{boxes.map((x, i) => <button key={x.k} type="button" aria-pressed={b === i} onClick={() => setB(i)} className="min-h-16 rounded-[12px] p-2 text-[15px]" style={b === i ? { background: C.g, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}><b className="block text-[17px]">{x.k}</b>{x.n} loại · {x.kg}</button>)}</div>
              <fieldset className="min-w-0"><legend className="text-[16px] font-semibold">Bao lâu một hộp</legend>
                <div className="mt-3 flex flex-wrap gap-2">{freq.map((x, i) => <button key={x.k} type="button" aria-pressed={fq === i} onClick={() => setFq(i)} className="min-h-11 rounded-full px-4 text-[15px]" style={fq === i ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x.k}{x.off ? ` · giảm ${x.off * 100}%` : ""}</button>)}</div>
              </fieldset>
              <fieldset className="min-w-0"><legend className="text-[16px] font-semibold">Nhà không ăn (bỏ chọn để thay bằng rau khác)</legend>
                <div className="mt-3 flex flex-wrap gap-2">{pool.map((v) => { const off = no.includes(v.id); return (
                  <button key={v.id} type="button" aria-pressed={off} onClick={() => setNo(off ? no.filter((x) => x !== v.id) : no.length < 3 ? [...no, v.id] : no)} className={`min-h-11 rounded-full px-4 text-[15px] ${off ? "line-through" : ""}`} style={off ? { background: "#EDE7DA", color: C.mute } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                    <span className="mr-1.5 inline-block size-2.5 rounded-full align-middle" style={{ background: v.c }} aria-hidden />{v.k}</button>); })}</div>
                <p className="mt-2 text-[14px]" style={{ color: C.mute }}>Bỏ tối đa 3 loại. Hộp vẫn đủ cân, vườn tăng phần các loại còn lại.</p>
              </fieldset>
            </div>
            <div className="min-w-0 self-start rounded-[20px] p-6 md:p-8" style={{ background: C.bg }}>
              <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label={`Hộp ${boxes[b].k}: ${inBox.map((v) => v.k).join(", ")}`}>
                <AnimatePresence initial={false}>
                  {inBox.map((v, i) => (
                    <motion.g key={v.id} initial={reduce ? false : { y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -40, opacity: 0 }} transition={{ type: "spring", stiffness: 180, damping: 18, delay: reduce ? 0 : i * 0.03 }}>
                      <ellipse cx={50 + (i % 5) * 55} cy={i < 5 ? 108 : 82} rx="26" ry="20" fill={v.c} />
                      <path d={`M${50 + (i % 5) * 55} ${(i < 5 ? 108 : 82) - 18} q-4 -10 4 -14`} stroke="#2F5D1E" strokeWidth="3" fill="none" />
                    </motion.g>))}
                </AnimatePresence>
                <path d="M20 110 L300 110 L284 190 L36 190 Z" fill={C.crate} />
                {[130, 152, 174].map((y) => <line key={y} x1="30" x2="290" y1={y} y2={y} stroke="rgba(0,0,0,.15)" strokeWidth="3" />)}
              </svg>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[15px]" style={{ color: C.mute }}>{inBox.map((v) => <li key={v.id}>{v.k}</li>)}</ul>
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-t pt-4" style={{ borderColor: C.line }} aria-live="polite">
                <span className="text-[16px]">Mỗi hộp <b className="tnum text-[26px] [font-family:var(--f-vs-d)]">{vnd(each)}</b></span>
                {freq[fq].per > 1 && <span className="tnum text-[15px]" style={{ color: C.mute }}>~{vnd(each * freq[fq].per)}/tháng</span>}
              </div>
              {sent ? <p role="status" className="mt-5 rounded-[12px] p-4 text-[16px]" style={{ background: "#DCEBC9" }}>Đã đăng ký. (Bản mẫu: chưa gửi đi đâu.) Vườn sẽ nhắn xác nhận trước thứ Năm.</p> : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-5 grid gap-3 sm:grid-cols-2">
                  <label className="text-[14px] font-medium">Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-1.5 block h-12 w-full rounded-[10px] border border-black/20 bg-white px-3 text-[16px]" /></label>
                  <label className="text-[14px] font-medium">Quận / huyện<input required className="mt-1.5 block h-12 w-full rounded-[10px] border border-black/20 bg-white px-3 text-[16px]" /></label>
                  <button className="min-h-12 rounded-full text-[16px] font-semibold text-white sm:col-span-2" style={{ background: C.g }}>Đăng ký hộp {boxes[b].k.toLowerCase()}</button>
                </form>)}
              <p className="mt-3 text-[14px]" style={{ color: C.mute }}>Tạm dừng hay huỷ bất cứ tuần nào, nhắn trước thứ Tư.</p>
            </div>
          </div>
        </section>

        <section id="vuon" className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-bold [font-family:var(--f-vs-d)]">Một tuần ở vườn</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {[["Thứ Hai", "Gieo hạt, làm cỏ bằng tay."], ["Thứ Tư", "Chốt danh sách rau theo đơn đặt."], ["Sáng thứ Sáu", "Hái, rửa, xếp hộp."], ["Chiều thứ Sáu", "Giao tận cửa, thu hộp cũ để dùng lại."]].map(([d, t]) => (
              <li key={d} className="rounded-[16px] border p-5" style={{ borderColor: C.line }}><b className="text-[22px] italic [font-family:var(--f-vs-d)]" style={{ color: C.g }}>{d}</b><p className="mt-2 text-[16px]">{t}</p></li>))}
          </ol>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Vườn Sáu là nông trại giả định trong bản mẫu của BizForge. Rau, lịch giao và giá đều hư cấu.</footer>
    </div>
  );
}
