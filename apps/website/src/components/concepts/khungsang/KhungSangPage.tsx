"use client";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-PHOTO-001 Khung Sáng: a photo studio. Filter a gallery of code-drawn frames by shoot type, open a frame in a lightbox,
// compare packages and pick a free date in the month. Photos are abstract compositions; prices and dates are invented.
const C = { bg: "#0E0E0E", ink: "#F4F1EA", o: "#FF5A36", mute: "#A7A39A", card: "#1A1A1A", line: "rgba(244,241,234,.14)" };
type Kind = "Chân dung" | "Gia đình" | "Sản phẩm" | "Hồ sơ";
const kinds: Kind[] = ["Chân dung", "Gia đình", "Sản phẩm", "Hồ sơ"];
const shots: { k: Kind; bg: string; fg: string; shape: number; t: string }[] = [
  { k: "Chân dung", bg: "#3B2A23", fg: "#E9B48A", shape: 0, t: "Ánh cửa sổ chiều" }, { k: "Sản phẩm", bg: "#E9E4DA", fg: "#1F6F78", shape: 2, t: "Chai thuỷ tinh trên nền đá" },
  { k: "Gia đình", bg: "#2E3B2C", fg: "#F2D7A6", shape: 1, t: "Ba thế hệ ở phòng khách" }, { k: "Hồ sơ", bg: "#1E2430", fg: "#D9DDE4", shape: 0, t: "Ảnh hồ sơ nền xám" },
  { k: "Sản phẩm", bg: "#FF5A36", fg: "#0E0E0E", shape: 3, t: "Giày trên nền màu" }, { k: "Chân dung", bg: "#14213D", fg: "#FCA311", shape: 0, t: "Đèn nền xanh đêm" },
  { k: "Gia đình", bg: "#5B3A29", fg: "#F6E3C7", shape: 1, t: "Bé đầy tháng" }, { k: "Hồ sơ", bg: "#D8D2C4", fg: "#2B2B2B", shape: 0, t: "Ảnh luật sư, ánh mềm" },
];
const packs = [
  { k: "Hồ sơ nhanh", t: "30 phút · 1 bối cảnh", n: "5 ảnh chỉnh màu", p: "900.000 đ" },
  { k: "Chân dung", t: "90 phút · 2 bối cảnh", n: "15 ảnh chỉnh màu, 3 ảnh retouch", p: "2.400.000 đ", hot: true },
  { k: "Sản phẩm", t: "Nửa ngày · tối đa 10 mẫu", n: "30 ảnh nền trơn + 6 ảnh bối cảnh", p: "4.500.000 đ" },
];
const busy = new Set([3, 4, 9, 10, 11, 17, 18, 24, 25]);

function Frame({ s, big = false }: { s: (typeof shots)[number]; big?: boolean }) {
  const gid = useId();
  return (
    <svg viewBox="0 0 300 380" className="block h-full w-full" role="img" aria-label={`${s.k}: ${s.t} (hình minh hoạ)`}>
      <rect width="300" height="380" fill={s.bg} />
      <radialGradient id={gid} cx=".3" cy=".25" r=".9"><stop offset="0" stopColor="#fff" stopOpacity=".28" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      <rect width="300" height="380" fill={`url(#${gid})`} />
      {s.shape === 0 && <><circle cx="150" cy="150" r="58" fill={s.fg} /><path d="M50 380 Q60 250 150 240 Q240 250 250 380 Z" fill={s.fg} opacity=".85" /></>}
      {s.shape === 1 && <>{[[90, 170, 42], [180, 160, 50], [145, 230, 30]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill={s.fg} opacity={0.9 - i * 0.12} /><rect x={x - r} y={y + r - 4} width={r * 2} height="200" rx={r} fill={s.fg} opacity={0.75 - i * 0.12} /></g>)}</>}
      {s.shape === 2 && <><rect x="0" y="280" width="300" height="100" fill="#CFC8BB" /><rect x="120" y="110" width="60" height="180" rx="16" fill={s.fg} opacity=".85" /><rect x="138" y="80" width="24" height="40" rx="4" fill={s.fg} /></>}
      {s.shape === 3 && <path d="M50 250 Q70 200 130 210 L190 180 Q230 175 250 220 L255 260 L45 262 Z" fill={s.fg} />}
      {big && <text x="16" y="364" fill="#fff" fontSize="13" opacity=".8" fontFamily="var(--f-ks-s)">KHUNG SÁNG · minh hoạ</text>}
    </svg>
  );
}

export function KhungSangPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [k, setK] = useState<Kind | "Tất cả">("Tất cả"); const [lb, setLb] = useState<number | null>(null);
  const [pk, setPk] = useState(1); const [day, setDay] = useState<number | null>(null); const [sent, setSent] = useState(false);
  const list = shots.map((s, i) => ({ s, i })).filter(({ s }) => k === "Tất cả" || s.k === k);
  return (
    <div className="min-h-dvh [font-family:var(--f-ks-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/khung-sang`} className="text-[28px] uppercase tracking-[.02em] [font-family:var(--f-ks-d)]">Khung<span style={{ color: C.o }}>/</span>Sáng</a>
        <nav aria-label="Khung Sáng" className="flex gap-6 text-[15px] font-medium"><a href="#anh" className="hover:underline">Ảnh</a><a href="#goi" className="hover:underline">Gói chụp</a></nav>
      </header>
      <main>
        <section className="mx-auto max-w-[1280px] px-5 pb-10 pt-8 md:px-8 md:pt-14">
          <h1 className="text-[clamp(3.4rem,13vw,12rem)] uppercase leading-[1] [font-family:var(--f-ks-d)]">Ánh sáng<br /><span style={{ color: C.o }}>đúng chỗ.</span></h1>
          <p className="mt-6 max-w-[52ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Studio 60 m² với ba bối cảnh dựng sẵn và trần cao bốn mét. Chụp chân dung, gia đình, sản phẩm và ảnh hồ sơ.</p>
        </section>

        <section id="anh" className="mx-auto max-w-[1280px] px-5 py-12 md:px-8">
          <div role="group" aria-label="Loại ảnh" className="flex flex-wrap gap-2">
            {(["Tất cả", ...kinds] as const).map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className="min-h-11 rounded-full px-5 text-[15px] font-medium uppercase tracking-[.06em]" style={k === x ? { background: C.o, color: C.bg } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x}</button>)}
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            <AnimatePresence initial={false}>
              {list.map(({ s, i }) => (
                <motion.li key={i} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                  <button type="button" onClick={() => setLb(i)} className="group block aspect-[300/380] w-full overflow-hidden rounded-[6px]" aria-label={`Xem lớn: ${s.t}`}>
                    <span className="block h-full transition-transform duration-500 group-hover:scale-[1.04]"><Frame s={s} /></span>
                  </button>
                </motion.li>))}
            </AnimatePresence>
          </ul>
        </section>

        <AnimatePresence>
          {lb !== null && (
            <motion.div role="dialog" aria-modal="true" aria-label={shots[lb].t} className="fixed inset-0 z-40 grid place-items-center bg-black/85 p-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLb(null)} onKeyDown={(e) => e.key === "Escape" && setLb(null)}>
              <div className="w-full max-w-[420px]" onClick={(e) => e.stopPropagation()}>
                <div className="aspect-[300/380] overflow-hidden rounded-[6px]"><Frame s={shots[lb]} big /></div>
                <div className="mt-3 flex items-center justify-between gap-3"><p className="text-[16px]">{shots[lb].t}</p><button type="button" autoFocus onClick={() => setLb(null)} className="min-h-11 rounded-full px-5 text-[15px] font-medium" style={{ background: C.ink, color: C.bg }}>Đóng</button></div>
              </div>
            </motion.div>)}
        </AnimatePresence>

        <section id="goi" className="border-t px-5 py-16 md:px-8" style={{ borderColor: C.line }}>
          <div className="mx-auto max-w-[1280px]">
            <h2 className="text-[clamp(2.6rem,6vw,5rem)] uppercase leading-none [font-family:var(--f-ks-d)]">Gói chụp</h2>
            <div role="group" aria-label="Gói chụp" className="mt-8 grid gap-3 md:grid-cols-3">
              {packs.map((p, i) => (
                <button key={p.k} type="button" aria-pressed={pk === i} onClick={() => setPk(i)} className="rounded-[10px] p-6 text-left transition-colors" style={pk === i ? { background: C.ink, color: C.bg } : { background: C.card, boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                  <span className="flex items-center justify-between"><b className="text-[28px] uppercase [font-family:var(--f-ks-d)]">{p.k}</b>{p.hot && <span className="rounded-full px-2.5 py-1 text-[12px] font-semibold" style={{ background: C.o, color: C.bg }}>Chọn nhiều</span>}</span>
                  <span className="mt-2 block text-[15px] opacity-80">{p.t}</span><span className="block text-[15px] opacity-80">{p.n}</span>
                  <span className="tnum mt-4 block text-[26px] [font-family:var(--f-ks-d)]">{p.p}</span>
                </button>))}
            </div>
            <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
              <div>
                <h3 className="text-[22px] font-semibold">Ngày trống tháng này</h3>
                <div className="mt-4 grid grid-cols-7 gap-1.5" role="group" aria-label="Chọn ngày chụp">
                  {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => { const b = busy.has(d); const on = day === d; return (
                    <button key={d} type="button" disabled={b} aria-pressed={on} aria-label={`Ngày ${d}${b ? ", đã kín" : ""}`} onClick={() => { setDay(d); setSent(false); }} className="tnum aspect-square min-h-10 rounded-[6px] text-[15px] font-medium disabled:cursor-not-allowed disabled:line-through" style={on ? { background: C.o, color: C.bg } : b ? { color: "#77736B" } : { background: C.card, boxShadow: `inset 0 0 0 1px ${C.line}` }}>{d}</button>); })}
                </div>
              </div>
              <div className="self-end rounded-[10px] p-6" style={{ background: C.card }} aria-live="polite">
                <p className="text-[17px]">{packs[pk].k} · <span className="tnum">{packs[pk].p}</span>{day ? <> · ngày <b className="tnum">{day}</b></> : null}</p>
                {sent ? <p role="status" className="mt-4 rounded-[8px] p-4 text-[16px]" style={{ background: C.o, color: C.bg }}>Đã giữ ngày. (Bản mẫu: chưa gửi đi đâu.) Studio sẽ gọi để bàn ý tưởng.</p> : (
                  <form onSubmit={(e) => { e.preventDefault(); if (day) setSent(true); }} className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                    <label className="text-[14px]" style={{ color: C.mute }}>Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-1.5 block h-12 w-full rounded-[6px] bg-white px-3 text-[16px] text-[#0E0E0E]" /></label>
                    <button disabled={!day} className="min-h-12 self-end rounded-[6px] px-6 text-[16px] font-semibold uppercase disabled:opacity-40" style={{ background: C.o, color: C.bg }}>{day ? "Giữ ngày" : "Chọn ngày"}</button>
                  </form>)}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Khung Sáng là studio giả định trong bản mẫu của BizForge. Ảnh là hình vẽ minh hoạ, giá và lịch đều hư cấu.</footer>
    </div>
  );
}
