"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-AUTO-001 Gara Bền: a car service workshop. Pick the car size and the jobs, get a price range and time on the lift,
// then book a drop-off slot. A car drawn in code lights up the parts being serviced. Prices and slots are invented.
const C = { bg: "#14161A", ink: "#F2F2EE", y: "#F5C518", mute: "#A9ABA6", card: "#1D2026", line: "rgba(242,242,238,.14)" };
const sizes = [{ k: "Xe nhỏ", s: "i10, Morning, Vios", f: 1 }, { k: "Sedan / CUV", s: "Camry, CX-5, Seltos", f: 1.25 }, { k: "SUV 7 chỗ", s: "Fortuner, Everest, Santa Fe", f: 1.5 }] as const;
type Part = "eng" | "brake" | "tyre" | "ac";
const jobs: { id: string; k: string; lo: number; hi: number; h: number; part: Part }[] = [
  { id: "oil", k: "Thay dầu + lọc dầu", lo: 450, hi: 900, h: 0.5, part: "eng" },
  { id: "check", k: "Kiểm tra tổng quát 40 hạng mục", lo: 200, hi: 200, h: 1, part: "eng" },
  { id: "brake", k: "Thay má phanh trước", lo: 700, hi: 1400, h: 1, part: "brake" },
  { id: "align", k: "Cân chỉnh độ chụm, đảo lốp", lo: 350, hi: 500, h: 1, part: "tyre" },
  { id: "ac", k: "Vệ sinh dàn lạnh, nạp gas", lo: 600, hi: 1100, h: 1.5, part: "ac" },
];
const days = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
const slots = ["07:30", "09:00", "13:30", "15:00"];
const full = new Set(["0-07:30", "2-09:00", "5-07:30", "5-09:00", "3-13:30"]);
const k = (n: number) => `${Math.round(n / 10) * 10}.000 đ`.replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function Car({ on }: { on: Set<Part> }) {
  const reduce = useReducedMotion();
  const glow = (p: Part) => (on.has(p) ? C.y : "#3A3E47");
  return (
    <svg viewBox="0 0 400 170" className="w-full" role="img" aria-label="Hình xe minh hoạ, các bộ phận được chọn sáng màu vàng">
      <path d="M30 120 L52 82 Q62 66 84 64 L150 60 Q176 34 214 34 L268 36 Q298 38 316 64 L352 72 Q372 76 374 98 L374 120 Z" fill="#262A32" stroke={C.line} strokeWidth="2" />
      <path d="M160 62 Q182 42 212 42 L240 42 L240 62 Z M250 42 L268 43 Q290 46 304 62 L250 62 Z" fill="#323743" />
      <motion.rect x="300" y="74" width="54" height="30" rx="5" fill={glow("eng")} animate={{ fill: glow("eng") }} transition={{ duration: reduce ? 0 : 0.3 }} />
      <text x="327" y="93" textAnchor="middle" fontSize="11" fill={on.has("eng") ? "#14161A" : C.mute} fontFamily="var(--f-gb-d)">MÁY</text>
      <motion.rect x="180" y="70" width="56" height="22" rx="4" fill={glow("ac")} animate={{ fill: glow("ac") }} transition={{ duration: reduce ? 0 : 0.3 }} />
      <text x="208" y="85" textAnchor="middle" fontSize="11" fill={on.has("ac") ? "#14161A" : C.mute} fontFamily="var(--f-gb-d)">ĐIỀU HOÀ</text>
      {[100, 304].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="122" r="28" fill="#0C0D10" stroke={glow("tyre")} strokeWidth="5" />
          <circle cx={cx} cy="122" r="13" fill="none" stroke={glow("brake")} strokeWidth="6" />
        </g>
      ))}
    </svg>
  );
}

export function GaraBenPage({ lang }: { lang: string }) {
  const [size, setSize] = useState(1);
  const [pick, setPick] = useState<string[]>(["oil", "check"]);
  const [slot, setSlot] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const chosen = jobs.filter((j) => pick.includes(j.id));
  const f = sizes[size].f;
  const lo = chosen.reduce((a, j) => a + j.lo * (j.id === "check" ? 1 : f), 0), hi = chosen.reduce((a, j) => a + j.hi * (j.id === "check" ? 1 : f), 0);
  const hours = chosen.reduce((a, j) => a + j.h, 0);
  const parts = new Set(chosen.map((j) => j.part));
  const box = { boxShadow: `inset 0 0 0 1px ${C.line}` };
  return (
    <div className="min-h-dvh [font-family:var(--f-gb-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/gara-ben`} className="text-[24px] font-bold uppercase tracking-[.06em] [font-family:var(--f-gb-d)]">Gara<span style={{ color: C.y }}> Bền</span></a>
        <nav aria-label="Gara Bền" className="flex gap-6 text-[15px] font-medium"><a href="#bao-gia" className="hover:underline">Báo giá</a><a href="#dat-lich" className="hover:underline">Đặt lịch</a></nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1240px] items-end gap-10 px-5 pb-16 pt-8 md:grid-cols-2 md:px-8 md:pt-16">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[.16em]" style={{ color: C.y }}>Bảo dưỡng · sửa chữa · 4 cầu nâng</p>
            <h1 className="mt-4 text-[clamp(2.6rem,6.4vw,5.4rem)] font-bold uppercase leading-[1.02] [font-family:var(--f-gb-d)]">Biết giá<br />trước khi<br />giao chìa khoá.</h1>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Chọn loại xe và hạng mục, thấy ngay khoảng giá và thời gian. Phát sinh thêm gì, thợ gọi hỏi trước khi làm.</p>
          </div>
          <Car on={parts} />
        </section>

        <section id="bao-gia" className="border-t px-5 py-16 md:px-8" style={{ borderColor: C.line }}>
          <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold uppercase [font-family:var(--f-gb-d)]">Báo giá nhanh</h2>
              <fieldset className="mt-8 min-w-0">
                <legend className="text-[15px] font-semibold">1. Loại xe</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {sizes.map((s, i) => (
                    <button key={s.k} type="button" aria-pressed={size === i} onClick={() => setSize(i)} className="min-h-16 rounded-[10px] p-3 text-left transition-colors" style={size === i ? { background: C.y, color: C.bg } : { background: C.card, ...box }}>
                      <b className="block text-[17px] [font-family:var(--f-gb-d)]">{s.k}</b><span className="text-[14px] opacity-80">{s.s}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mt-8 min-w-0">
                <legend className="text-[15px] font-semibold">2. Hạng mục</legend>
                <ul className="mt-3 space-y-2">
                  {jobs.map((j) => { const on = pick.includes(j.id); const m = j.id === "check" ? 1 : f; return (
                    <li key={j.id}>
                      <label className="flex min-h-14 cursor-pointer items-center gap-3 rounded-[10px] px-4 py-3" style={{ background: C.card, boxShadow: `inset 0 0 0 ${on ? 2 : 1}px ${on ? C.y : C.line}` }}>
                        <input type="checkbox" checked={on} onChange={() => setPick(on ? pick.filter((x) => x !== j.id) : [...pick, j.id])} className="size-5 accent-[#F5C518]" />
                        <span className="flex-1 text-[16px]">{j.k}</span>
                        <span className="tnum text-right text-[15px]" style={{ color: C.mute }}>{j.lo === j.hi ? k(j.lo * m) : `${k(j.lo * m)}–${k(j.hi * m)}`}</span>
                      </label>
                    </li>); })}
                </ul>
              </fieldset>
            </div>
            <div className="self-start rounded-[16px] p-6 md:p-8 lg:sticky lg:top-6" style={{ background: C.card, ...box }} aria-live="polite">
              <p className="text-[14px] font-semibold uppercase tracking-[.14em]" style={{ color: C.y }}>Ước tính</p>
              {chosen.length ? (
                <>
                  <p className="tnum mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold leading-tight [font-family:var(--f-gb-d)]">{lo === hi ? k(lo) : `${k(lo)} – ${k(hi)}`}</p>
                  <p className="mt-2 text-[16px]" style={{ color: C.mute }}>Khoảng {hours.toString().replace(".", ",")} giờ trên cầu nâng · {sizes[size].k}</p>
                  <p className="mt-5 text-[14px] leading-relaxed" style={{ color: C.mute }}>Giá đã gồm công thợ. Phụ tùng chính hãng hay tương đương, thợ báo bạn chọn trước khi thay.</p>
                </>
              ) : <p className="mt-3 text-[17px]">Chọn ít nhất một hạng mục.</p>}
            </div>
          </div>
        </section>

        <section id="dat-lich" className="px-5 pb-24 pt-4 md:px-8">
          <div className="mx-auto max-w-[1240px] rounded-[16px] p-6 md:p-10" style={{ background: C.ink, color: C.bg }}>
            <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold uppercase [font-family:var(--f-gb-d)]">Đặt giờ mang xe đến</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[620px] border-separate border-spacing-1.5 text-[15px]">
                <caption className="sr-only">Giờ còn trống trong tuần</caption>
                <thead><tr><th scope="col" className="w-16 text-left font-semibold">Giờ</th>{days.map((d) => <th key={d} scope="col" className="pb-1 text-left font-semibold">{d}</th>)}</tr></thead>
                <tbody>{slots.map((t) => (
                  <tr key={t}><th scope="row" className="tnum text-left font-semibold">{t}</th>
                    {days.map((d, i) => { const id = `${i}-${t}`; const x = full.has(id); const on = slot === id; return (
                      <td key={id}><button type="button" disabled={x} aria-pressed={on} onClick={() => { setSlot(id); setSent(false); }} className="relative min-h-11 w-full rounded-[8px] text-[14px] font-semibold disabled:cursor-not-allowed" style={on ? { background: C.bg, color: C.y } : x ? { background: "#DCDCD6", color: "#6B6B66" } : { background: "#fff", boxShadow: "inset 0 0 0 1px rgba(20,22,26,.2)" }}><span className="sr-only">{d} {t}: </span>{x ? "Kín" : on ? "Đã chọn" : "Trống"}</button></td>); })}
                  </tr>))}
                </tbody>
              </table>
            </div>
            {sent ? <p role="status" className="mt-6 rounded-[10px] p-4 text-[16px] font-medium" style={{ background: C.y }}>Đã giữ giờ. (Bản mẫu: chưa gửi đi đâu.) Gara sẽ gọi xác nhận trong giờ làm việc.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); if (slot) setSent(true); }} className="mt-6 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
                <label className="text-[14px] font-medium">Họ tên<input required autoComplete="name" className="mt-1.5 block h-12 w-full rounded-[8px] border border-black/25 bg-white px-3 text-[16px]" /></label>
                <label className="text-[14px] font-medium">Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-1.5 block h-12 w-full rounded-[8px] border border-black/25 bg-white px-3 text-[16px]" /></label>
                <label className="text-[14px] font-medium">Biển số (không bắt buộc)<input className="mt-1.5 block h-12 w-full rounded-[8px] border border-black/25 bg-white px-3 text-[16px]" /></label>
                <button disabled={!slot} className="min-h-12 self-end rounded-[8px] px-6 text-[16px] font-bold uppercase [font-family:var(--f-gb-d)] disabled:opacity-40" style={{ background: C.bg, color: C.y }}>{slot ? "Giữ giờ" : "Chọn giờ trước"}</button>
              </form>)}
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Gara Bền là xưởng giả định trong bản mẫu của BizForge. Giá, giờ trống và hạng mục đều hư cấu.</footer>
    </div>
  );
}
