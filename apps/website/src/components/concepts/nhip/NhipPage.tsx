"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-FIT-001 Nhịp: a pilates and yoga studio. Weekly timetable filtered by class type and level, seats left per class,
// class-pack pricing and a first-class booking. Schedule and prices are invented.
const C = { bg: "#F4F4F0", ink: "#111111", green: "#2D6A4F", lime: "#D8F36A", mute: "#5A5A55", line: "rgba(17,17,17,.12)" };
type Kind = "Pilates máy" | "Pilates thảm" | "Yoga" | "Giãn cơ";
const kinds: Kind[] = ["Pilates máy", "Pilates thảm", "Yoga", "Giãn cơ"];
const levels = ["Mọi trình độ", "Cơ bản", "Trung cấp"] as const;
const wk = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const classes: { d: number; t: string; k: Kind; lv: (typeof levels)[number]; left: number; who: string }[] = [
  { d: 0, t: "06:30", k: "Pilates máy", lv: "Cơ bản", left: 2, who: "HLV An" }, { d: 0, t: "18:00", k: "Yoga", lv: "Mọi trình độ", left: 6, who: "HLV Mai" },
  { d: 1, t: "07:00", k: "Pilates thảm", lv: "Mọi trình độ", left: 8, who: "HLV Quân" }, { d: 1, t: "19:30", k: "Pilates máy", lv: "Trung cấp", left: 0, who: "HLV An" },
  { d: 2, t: "06:30", k: "Giãn cơ", lv: "Mọi trình độ", left: 10, who: "HLV Mai" }, { d: 2, t: "18:00", k: "Pilates máy", lv: "Cơ bản", left: 3, who: "HLV Linh" },
  { d: 3, t: "12:15", k: "Pilates thảm", lv: "Cơ bản", left: 5, who: "HLV Quân" }, { d: 3, t: "19:30", k: "Yoga", lv: "Trung cấp", left: 4, who: "HLV Mai" },
  { d: 4, t: "07:00", k: "Pilates máy", lv: "Trung cấp", left: 1, who: "HLV Linh" }, { d: 4, t: "18:30", k: "Giãn cơ", lv: "Mọi trình độ", left: 9, who: "HLV An" },
  { d: 5, t: "08:00", k: "Yoga", lv: "Cơ bản", left: 7, who: "HLV Mai" }, { d: 5, t: "09:30", k: "Pilates máy", lv: "Cơ bản", left: 2, who: "HLV Linh" },
  { d: 6, t: "09:00", k: "Pilates thảm", lv: "Mọi trình độ", left: 6, who: "HLV Quân" }, { d: 6, t: "17:00", k: "Giãn cơ", lv: "Mọi trình độ", left: 12, who: "HLV An" },
];
const packs = [{ k: "Buổi đầu", n: "1 buổi", p: "199.000 đ", s: "Chỉ một lần, cho người mới" }, { k: "Gói 10", n: "10 buổi · 2 tháng", p: "2.900.000 đ", s: "290.000 đ một buổi" }, { k: "Không giới hạn", n: "1 tháng", p: "3.600.000 đ", s: "Đến mỗi ngày nếu muốn", hot: true }];

export function NhipPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [k, setK] = useState<Kind | "Tất cả">("Tất cả"); const [lv, setLv] = useState<(typeof levels)[number] | "Tất cả">("Tất cả");
  const [pick, setPick] = useState<number | null>(null); const [sent, setSent] = useState(false);
  const shown = classes.map((c, i) => ({ ...c, i })).filter((c) => (k === "Tất cả" || c.k === k) && (lv === "Tất cả" || c.lv === lv));
  const chosen = pick !== null ? classes[pick] : null;
  const chip = (on: boolean) => `min-h-11 rounded-full px-4 text-[14px] font-medium uppercase tracking-[.04em] transition-colors ${on ? "" : "hover:bg-black/5"}`;
  return (
    <div className="min-h-dvh [font-family:var(--f-nh-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/nhip`} className="text-[28px] font-bold uppercase tracking-[.02em] [font-family:var(--f-nh-d)]">Nhịp<span style={{ color: C.green }}>.</span></a>
        <nav aria-label="Nhịp" className="flex gap-6 text-[15px] font-medium"><a href="#lich" className="hover:underline">Lịch lớp</a><a href="#goi" className="hover:underline">Gói tập</a></nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1280px] gap-8 px-5 pb-14 pt-6 md:grid-cols-[1.3fr_.7fr] md:px-8 md:pt-12">
          <h1 className="text-[clamp(4rem,12vw,11rem)] font-bold uppercase leading-[1] [font-family:var(--f-nh-d)]">Thở.<br />Giữ.<br /><span style={{ color: C.green }}>Thả.</span></h1>
          <div className="flex flex-col justify-end gap-6">
            <div className="relative aspect-square w-full max-w-[320px] self-end" aria-hidden>
              {[0, 1, 2].map((i) => <motion.span key={i} className="absolute inset-0 rounded-full" style={{ border: `2px solid ${C.green}` }} animate={reduce ? undefined : { scale: [0.55, 1], opacity: [0.9, 0] }} transition={{ duration: 4, delay: i * 1.33, repeat: Infinity, ease: "easeOut" }} initial={{ scale: 0.55 + i * 0.15, opacity: 0.6 - i * 0.15 }} />)}
              <span className="absolute inset-[30%] grid place-items-center rounded-full text-[15px] font-medium uppercase tracking-[.12em]" style={{ background: C.lime }}>4 giây</span>
            </div>
            <p className="text-[18px] leading-relaxed" style={{ color: C.mute }}>Studio pilates và yoga, lớp tối đa 8 người. Huấn luyện viên chỉnh tư thế từng người, không ai tập một mình trong đám đông.</p>
            <a href="#lich" className="inline-flex min-h-12 w-fit items-center rounded-full px-7 text-[16px] font-medium uppercase tracking-[.06em] text-white" style={{ background: C.ink }}>Xem lịch tuần này</a>
          </div>
        </section>

        <section id="lich" className="border-t px-5 py-16 md:px-8" style={{ borderColor: C.line, background: "#fff" }}>
          <div className="mx-auto max-w-[1280px]">
            <div className="flex flex-col gap-6"><h2 className="text-[clamp(2.4rem,5vw,4.4rem)] font-bold uppercase leading-none [font-family:var(--f-nh-d)]">Lịch lớp</h2>
              <div className="flex flex-col gap-2">
                <div role="group" aria-label="Loại lớp" className="flex flex-wrap gap-1.5">{(["Tất cả", ...kinds] as const).map((x) => <button key={x} type="button" aria-pressed={k === x} onClick={() => setK(x)} className={chip(k === x)} style={k === x ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x}</button>)}</div>
                <div role="group" aria-label="Trình độ" className="flex flex-wrap gap-1.5">{(["Tất cả", ...levels] as const).map((x) => <button key={x} type="button" aria-pressed={lv === x} onClick={() => setLv(x)} className={chip(lv === x)} style={lv === x ? { background: C.lime } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x}</button>)}</div>
              </div></div>
            <p className="mt-6 text-[15px]" style={{ color: C.mute }} aria-live="polite">{shown.length} lớp tuần này</p>
            <div className="mt-4 grid gap-px overflow-hidden rounded-[16px] md:grid-cols-7" style={{ background: C.line, boxShadow: `inset 0 0 0 1px ${C.line}` }}>
              {wk.map((w, d) => { const list = shown.filter((c) => c.d === d); return (
                <div key={w} className={`p-3 ${list.length ? "" : "max-md:hidden"}`} style={{ background: "#fff" }}>
                  <h3 className="text-[22px] font-bold [font-family:var(--f-nh-d)]">{w}</h3>
                  <ul className="mt-3 space-y-2">
                    <AnimatePresence initial={false}>{list.map((c) => { const full = c.left === 0; const on = pick === c.i; return (
                      <motion.li key={c.i} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                        <button type="button" disabled={full} aria-pressed={on} onClick={() => { setPick(c.i); setSent(false); }} className="w-full rounded-[12px] p-3 text-left transition-colors disabled:cursor-not-allowed" style={on ? { background: C.green, color: "#fff" } : full ? { background: C.bg, color: "#6E6E69" } : { background: C.bg }}>
                          <span className="tnum block text-[22px] font-bold leading-none [font-family:var(--f-nh-d)]">{c.t}</span>
                          <span className="mt-1.5 block text-[14px] font-medium">{c.k}</span>
                          <span className="block text-[12px] opacity-75">{c.lv} · {c.who}</span>
                          <span className="mt-2 inline-block rounded-full px-2 py-0.5 text-[12px] font-medium" style={{ background: full ? "transparent" : on ? "rgba(255,255,255,.2)" : c.left <= 2 ? C.lime : "#fff" }}>{full ? "Đã kín" : `Còn ${c.left} chỗ`}</span>
                        </button></motion.li>); })}</AnimatePresence>
                    {!list.length && <li className="text-[13px]" style={{ color: C.mute }}>Không có lớp</li>}
                  </ul>
                </div>); })}
            </div>
          </div>
        </section>

        <section id="goi" className="mx-auto max-w-[1280px] px-5 py-16 md:px-8 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div>
              <h2 className="text-[clamp(2.4rem,5vw,4.4rem)] font-bold uppercase leading-none [font-family:var(--f-nh-d)]">Gói tập</h2>
              <ul className="mt-8 divide-y border-y" style={{ borderColor: C.line }}>
                {packs.map((p) => <li key={p.k} className="flex flex-wrap items-baseline justify-between gap-3 py-5" style={{ borderColor: C.line }}><span><b className="text-[24px] font-bold uppercase [font-family:var(--f-nh-d)]">{p.k}</b>{p.hot && <span className="ml-2 rounded-full px-2 py-0.5 align-middle text-[12px] font-medium" style={{ background: C.lime }}>Tập nhiều nhất</span>}<span className="block text-[15px]" style={{ color: C.mute }}>{p.n} · {p.s}</span></span><span className="tnum text-[22px] font-bold [font-family:var(--f-nh-d)]">{p.p}</span></li>)}
              </ul>
            </div>
            <div className="self-start rounded-[20px] p-6 md:p-8" style={{ background: C.ink, color: "#fff" }} aria-live="polite">
              <h3 className="text-[28px] font-bold uppercase [font-family:var(--f-nh-d)]">Đặt buổi đầu</h3>
              {chosen ? <p className="mt-3 text-[17px]"><b className="tnum">{wk[chosen.d]} · {chosen.t}</b> · {chosen.k}<br /><span className="text-white/70">{chosen.lv} · {chosen.who}</span></p> : <p className="mt-3 text-[16px] text-white/70">Chọn một lớp trong lịch bên trên.</p>}
              {sent ? <p role="status" className="mt-6 rounded-[12px] p-4 text-[16px]" style={{ background: C.lime, color: C.ink }}>Đã giữ chỗ. (Bản mẫu: chưa gửi đi đâu.) Nhớ đến sớm 10 phút.</p> : (
                <form onSubmit={(e) => { e.preventDefault(); if (chosen) setSent(true); }} className="mt-6 space-y-3">
                  <label className="block text-[14px] text-white/80">Họ tên<input required autoComplete="name" className="mt-2 block h-12 w-full rounded-[10px] bg-white px-4 text-[16px] text-[#111] focus:outline-none focus:ring-2 focus:ring-[#D8F36A]" /></label>
                  <label className="block text-[14px] text-white/80">Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-2 block h-12 w-full rounded-[10px] bg-white px-4 text-[16px] text-[#111] focus:outline-none focus:ring-2 focus:ring-[#D8F36A]" /></label>
                  <button disabled={!chosen} className="mt-2 min-h-12 w-full rounded-full text-[16px] font-medium uppercase tracking-[.06em] disabled:opacity-40" style={{ background: C.lime, color: C.ink }}>{chosen ? "Giữ chỗ · 199.000 đ" : "Chọn lớp trước"}</button>
                </form>)}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Nhịp là studio giả định trong bản mẫu của BizForge. Lịch, huấn luyện viên và giá đều hư cấu.</footer>
    </div>
  );
}
