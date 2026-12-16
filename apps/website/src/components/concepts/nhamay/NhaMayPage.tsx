"use client";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useDays } from "../useDays";

// BF-STAY-001 Nhà Mây: a three-room hillside homestay. Layered hills drawn in SVG drift on scroll; booking by room, dates and guests with a live total.
const C = { bg: "#F2EEE8", ink: "#20262E", pine: "#3F5A4A", fog: "#DCE3E4", dusk: "#C98B6B", mute: "#5A6068", line: "rgba(32,38,46,.14)" };
const rooms = [
  { k: "Phòng Sương", d: "Giường đôi · cửa sổ nhìn thung lũng", p: 850000, max: 2, tone: "#B9C6C3" },
  { k: "Phòng Thông", d: "Hai giường đơn · ban công nhỏ", p: 950000, max: 3, tone: "#8FA48F" },
  { k: "Gác Mây", d: "Cả tầng áp mái · bồn tắm gỗ · bếp riêng", p: 1650000, max: 4, tone: "#C98B6B" },
];
const dow = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const weekend = (d: Date) => d.getDay() === 5 || d.getDay() === 6; // Fri/Sat nights +20%
const vnd = (n: number) => Math.round(n).toLocaleString("vi-VN") + " đ";

function Hills() {
  const ref = useRef<HTMLDivElement>(null); const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]); const y2 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -110]); const y3 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -190]);
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0" style={{ background: "linear-gradient(#E9D6C6 0%, #F2EEE8 55%)" }} />
      <div className="absolute left-[62%] top-[16%] size-[clamp(70px,10vw,140px)] rounded-full" style={{ background: "#F6C7A1" }} />
      <motion.svg style={{ y: y1 }} viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute bottom-[18%] h-[40%] w-full"><path d="M0 260C200 140 360 200 520 150s340-120 520-40 300 60 400 20v310H0z" fill="#C9D3D2" /></motion.svg>
      <motion.svg style={{ y: y2 }} viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute bottom-[4%] h-[42%] w-full"><path d="M0 220c160-60 320 40 520 0s380-140 560-80 260 80 360 60v200H0z" fill="#7F9886" />
        {Array.from({ length: 22 }, (_, i) => { const x = 40 + i * 64 + (i % 3) * 12; const yy = Math.round(200 - Math.sin(i * 0.9) * 34); return <path key={i} d={`M${x} ${yy}l14 40h-28z`} fill="#4F6B58" />; })}</motion.svg>
      <motion.svg style={{ y: y3 }} viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute -bottom-[6%] h-[34%] w-full"><path d="M0 200c240-90 480 20 720-20s480-110 720-30v250H0z" fill={C.pine} />
        <g transform="translate(980 96)"><rect x="0" y="40" width="110" height="70" fill="#F2EEE8" /><path d="M-14 44 55 -6l69 50z" fill={C.dusk} /><rect x="20" y="62" width="22" height="22" fill="#F6C7A1" /><rect x="66" y="62" width="22" height="48" fill={C.ink} /></g></motion.svg>
    </div>
  );
}

export function NhaMayPage({ lang }: { lang: string }) {
  const days = useDays(14);
  const [room, setRoom] = useState(0); const [a, setA] = useState<number | null>(null); const [b, setB] = useState<number | null>(null); const [guests, setGuests] = useState(2); const [sent, setSent] = useState(false);
  const r = rooms[room];
  const nights = a !== null && b !== null ? days.slice(a, b) : [];
  const total = nights.reduce((s, d) => s + r.p * (weekend(d) ? 1.2 : 1), 0);
  const tap = (i: number) => { if (a === null || b !== null || i <= a) { setA(i); setB(null); } else setB(i); };
  const label = "text-[13px] uppercase tracking-[.18em]";
  return (
    <div className="min-h-dvh [font-family:var(--f-nm-s)]" style={{ background: C.bg, color: C.ink }}>
      <main>
      <section className="relative min-h-[92dvh]">
        <Hills />
        <header className="relative z-10 flex items-center justify-between px-5 py-6 md:px-12">
          <a href={`/${lang}/concepts/nha-may`} className="text-[24px] italic [font-family:var(--f-nm-r)]">Nhà Mây</a>
          <nav aria-label="Nhà Mây" className={`hidden gap-8 md:flex ${label}`}><a href="#phong" className="hover:underline">Phòng</a><a href="#mot-ngay" className="hover:underline">Một ngày ở đây</a><a href="#dat-phong" className="hover:underline">Đặt phòng</a></nav>
        </header>
        <div className="relative z-10 px-5 pt-[6vh] md:px-12">
          <p className={label} style={{ color: C.pine }}>Homestay ba phòng · Đà Lạt · cách chợ 15 phút</p>
          <h1 className="mt-5 max-w-[13ch] text-[clamp(3rem,7.4vw,6.6rem)] leading-[1.02] [font-family:var(--f-nm-r)]">Thức dậy <i>trên</i> một tầng mây.</h1>
          <a href="#dat-phong" className={`mt-8 inline-flex min-h-12 items-center rounded-full px-7 ${label} text-white`} style={{ background: C.ink }}>Xem phòng trống</a>
        </div>
      </section>

        <section id="phong" className="px-5 py-20 md:px-12 md:py-28">
          <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] [font-family:var(--f-nm-r)]">Ba phòng, <i>không hơn.</i></h2>
          <p className="mt-4 max-w-[34rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Ít phòng để chủ nhà nhớ tên khách. Bữa sáng nấu bằng rau trong vườn, tối có lò sưởi ở phòng chung.</p>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {rooms.map((x, i) => (
              <li key={x.k}>
                <button type="button" onClick={() => { setRoom(i); document.getElementById("dat-phong")?.scrollIntoView({ behavior: "smooth" }); }} className="group block w-full text-left">
                  <div className="relative aspect-[4/3] overflow-hidden" style={{ background: x.tone }}>
                    <svg viewBox="0 0 300 225" className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04]" aria-hidden>
                      <rect x="40" y="30" width="110" height="120" fill="#F2EEE8" opacity=".9" /><path d="M95 30v120M40 90h110" stroke={C.ink} strokeOpacity=".25" strokeWidth="3" />
                      <path d="M40 120c30-20 60-10 110-30v60H40z" fill={C.pine} opacity=".55" />
                      <rect x="150" y="140" width="130" height="40" rx="6" fill="#F2EEE8" /><rect x="150" y="126" width="40" height="22" rx="6" fill="#fff" /><rect x="150" y="180" width="130" height="10" fill={C.ink} opacity=".25" />
                      {i === 2 && <ellipse cx="80" cy="190" rx="44" ry="14" fill="#A26B4E" />}
                    </svg>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3"><h3 className="text-[24px] [font-family:var(--f-nm-r)]">{x.k}</h3><span className="tnum text-[15px]">{vnd(x.p)}<span style={{ color: C.mute }}> / đêm</span></span></div>
                  <p className="mt-1 text-[15px]" style={{ color: C.mute }}>{x.d} · tối đa {x.max} khách</p>
                </button>
              </li>))}
          </ul>
        </section>

        <section id="mot-ngay" className="border-y px-5 py-20 md:px-12" style={{ borderColor: C.line, background: C.fog }}>
          <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] [font-family:var(--f-nm-r)]">Một ngày ở Nhà Mây</h2>
          <ol className="mt-10 grid gap-px md:grid-cols-4" style={{ background: C.line }}>
            {[["6:00", "Mây tràn qua thung lũng. Cà phê phin trên hiên."], ["8:00", "Bữa sáng: bánh mì nướng, trứng gà vườn, rau cải."], ["15:00", "Đạp xe xuống đồi chè, chủ nhà vẽ đường đi."], ["19:00", "Lẩu gà lá é quanh lò sưởi, đặt trước buổi trưa."]].map(([t, s]) => (
              <li key={t} className="p-6" style={{ background: C.fog }}><span className="text-[40px] italic [font-family:var(--f-nm-r)]" style={{ color: C.pine }}>{t}</span><p className="mt-3 text-[16px] leading-relaxed">{s}</p></li>))}
          </ol>
        </section>

        <section id="dat-phong" className="px-5 py-20 md:px-12 md:py-28">
          <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1.3fr_.7fr]">
            <div>
              <h2 className="text-[clamp(2.2rem,4.6vw,3.8rem)] [font-family:var(--f-nm-r)]">Đặt phòng</h2>
              <div role="radiogroup" aria-label="Chọn phòng" className="mt-8 flex flex-wrap gap-2">{rooms.map((x, i) => <button key={x.k} type="button" role="radio" aria-checked={room === i} onClick={() => { setRoom(i); setGuests(Math.min(guests, x.max)); }} className={`min-h-11 rounded-full px-5 text-[15px] ${room === i ? "text-white" : "hover:bg-black/5"}`} style={room === i ? { background: C.pine } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x.k}</button>)}</div>
              <p className={`mt-8 ${label}`} style={{ color: C.mute }}>{a === null ? "Chọn ngày nhận phòng" : b === null ? "Chọn ngày trả phòng" : `${nights.length} đêm`}</p>
              <div className="mt-3 grid grid-cols-7 gap-1.5" role="group" aria-label="Lịch 14 ngày tới">
                {(days.length ? days : Array.from({ length: 14 }, () => null)).map((d, i) => {
                  const inRange = a !== null && b !== null && i > a && i < b; const edge = i === a || i === b;
                  return (
                    <button key={i} type="button" disabled={!d} onClick={() => tap(i)} aria-pressed={edge || inRange}
                      className="flex min-h-16 flex-col items-center justify-center rounded-[10px] text-[15px] transition-colors"
                      style={edge ? { background: C.ink, color: "#fff" } : inRange ? { background: C.fog } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                      {d && <><span className="text-[11px] opacity-70">{dow[d.getDay()]}</span><span className="tnum font-semibold">{d.getDate()}</span>{weekend(d) && <span className="text-[10px]" style={{ color: edge ? "#F6C7A1" : "#8A4B2F" }}>+20%</span>}</>}
                    </button>);
                })}
              </div>
              <p className="mt-3 text-[14px]" style={{ color: C.mute }}>Đêm thứ Sáu và thứ Bảy cộng 20%.</p>
            </div>
            <aside className="self-start rounded-[18px] p-6 md:p-8" style={{ background: "#fff", boxShadow: `inset 0 0 0 1px ${C.line}` }} aria-live="polite">
              <p className="text-[26px] [font-family:var(--f-nm-r)]">{r.k}</p>
              <div className="mt-5 flex items-center justify-between"><span id="nm-khach" className="text-[15px]">Số khách</span>
                <div className="flex items-center gap-3" aria-labelledby="nm-khach"><button type="button" aria-label="Bớt một khách" onClick={() => setGuests(Math.max(1, guests - 1))} className="size-11 rounded-full" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>−</button><output className="tnum w-5 text-center text-[18px]">{guests}</output><button type="button" aria-label="Thêm một khách" onClick={() => setGuests(Math.min(r.max, guests + 1))} className="size-11 rounded-full" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>+</button></div></div>
              <dl className="mt-6 space-y-2 border-t pt-5 text-[15px]" style={{ borderColor: C.line }}>
                <div className="flex justify-between"><dt style={{ color: C.mute }}>Số đêm</dt><dd className="tnum">{nights.length || "–"}</dd></div>
                <div className="flex justify-between"><dt style={{ color: C.mute }}>Bữa sáng</dt><dd>Đã gồm</dd></div>
                <div className="flex justify-between border-t pt-3 text-[20px]" style={{ borderColor: C.line }}><dt>Tổng</dt><dd className="tnum font-semibold">{nights.length ? vnd(total) : "–"}</dd></div>
              </dl>
              {sent ? <p role="status" className="mt-6 rounded-[12px] p-4 text-[15px]" style={{ background: C.fog }}>Đã giữ phòng 30 phút. (Bản mẫu: chưa gửi đi đâu.) Chủ nhà sẽ nhắn Zalo xác nhận.</p> :
                <form className="mt-6" onSubmit={(e) => { e.preventDefault(); if (nights.length) setSent(true); }}>
                  <label className="block text-[14px]">Số điện thoại / Zalo<input required inputMode="tel" className="mt-2 block h-12 w-full rounded-[10px] px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-[#3F5A4A]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                  <button disabled={!nights.length} className={`mt-4 min-h-12 w-full rounded-full ${label} text-white disabled:opacity-40`} style={{ background: C.ink }}>{nights.length ? "Giữ phòng" : "Chọn ngày trước"}</button>
                </form>}
            </aside>
          </div>
        </section>
      </main>
      <footer className="px-5 pb-20 pt-4 text-center text-[13px]" style={{ color: C.mute }}>Nhà Mây là homestay giả định trong bản mẫu của BizForge. Giá chỉ để minh hoạ. Phong cảnh vẽ bằng code.</footer>
    </div>
  );
}
