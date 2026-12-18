"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useReduced } from "../useReduced";
import { BrothScene } from "./BrothScene";

// BF-FOOD-002 Nồi Mười Hai: a one-pot phở shop. The 12-hour broth told as a pinned scroll scene; a bowl builder draws the bowl you order (size, cuts, extras) with a live total, for pick-up or a table at a chosen time.
const C = { bg: "#F4ECDD", ink: "#24170F", chili: "#C8382A", gold: "#E3B04B", herb: "#4E7A3A", mute: "#6A5A4E", line: "rgba(36,23,15,.16)" };
const sizes = [{ k: "Vừa", p: 65000, r: 0.86 }, { k: "Lớn", p: 80000, r: 1 }];
const cuts = [
  { k: "Tái", d: "thăn bò chần tái", c: "#B4564A", hi: "#E7A79B" },
  { k: "Chín", d: "nạm luộc thái mỏng", c: "#8E5A43", hi: "#C9977F" },
  { k: "Gầu", d: "gầu giòn, béo", c: "#C99A6E", hi: "#F2D7B6" },
  { k: "Gân", d: "gân bò hầm mềm", c: "#D9C4A0", hi: "#F6EAD3" },
];
const extras = [{ k: "Trứng chần", p: 10000 }, { k: "Quẩy", p: 5000 }, { k: "Thêm bánh", p: 10000 }];
const SLOTS = ["6:30", "7:00", "7:30", "8:00", "11:30", "12:00"];
const vnd = (n: number) => n.toLocaleString("vi-VN") + " đ";
const SPOTS = [[-70, -30, -20], [40, -50, 15], [60, 30, -35], [-40, 45, 30], [0, 0, 5], [-90, 20, 60], [90, -10, -60], [10, 70, 40]];

function Bowl({ size, picked, egg, quay }: { size: number; picked: number[]; egg: boolean; quay: boolean }) {
  const reduce = useReduced();
  const pieces = picked.flatMap((c, k) => [SPOTS[(k * 2) % 8], SPOTS[(k * 2 + 1) % 8]].map((s, j) => ({ c, s, key: `${c}-${j}` })));
  return (
    <svg viewBox="-215 -215 430 430" className="w-full" role="img" aria-label={`Tô phở cỡ ${sizes[size].k}${picked.length ? ", " + picked.map((c) => cuts[c].k.toLowerCase()).join(", ") : ""}${egg ? ", trứng chần" : ""}${quay ? ", quẩy" : ""}`}>
      <circle cx="10" cy="14" r="190" fill="#000" opacity=".12" style={{ filter: "blur(10px)" }} />
      <motion.g animate={{ scale: sizes[size].r }} transition={{ type: "spring", stiffness: 160, damping: 18 }}>
        <circle r="190" fill="#FBF7EF" /><circle r="172" fill="none" stroke="#2F5D8A" strokeWidth="5" /><circle r="160" fill="#C58A43" />
        <circle r="160" fill="url(#nmh-shine)" />
        <defs><clipPath id="nmh-bowl"><circle r="158" /></clipPath><radialGradient id="nmh-shine" cx="35%" cy="30%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity=".25" /><stop offset="1" stopColor="#000" stopOpacity=".15" /></radialGradient></defs>
        <g clipPath="url(#nmh-bowl)">{Array.from({ length: 9 }, (_, k) => <path key={k} d={`M${-120 + k * 30} ${-60 + (k % 3) * 40}c30-20 60 20 90 0`} fill="none" stroke="#F1E6CF" strokeWidth="9" strokeLinecap="round" opacity=".9" />)}</g>
        <AnimatePresence>
          {pieces.map(({ c, s, key }) => (
            <motion.g key={key} initial={reduce ? false : { opacity: 0, scale: 1.6, y: -30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
              <g transform={`translate(${s[0]} ${s[1]}) rotate(${s[2]})`}><path d="M-38 -14c30-10 60-6 76 4l-6 22c-24-8-46-10-70-4z" fill={cuts[c].c} /><path d="M-30 -6c24-6 44-4 60 4" stroke={cuts[c].hi} strokeWidth="4" fill="none" /></g>
            </motion.g>))}
          {egg && <motion.g key="egg" initial={reduce ? false : { opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}><ellipse cx="-60" cy="80" rx="36" ry="30" fill="#FBF3E3" /><circle cx="-56" cy="78" r="16" fill="#F2A32B" /></motion.g>}
          {quay && <motion.g key="quay" initial={reduce ? false : { opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }}><rect x="70" y="60" width="110" height="26" rx="13" fill="#D79B4A" transform="rotate(-28 125 73)" /><rect x="76" y="92" width="100" height="24" rx="12" fill="#C98A3A" transform="rotate(-20 126 104)" /></motion.g>}
        </AnimatePresence>
        {[[-110, -90], [100, 110], [-20, -120], [130, -40]].map(([x, y], k) => <path key={k} d={`M${x} ${y}c10-18 34-18 44 0-10 12-34 12-44 0z`} fill={C.herb} />)}
        {[[-30, 40], [50, -100], [-130, 20]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="8" fill="#7DB04F" stroke="#F4ECDD" strokeWidth="3" />)}
      </motion.g>
    </svg>
  );
}

export function NoiMuoiHaiPage({ lang }: { lang: string }) {
  const reduce = useReduced();
  const [size, setSize] = useState(1); const [picked, setPicked] = useState<number[]>([0, 2]); const [ex, setEx] = useState<number[]>([]); const [n, setN] = useState(1);
  const [mode, setMode] = useState<"lay" | "ban">("lay"); const [slot, setSlot] = useState<number | null>(null); const [sent, setSent] = useState(false);
  const toggle = (arr: number[], set: (v: number[]) => void, k: number) => set(arr.includes(k) ? arr.filter((x) => x !== k) : [...arr, k].sort());
  const one = sizes[size].p + ex.reduce((s, k) => s + extras[k].p, 0);
  const total = one * n;
  const label = "text-[13px] font-bold uppercase tracking-[.2em]";
  const big = "uppercase leading-[1] [font-family:var(--f-nmh-d)]";
  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-dvh [font-family:var(--f-nmh-s)]" style={{ background: C.bg, color: C.ink }}>
      <main>
        <section className="relative overflow-hidden text-[#F4ECDD]" style={{ background: "#1E1410" }}>
          <header className="relative z-10 flex items-center justify-between px-5 py-6 md:px-12">
            <a href={`/${lang}/concepts/noi-muoi-hai`} className={`text-[26px] ${big}`}>Nồi <span style={{ color: C.gold }}>12</span></a>
            <nav aria-label="Nồi Mười Hai" className={`hidden gap-8 md:flex ${label}`}><a href="#muoi-hai-gio" className="hover:underline">12 giờ</a><a href="#goi-to" className="hover:underline">Gọi tô</a><a href="#gio-mo" className="hover:underline">Giờ mở</a></nav>
          </header>
          <div className="relative z-10 px-5 pb-16 pt-[8vh] md:px-12 md:pb-24">
            <p className={label} style={{ color: C.gold }}>Phở bò · 42 Hàng Than (giả định) · một nồi mỗi ngày</p>
            <h1 className={`mt-5 text-[clamp(4.4rem,15vw,15rem)] ${big}`}>
              {["Mười hai giờ", "cho một tô."].map((w, k) => (
                <span key={w} className="-my-[.12em] block overflow-hidden py-[.12em]"><motion.span className="block" style={k ? { color: C.gold } : undefined} initial={reduce ? false : { y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + k * 0.15, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span></span>))}
            </h1>
            <div className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6">
              <p className="max-w-[28rem] text-[18px] leading-relaxed opacity-85">Không bột ngọt, không đường phèn cho ngọt giả. Nồi bắt bếp lúc sáu giờ tối, mở cửa lúc sáu giờ sáng. Hết nồi là nghỉ.</p>
              <a href="#goi-to" className={`inline-flex min-h-12 items-center rounded-full px-7 ${label}`} style={{ background: C.chili, color: "#fff" }}>Gọi tô trước</a>
            </div>
          </div>
        </section>

        <BrothScene reduce={reduce} />

        <section id="goi-to" className="px-5 py-20 md:px-12 md:py-28">
          <div className="mx-auto grid max-w-[1200px] items-start gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div className="lg:sticky lg:top-8">
              <h2 className={`text-[clamp(3rem,7vw,6rem)] ${big}`}>Gọi tô <span style={{ color: C.chili }}>của bạn</span></h2>
              <div className="mx-auto mt-8 max-w-[440px]"><Bowl size={size} picked={picked} egg={ex.includes(0)} quay={ex.includes(1)} /></div>
            </div>
            <div>
              <p className={label} style={{ color: C.mute }}>Cỡ tô</p>
              <div role="radiogroup" aria-label="Cỡ tô" className="mt-3 grid grid-cols-2 gap-2">{sizes.map((s, k) => <button key={s.k} type="button" role="radio" aria-checked={size === k} onClick={() => setSize(k)} className="flex min-h-14 items-center justify-between rounded-[12px] px-5 text-[17px]" style={size === k ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}><span className="font-bold">{s.k}</span><span className="tnum">{vnd(s.p)}</span></button>)}</div>
              <p className={`mt-8 ${label}`} style={{ color: C.mute }}>Thịt (chọn bao nhiêu cũng được, không thêm tiền)</p>
              <div className="mt-3 grid grid-cols-2 gap-2">{cuts.map((c, k) => <button key={c.k} type="button" aria-pressed={picked.includes(k)} onClick={() => toggle(picked, setPicked, k)} className="flex min-h-16 items-center gap-3 rounded-[12px] px-4 py-3 text-left" style={picked.includes(k) ? { boxShadow: `inset 0 0 0 2px ${C.ink}`, background: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}><span aria-hidden className="h-4 w-8 shrink-0 rounded-full" style={{ background: c.c }} /><span><span className="block text-[16px] font-bold">{c.k}</span><span className="block text-[13px]" style={{ color: C.mute }}>{c.d}</span></span></button>)}</div>
              <p className={`mt-8 ${label}`} style={{ color: C.mute }}>Thêm</p>
              <div className="mt-3 flex flex-wrap gap-2">{extras.map((e, k) => <button key={e.k} type="button" aria-pressed={ex.includes(k)} onClick={() => toggle(ex, setEx, k)} className="min-h-11 rounded-full px-5 text-[15px]" style={ex.includes(k) ? { background: C.herb, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{e.k} <span className="tnum opacity-80">+{vnd(e.p)}</span></button>)}</div>

              <div className="mt-10 rounded-[18px] p-6 md:p-8" style={{ background: "#fff", boxShadow: `inset 0 0 0 1px ${C.line}` }} aria-live="polite">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div role="radiogroup" aria-label="Lấy mang về hay ăn tại quán" className="flex rounded-full p-1" style={{ background: C.bg }}>{([["lay", "Mang về"], ["ban", "Giữ bàn"]] as const).map(([v, t]) => <button key={v} type="button" role="radio" aria-checked={mode === v} onClick={() => setMode(v)} className="min-h-10 rounded-full px-5 text-[15px] font-bold" style={mode === v ? { background: C.ink, color: "#fff" } : undefined}>{t}</button>)}</div>
                  <div className="flex items-center gap-3"><span id="nmh-n" className="text-[15px]">Số tô</span><div className="flex items-center gap-2" aria-labelledby="nmh-n"><button type="button" aria-label="Bớt một tô" onClick={() => setN(Math.max(1, n - 1))} className="size-11 rounded-full" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>−</button><output className="tnum w-6 text-center text-[18px]">{n}</output><button type="button" aria-label="Thêm một tô" onClick={() => setN(Math.min(8, n + 1))} className="size-11 rounded-full" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>+</button></div></div>
                </div>
                <p className={`mt-6 ${label}`} style={{ color: C.mute }}>Giờ {mode === "lay" ? "đến lấy" : "đến ăn"} (ngày mai)</p>
                <div role="radiogroup" aria-label="Chọn giờ" className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">{SLOTS.map((s, k) => <button key={s} type="button" role="radio" aria-checked={slot === k} onClick={() => setSlot(k)} className="tnum min-h-11 rounded-[10px] text-[15px]" style={slot === k ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{s}</button>)}</div>
                <dl className="mt-6 space-y-2 border-t pt-5 text-[15px]" style={{ borderColor: C.line }}>
                  <div className="flex justify-between"><dt style={{ color: C.mute }}>Một tô {sizes[size].k.toLowerCase()}{picked.length ? ` · ${picked.map((c) => cuts[c].k.toLowerCase()).join(", ")}` : ""}</dt><dd className="tnum">{vnd(one)}</dd></div>
                  <div className="flex justify-between border-t pt-3 text-[22px]" style={{ borderColor: C.line }}><dt className="font-bold">Tổng · {n} tô</dt><dd className="tnum font-bold">{vnd(total)}</dd></div>
                </dl>
                {sent ? <p role="status" className="mt-5 rounded-[12px] p-4 text-[15px]" style={{ background: C.bg }}>Đã ghi {n} tô lúc {SLOTS[slot ?? 0]}. (Bản mẫu: chưa gửi đi đâu.) Trả tiền khi đến.</p> :
                  <form className="mt-5 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); if (slot !== null && picked.length) setSent(true); }}>
                    <label className="flex-1 text-[14px]"><span className="sr-only">Số điện thoại</span><input required inputMode="tel" placeholder="Số điện thoại" className="block h-12 w-full rounded-[10px] px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-[#C8382A]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                    <button disabled={slot === null || !picked.length} className={`min-h-12 rounded-full px-7 ${label} text-white disabled:opacity-40`} style={{ background: C.chili }}>{!picked.length ? "Chọn thịt" : slot === null ? "Chọn giờ" : "Gửi"}</button>
                  </form>}
              </div>
            </div>
          </div>
        </section>

        <section id="gio-mo" className="px-5 pb-24 md:px-12">
          <div className="mx-auto grid max-w-[1200px] gap-px overflow-hidden rounded-[18px] md:grid-cols-3" style={{ background: C.line }}>
            {[["Mở cửa", "6:00 đến khi hết nồi (thường 13:00)"], ["Nghỉ", "Thứ Hai đầu tháng, để cọ nồi"], ["Chỗ ngồi", "22 ghế nhựa thấp, vỉa hè có mái"]].map(([a, b]) => <div key={a} className="p-7" style={{ background: C.bg }}><p className={label} style={{ color: "#A32A1E" }}>{a}</p><p className="mt-2 text-[20px]">{b}</p></div>)}
          </div>
        </section>
      </main>
      <footer className="px-5 pb-20 text-center text-[13px]" style={{ color: C.mute }}>Nồi Mười Hai là quán giả định trong bản mẫu của BizForge. Địa chỉ, giá và giờ mở cửa chỉ để minh hoạ. Hình vẽ bằng code.</footer>
    </div>
    </MotionConfig>
  );
}
