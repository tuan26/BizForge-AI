"use client";
import { useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { useReduced } from "../useReduced";
import { useDays } from "../useDays";
import { BathScene, STEPS } from "./BathScene";

// BF-SPA-002 Thuỷ Mộc: an herbal bath house in Huế. One 90-minute ritual told as a pinned, scroll-driven tub; booking by ritual, day, slot and herb mix with a live total.
const C = { bg: "#EFE9DD", ink: "#1F2A24", moss: "#5E7A5A", clay: "#B5734E", mute: "#5B605A", line: "rgba(31,42,36,.15)", paper: "#F7F3EA" };
const rituals = [
  { k: "Bồn lá", d: "Ngâm chân, bồn lá, trà", min: 60, p: 450000, ppl: 1 },
  { k: "Thuỷ Mộc trọn vẹn", d: "Ngâm chân, bồn lá, đá nóng, trà", min: 90, p: 750000, ppl: 1 },
  { k: "Hai người", d: "Phòng đôi, bồn lớn, đá nóng, trà", min: 90, p: 1350000, ppl: 2 },
];
const herbs = [
  { k: "Lá bưởi & sả", d: "Thơm sáng, dễ chịu", c: "#8FA36B" },
  { k: "Hương nhu & quế", d: "Ấm, hơi cay", c: "#A86B45" },
  { k: "Lá trầu & gừng", d: "Đậm, cho ngày mưa", c: "#5E7A5A" },
];
const SLOTS = ["9:00", "10:30", "14:00", "15:30", "17:00", "19:00"];
const full = (day: number, s: number) => (day * 3 + s * 5) % 7 === 0; // deterministic demo availability
const dow = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const vnd = (n: number) => n.toLocaleString("vi-VN") + " đ";

function Ripples() {
  const reduce = useReduced();
  return (
    <svg aria-hidden viewBox="0 0 800 800" className="pointer-events-none absolute -right-[18%] top-1/2 h-[130%] -translate-y-1/2 md:-right-[6%] md:h-[120%]">
      {[90, 170, 250, 330].map((r, k) => (
        <motion.circle key={r} cx="400" cy="400" r={r} fill="none" stroke={C.moss} strokeOpacity={0.35 - k * 0.06} strokeWidth="1.5"
          animate={reduce ? undefined : { r: [r, r + 40, r], opacity: [1, 0.5, 1] }} transition={{ duration: 9, delay: k * 1.2, repeat: Infinity, ease: "easeInOut" }} />
      ))}
      <path d="M400 330C440 360 440 440 400 470C360 440 360 360 400 330z" fill={C.moss} opacity=".9" /><path d="M400 336V464" stroke={C.ink} strokeOpacity=".35" strokeWidth="2" />
    </svg>
  );
}

export function ThuyMocPage({ lang }: { lang: string }) {
  const reduce = useReduced();
  const days = useDays(7, 1); // closed Mondays
  const [r, setR] = useState(1); const [day, setDay] = useState(0); const [slot, setSlot] = useState<number | null>(null); const [herb, setHerb] = useState(0); const [hair, setHair] = useState(false); const [sent, setSent] = useState(false);
  const x = rituals[r];
  const total = x.p + (hair ? 150000 * x.ppl : 0);
  const label = "text-[13px] uppercase tracking-[.2em]";
  const line = ["Chín mươi phút", "để nghe lại", "hơi thở."];
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-dvh [font-family:var(--f-tm-s)]" style={{ background: C.bg, color: C.ink }}>
      <main>
        <section className="relative min-h-[94dvh] overflow-hidden">
          <Ripples />
          <header className="relative z-10 flex items-center justify-between px-5 py-6 md:px-12">
            <a href={`/${lang}/concepts/thuy-moc`} className="text-[26px] italic [font-family:var(--f-tm-r)]">Thuỷ Mộc</a>
            <nav aria-label="Thuỷ Mộc" className={`hidden gap-8 md:flex ${label}`}><a href="#lieu-trinh" className="hover:underline">Liệu trình</a><a href="#chin-muoi-phut" className="hover:underline">90 phút</a><a href="#dat-lich" className="hover:underline">Đặt lịch</a></nav>
          </header>
          <div className="relative z-10 px-5 pt-[10vh] md:px-12">
            <p className={label} style={{ color: C.moss }}>Nhà tắm thảo mộc · Kim Long, Huế</p>
            <h1 className="mt-6 text-[clamp(3.2rem,8vw,7.4rem)] leading-[.98] [font-family:var(--f-tm-r)]">
              {line.map((w, k) => (
                <span key={w} className="block overflow-hidden pb-[.06em]">
                  <motion.span className={`block ${k === 2 ? "italic" : ""}`} style={k === 2 ? { color: C.moss } : undefined} initial={reduce ? false : { y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.15 + k * 0.14, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
                </span>))}
            </h1>
            <p className="mt-8 max-w-[30rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Bốn phòng gỗ bên sông Hương. Nước lá nấu mỗi sáng, không tinh dầu công nghiệp, không bán thêm sản phẩm trong lúc bạn nằm.</p>
            <a href="#dat-lich" className={`mt-9 inline-flex min-h-12 items-center rounded-full px-7 ${label} text-white`} style={{ background: C.ink }}>Đặt một buổi</a>
          </div>
        </section>

        <section id="lieu-trinh" className="px-5 py-20 md:px-12 md:py-28" style={{ background: C.paper }}>
          <div className="mx-auto max-w-[1200px]">
            <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] [font-family:var(--f-tm-r)]">Ba liệu trình, <i>một nhịp chậm.</i></h2>
            <ul className="mt-12 divide-y border-y" style={{ borderColor: C.line }}>
              {rituals.map((it, k) => (
                <li key={it.k} style={{ borderColor: C.line }}>
                  <button type="button" onClick={() => { setR(k); document.getElementById("dat-lich")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }}
                    className="group grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-7 text-left md:grid-cols-[5rem_1fr_auto_auto]">
                    <span className="hidden text-[15px] md:block" style={{ color: C.mute }}>0{k + 1}</span>
                    <span className="text-[clamp(1.6rem,3vw,2.4rem)] [font-family:var(--f-tm-r)] transition-transform duration-500 group-hover:translate-x-2">{it.k}</span>
                    <span className="tnum text-[16px] max-md:row-start-2 max-md:text-[15px]" style={{ color: C.mute }}>{it.min} phút · {it.d}</span>
                    <span className="tnum text-[18px] font-semibold">{vnd(it.p)}</span>
                  </button>
                </li>))}
            </ul>
          </div>
        </section>

        <BathScene reduce={reduce} />

        <section id="dat-lich" className="px-5 py-20 md:px-12 md:py-28">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1.3fr_.7fr]">
            <div>
              <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] [font-family:var(--f-tm-r)]">Đặt lịch</h2>
              <div role="radiogroup" aria-label="Chọn liệu trình" className="mt-8 flex flex-wrap gap-2">{rituals.map((it, k) => <button key={it.k} type="button" role="radio" aria-checked={r === k} onClick={() => setR(k)} className={`min-h-11 rounded-full px-5 text-[15px] ${r === k ? "text-white" : "hover:bg-black/5"}`} style={r === k ? { background: C.moss } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{it.k}</button>)}</div>
              <p className={`mt-9 ${label}`} style={{ color: C.mute }}>Ngày (nghỉ thứ Hai)</p>
              <div role="radiogroup" aria-label="Chọn ngày" className="mt-3 grid grid-cols-7 gap-1.5">
                {(days.length ? days : Array.from({ length: 7 }, () => null)).map((d, k) => (
                  <button key={k} type="button" role="radio" aria-checked={day === k} disabled={!d} onClick={() => { setDay(k); setSlot(null); }} className="flex min-h-16 flex-col items-center justify-center rounded-[10px] text-[15px]"
                    style={day === k ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                    {d && <><span className="text-[11px] opacity-70">{dow[d.getDay()]}</span><span className="tnum font-semibold">{d.getDate()}</span></>}
                  </button>))}
              </div>
              <p className={`mt-8 ${label}`} style={{ color: C.mute }}>Giờ bắt đầu</p>
              <div role="radiogroup" aria-label="Chọn giờ" className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                {SLOTS.map((s, k) => { const f = full(day, k); return (
                  <button key={s} type="button" role="radio" aria-checked={slot === k} disabled={f} onClick={() => setSlot(k)} className="min-h-12 rounded-[10px] text-[15px] disabled:cursor-not-allowed"
                    style={slot === k ? { background: C.ink, color: "#fff" } : f ? { color: "#8C8F88", textDecoration: "line-through", boxShadow: `inset 0 0 0 1px ${C.line}` } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                    <span className="tnum">{s}</span>{f && <span className="sr-only"> (đã kín)</span>}
                  </button>); })}
              </div>
              <p className={`mt-8 ${label}`} style={{ color: C.mute }}>Nước lá</p>
              <div role="radiogroup" aria-label="Chọn nước lá" className="mt-3 grid gap-2 sm:grid-cols-3">
                {herbs.map((h, k) => (
                  <button key={h.k} type="button" role="radio" aria-checked={herb === k} onClick={() => setHerb(k)} className="flex min-h-16 items-center gap-3 rounded-[12px] px-4 text-left"
                    style={herb === k ? { boxShadow: `inset 0 0 0 2px ${C.ink}`, background: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                    <span aria-hidden className="size-6 shrink-0 rounded-full" style={{ background: h.c }} /><span><span className="block text-[15px] font-semibold">{h.k}</span><span className="block text-[13px]" style={{ color: C.mute }}>{h.d}</span></span>
                  </button>))}
              </div>
              <label className="mt-6 flex min-h-11 items-center gap-3 text-[16px]"><input type="checkbox" checked={hair} onChange={(e) => setHair(e.target.checked)} className="size-5 accent-[#5E7A5A]" />Thêm gội đầu bồ kết (+150.000 đ mỗi người)</label>
            </div>
            <aside className="self-start rounded-[18px] p-6 md:p-8" style={{ background: "#fff", boxShadow: `inset 0 0 0 1px ${C.line}` }} aria-live="polite">
              <p className="text-[28px] [font-family:var(--f-tm-r)]">{x.k}</p>
              <p className="mt-1 text-[15px]" style={{ color: C.mute }}>{x.min} phút · {herbs[herb].k}</p>
              <dl className="mt-6 space-y-2 border-t pt-5 text-[15px]" style={{ borderColor: C.line }}>
                <div className="flex justify-between"><dt style={{ color: C.mute }}>Ngày</dt><dd className="tnum">{days[day] ? `${dow[days[day].getDay()]} ${days[day].getDate()}/${days[day].getMonth() + 1}` : "–"}</dd></div>
                <div className="flex justify-between"><dt style={{ color: C.mute }}>Giờ</dt><dd className="tnum">{slot === null ? "–" : SLOTS[slot]}</dd></div>
                <div className="flex justify-between"><dt style={{ color: C.mute }}>Liệu trình</dt><dd className="tnum">{vnd(x.p)}</dd></div>
                {hair && <div className="flex justify-between"><dt style={{ color: C.mute }}>Gội đầu × {x.ppl}</dt><dd className="tnum">{vnd(150000 * x.ppl)}</dd></div>}
                <div className="flex justify-between border-t pt-3 text-[20px]" style={{ borderColor: C.line }}><dt>Tổng</dt><dd className="tnum font-semibold">{vnd(total)}</dd></div>
              </dl>
              {sent ? <p role="status" className="mt-6 rounded-[12px] p-4 text-[15px]" style={{ background: C.bg }}>Đã giữ chỗ {SLOTS[slot ?? 0]}. (Bản mẫu: chưa gửi đi đâu.) Thuỷ Mộc sẽ gọi lại để xác nhận.</p> :
                <form className="mt-6" onSubmit={(e) => { e.preventDefault(); if (slot !== null) setSent(true); }}>
                  <label className="block text-[14px]">Số điện thoại / Zalo<input required inputMode="tel" className="mt-2 block h-12 w-full rounded-[10px] px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-[#5E7A5A]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                  <button disabled={slot === null} className={`mt-4 min-h-12 w-full rounded-full ${label} text-white disabled:opacity-40`} style={{ background: C.ink }}>{slot === null ? "Chọn giờ trước" : "Giữ chỗ"}</button>
                </form>}
              <p className="mt-4 text-[13px] leading-relaxed" style={{ color: C.mute }}>Huỷ miễn phí trước 4 giờ. Nước lá không thay cho chữa bệnh; nếu đang mang thai hoặc có bệnh tim mạch, hãy báo trước để chúng tôi điều chỉnh nhiệt độ.</p>
            </aside>
          </div>
        </section>
      </main>
      <footer className="px-5 pb-20 pt-4 text-center text-[13px]" style={{ color: C.mute }}>Thuỷ Mộc là nhà tắm giả định trong bản mẫu của BizForge. Giá chỉ để minh hoạ. Hình vẽ bằng code. Liệu trình: {STEPS.map((s) => s.t).join(" · ")}.</footer>
    </div>
    </MotionConfig>
  );
}
