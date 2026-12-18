"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-FASHION-001 Vải Thô: a local linen label. Garments drawn in SVG, colour swatches per item, a size advisor, a slide-in bag.
const C = { bg: "#EDE8DF", ink: "#1B1A17", rust: "#A3360A", mute: "#5F5A50", line: "rgba(27,26,23,.14)" };
type Cut = "shirt" | "dress" | "pants" | "jacket";
const colors = { "Mộc": "#E4DBC9", "Rêu": "#6B7451", "Gạch": "#B4532A", "Chàm": "#2B3A55", "Than": "#2A2826" } as const;
type Col = keyof typeof colors;
const items: { n: string; cut: Cut; p: number; cols: Col[] }[] = [
  { n: "Sơ mi cổ tàu", cut: "shirt", p: 690000, cols: ["Mộc", "Chàm", "Than"] },
  { n: "Đầm suông dài", cut: "dress", p: 890000, cols: ["Gạch", "Mộc", "Rêu"] },
  { n: "Quần ống rộng", cut: "pants", p: 650000, cols: ["Than", "Mộc", "Rêu"] },
  { n: "Áo khoác thợ", cut: "jacket", p: 1190000, cols: ["Chàm", "Rêu", "Gạch"] },
];
const vnd = (n: number) => n.toLocaleString("vi-VN") + " đ";

function Garment({ cut, fill, className = "" }: { cut: Cut; fill: string; className?: string }) {
  const s = { fill, stroke: C.ink, strokeWidth: 3, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden>
      {cut === "shirt" && <><path d="M70 30l-40 20-18 60 26 8 12-30v130h100V78l12 30 26-8-18-60-40-20c-6 14-18 20-30 20s-24-6-30-20z" {...s} /><path d="M100 50v160" stroke={C.ink} strokeWidth="2" /><circle cx="100" cy="80" r="3" fill={C.ink} /><circle cx="100" cy="110" r="3" fill={C.ink} /><circle cx="100" cy="140" r="3" fill={C.ink} /></>}
      {cut === "dress" && <><path d="M76 20h48l6 50 40 150H30L70 70z" {...s} /><path d="M70 70h60" stroke={C.ink} strokeWidth="2" /><path d="M84 20c4 12 28 12 32 0" fill="none" stroke={C.ink} strokeWidth="2" /></>}
      {cut === "pants" && <><path d="M52 20h96l14 200h-46l-16-140-16 140H38z" {...s} /><path d="M52 40h96" stroke={C.ink} strokeWidth="2" /><path d="M100 40v40" stroke={C.ink} strokeWidth="2" /></>}
      {cut === "jacket" && <><path d="M66 26l-38 18-16 120 28 4 10-70v120h100V98l10 70 28-4-16-120-38-18-34 60z" {...s} /><path d="M100 86v124" stroke={C.ink} strokeWidth="2" /><rect x="60" y="140" width="28" height="26" {...s} strokeWidth={2} /><rect x="112" y="140" width="28" height="26" {...s} strokeWidth={2} /></>}
    </svg>
  );
}

function sizeFor(h: number, w: number) {
  const bmi = w / (h / 100) ** 2; const base = h < 155 ? 0 : h < 163 ? 1 : h < 171 ? 2 : h < 179 ? 3 : 4;
  const i = Math.max(0, Math.min(4, base + (bmi > 25 ? 1 : bmi < 18.5 ? -1 : 0)));
  return ["XS", "S", "M", "L", "XL"][i];
}

export function VaiThoPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [pick, setPick] = useState<Record<string, Col>>(Object.fromEntries(items.map((i) => [i.n, i.cols[0]])));
  const [h, setH] = useState(160); const [w, setW] = useState(52);
  const [bag, setBag] = useState<{ n: string; c: Col; s: string; p: number }[]>([]); const [open, setOpen] = useState(false);
  const size = sizeFor(h, w);
  const add = (i: (typeof items)[number]) => { setBag((b) => [...b, { n: i.n, c: pick[i.n], s: size, p: i.p }]); setOpen(true); };
  const total = bag.reduce((a, b) => a + b.p, 0);
  return (
    <div className="min-h-dvh [font-family:var(--f-vt-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="flex h-16 items-center justify-between border-b px-5 md:px-10" style={{ borderColor: C.line }}>
        <a href={`/${lang}/concepts/vai-tho`} className="text-[22px] font-extrabold tracking-[-0.03em] [font-family:var(--f-vt-d)]">VẢI THÔ</a>
        <nav aria-label="Vải Thô" className="hidden gap-8 text-[14px] uppercase tracking-[.12em] md:flex"><a href="#bo-suu-tap" className="hover:underline">Mùa khô</a><a href="#chon-size" className="hover:underline">Chọn size</a><a href="#xuong" className="hover:underline">Xưởng may</a></nav>
        <button type="button" onClick={() => setOpen(true)} className="min-h-11 rounded-full px-4 text-[14px] font-bold ring-1" style={{ boxShadow: `inset 0 0 0 1px ${C.ink}` }}>Túi ({bag.length})</button>
      </header>
      <main>
        <section className="relative overflow-hidden border-b px-5 pb-10 pt-10 md:px-10 md:pt-16" style={{ borderColor: C.line }}>
          <p className="text-[13px] uppercase tracking-[.16em]" style={{ color: C.rust }}>Bộ sưu tập Mùa khô · 100% linen</p>
          <h1 className="mt-4 text-[clamp(4rem,15vw,15rem)] font-extrabold leading-[.82] tracking-[-0.05em] [font-family:var(--f-vt-d)]">Mặc nhẹ<br /><span style={{ color: C.rust }}>như gió.</span></h1>
          <div className="mt-10 grid items-end gap-8 md:grid-cols-[1fr_auto]">
            <p className="max-w-[30rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Linen giặt mềm, may tại một xưởng 12 người ở Gò Vấp. Dáng rộng, màu nhuộm từ đất, mặc được cả năm ở Sài Gòn.</p>
            <div className="flex items-end gap-3" aria-hidden>
              {(["shirt", "dress", "jacket"] as Cut[]).map((c, i) => (
                <motion.div key={c} initial={reduce ? false : { y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 * i, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
                  <Garment cut={c} fill={Object.values(colors)[i + 1]} className={i === 1 ? "w-[110px] md:w-[150px]" : "w-[80px] md:w-[110px]"} />
                </motion.div>))}
            </div>
          </div>
        </section>
        <div className="overflow-hidden border-b py-3 text-[15px] font-bold uppercase tracking-[.14em]" style={{ borderColor: C.line, background: C.ink, color: C.bg }} aria-hidden>
          <div className={`flex w-max gap-10 ${reduce ? "" : "animate-[vt-marquee_28s_linear_infinite]"}`}>{Array.from({ length: 2 }, (_, k) => <span key={k} className="flex gap-10">{["Giao toàn quốc 2–4 ngày", "Đổi size trong 7 ngày", "Nhuộm màu từ đất", "May tại Việt Nam", "Giặt máy được"].map((t) => <span key={t}>{t} ✺</span>)}</span>)}</div>
          <style>{`@keyframes vt-marquee{to{transform:translateX(-50%)}}`}</style>
        </div>

        <section id="bo-suu-tap" className="px-5 py-16 md:px-10 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="text-[clamp(2.2rem,5vw,4rem)] font-extrabold tracking-[-0.03em] [font-family:var(--f-vt-d)]">Mùa khô, 4 món</h2><p className="text-[15px]" style={{ color: C.mute }}>Size gợi ý cho bạn: <b style={{ color: C.ink }}>{size}</b> · <a href="#chon-size" className="underline">đổi</a></p></div>
          <ul className="mt-10 grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4" style={{ background: C.line }}>
            {items.map((i) => (
              <li key={i.n} className="flex flex-col p-5" style={{ background: C.bg }}>
                <div className="grid aspect-[4/5] place-items-center" style={{ background: "#E3DDD1" }}>
                  <AnimatePresence mode="wait"><motion.div key={pick[i.n]} initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="w-[62%]"><Garment cut={i.cut} fill={colors[pick[i.n]]} className="w-full" /></motion.div></AnimatePresence>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3"><h3 className="text-[17px] font-bold">{i.n}</h3><span className="tnum text-[15px]">{vnd(i.p)}</span></div>
                <div className="mt-3 flex items-center gap-2" role="radiogroup" aria-label={`Màu ${i.n}`}>
                  {i.cols.map((c) => <button key={c} type="button" role="radio" aria-checked={pick[i.n] === c} aria-label={c} title={c} onClick={() => setPick({ ...pick, [i.n]: c })} className="grid size-11 place-items-center rounded-full"><span className="size-7 rounded-full" style={{ background: colors[c], boxShadow: pick[i.n] === c ? `0 0 0 2px ${C.bg}, 0 0 0 4px ${C.ink}` : `inset 0 0 0 1px ${C.line}` }} /></button>)}
                  <span className="ml-1 text-[14px]" style={{ color: C.mute }}>{pick[i.n]}</span>
                </div>
                <button type="button" onClick={() => add(i)} className="mt-4 min-h-12 rounded-full text-[15px] font-bold transition-colors hover:opacity-90" style={{ background: C.ink, color: C.bg }}>Thêm vào túi · size {size}</button>
              </li>))}
          </ul>
        </section>

        <section id="chon-size" className="border-y px-5 py-16 md:px-10 md:py-24" style={{ borderColor: C.line, background: "#E3DDD1" }}>
          <div className="mx-auto grid max-w-[1100px] items-center gap-10 md:grid-cols-2">
            <div><h2 className="text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[.95] tracking-[-0.03em] [font-family:var(--f-vt-d)]">Không chắc size?</h2><p className="mt-5 max-w-[26rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Kéo chiều cao và cân nặng. Dáng Vải Thô rộng sẵn, nên nếu ở giữa hai size, chọn size nhỏ hơn.</p></div>
            <div className="rounded-[4px] p-6 md:p-8" style={{ background: C.bg }}>
              <label className="block text-[15px] font-bold">Chiều cao: <output className="tnum">{h} cm</output><input type="range" min={145} max={190} value={h} onChange={(e) => setH(+e.target.value)} className="mt-3 block w-full accent-[#C2410C]" /></label>
              <label className="mt-6 block text-[15px] font-bold">Cân nặng: <output className="tnum">{w} kg</output><input type="range" min={38} max={95} value={w} onChange={(e) => setW(+e.target.value)} className="mt-3 block w-full accent-[#C2410C]" /></label>
              <div className="mt-8 flex items-center gap-5 border-t pt-6" style={{ borderColor: C.line }} aria-live="polite"><span className="text-[64px] font-extrabold leading-none [font-family:var(--f-vt-d)]" style={{ color: C.rust }}>{size}</span><span className="text-[15px]" style={{ color: C.mute }}>Size gợi ý. Đổi miễn phí trong 7 ngày nếu chưa vừa.</span></div>
            </div>
          </div>
        </section>

        <section id="xuong" className="grid gap-10 px-5 py-16 md:grid-cols-3 md:px-10 md:py-24">
          {[["01", "Vải", "Linen dệt thưa, giặt đá cho mềm trước khi cắt. Càng giặt càng mềm."], ["02", "Màu", "Nhuộm từ củ nâu, lá chàm và đất đỏ. Mỗi mẻ lệch nhau một chút."], ["03", "May", "Một xưởng, 12 thợ, đường may kép ở vai và nách để mặc lâu."]].map(([k, t, s]) => (
            <div key={k} className="border-t pt-6" style={{ borderColor: C.ink }}><span className="text-[14px] font-bold" style={{ color: C.rust }}>{k}</span><h3 className="mt-3 text-[28px] font-extrabold [font-family:var(--f-vt-d)]">{t}</h3><p className="mt-3 text-[16px] leading-relaxed" style={{ color: C.mute }}>{s}</p></div>))}
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-8 text-[13px] md:px-10" style={{ borderColor: C.line, color: C.mute }}>Vải Thô là thương hiệu giả định trong bản mẫu của BizForge. Hình quần áo vẽ bằng code.</footer>

      <AnimatePresence>{open && (
        <motion.div className="fixed inset-0 z-50 flex justify-end bg-black/30" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.aside role="dialog" aria-modal="true" aria-label="Túi đồ" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            className="flex h-full w-full max-w-[420px] flex-col p-6" style={{ background: C.bg }} initial={reduce ? false : { x: "100%" }} animate={{ x: 0 }} exit={reduce ? { opacity: 0 } : { x: "100%" }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
            <div className="flex items-center justify-between"><h2 className="text-[28px] font-extrabold [font-family:var(--f-vt-d)]">Túi ({bag.length})</h2><button type="button" autoFocus onClick={() => setOpen(false)} className="min-h-11 px-3 text-[15px] underline">Đóng</button></div>
            <ul className="mt-6 flex-1 divide-y overflow-auto" style={{ borderColor: C.line }}>
              {bag.length === 0 && <li className="py-6 text-[15px]" style={{ color: C.mute }}>Túi đang trống.</li>}
              {bag.map((b, k) => <li key={k} className="flex items-center gap-4 py-4" style={{ borderColor: C.line }}><span className="size-10 rounded-full" style={{ background: colors[b.c], boxShadow: `inset 0 0 0 1px ${C.line}` }} /><span className="flex-1 text-[15px]"><b>{b.n}</b><br /><span style={{ color: C.mute }}>{b.c} · size {b.s}</span></span><span className="tnum text-[15px]">{vnd(b.p)}</span></li>)}
            </ul>
            <div className="border-t pt-5" style={{ borderColor: C.line }}>
              <p className="flex justify-between text-[17px] font-bold"><span>Tạm tính</span><span className="tnum">{vnd(total)}</span></p>
              <button type="button" disabled={!bag.length} className="mt-4 min-h-12 w-full rounded-full text-[15px] font-bold disabled:opacity-40" style={{ background: C.rust, color: "#fff" }}>Đặt hàng (bản mẫu, không thanh toán)</button>
            </div>
          </motion.aside>
        </motion.div>)}</AnimatePresence>
    </div>
  );
}
