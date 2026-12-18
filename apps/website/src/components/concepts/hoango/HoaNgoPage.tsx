"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-FLOWER-001 Hoa Ngõ: a small alley flower shop. Build a bouquet: pick the main flower, colour mood and size;
// the bouquet drawn in code is rebuilt live, a card message is previewed, and delivery is booked by time window. Prices invented.
const C = { bg: "#FBF4F1", ink: "#2E1F24", rose: "#B23A5B", leaf: "#4E7A4A", mute: "#6E5A60", line: "rgba(46,31,36,.14)", paper: "#EADBC8" };
const flowers = [{ k: "Hồng", p: 35 }, { k: "Cúc hoạ mi", p: 20 }, { k: "Tulip", p: 45 }, { k: "Cẩm tú cầu", p: 60 }] as const;
const moods = [{ k: "Hồng phấn", c: ["#F4B6C2", "#E77F9A", "#FFE3E8"] }, { k: "Trắng kem", c: ["#FFFDF6", "#F1E6C8", "#E5D9B6"] }, { k: "Cam đất", c: ["#F2A65A", "#D96C3B", "#F7D2A0"] }, { k: "Tím khói", c: ["#B9A3D6", "#8C6BB1", "#DCD0EE"] }];
const sizes = [{ k: "Nhỏ", n: 7, wrap: 60 }, { k: "Vừa", n: 12, wrap: 80 }, { k: "Lớn", n: 20, wrap: 120 }];
const windows = ["8:00–11:00", "11:00–14:00", "14:00–17:00", "17:00–20:00"];
const vnd = (n: number) => `${(n * 1000).toLocaleString("vi-VN")} đ`;

function Bouquet({ f, mood, n }: { f: number; mood: number; n: number }) {
  const reduce = useReducedMotion();
  const cs = moods[mood].c;
  const pts = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + i * 0.7; const r = 18 + (i % 4) * 14; return { x: 150 + Math.cos(a) * r * 1.3, y: 110 + Math.sin(a) * r * 0.8 - (i % 3) * 6, c: cs[i % 3] }; });
  const head = (x: number, y: number, c: string) => {
    if (f === 0) return <><circle cx={x} cy={y} r="15" fill={c} /><path d={`M${x - 8} ${y} q8 -10 16 0 q-8 10 -16 0`} fill="rgba(0,0,0,.12)" /><circle cx={x} cy={y} r="5" fill="rgba(0,0,0,.12)" /></>;
    if (f === 1) return <>{[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <ellipse key={k} cx={x} cy={y - 9} rx="4" ry="9" fill="#fff" stroke={C.line} transform={`rotate(${k * 45} ${x} ${y})`} />)}<circle cx={x} cy={y} r="5" fill="#F2C14E" /></>;
    if (f === 2) return <path d={`M${x - 11} ${y + 10} L${x - 12} ${y - 8} L${x - 5} ${y - 2} L${x} ${y - 13} L${x + 5} ${y - 2} L${x + 12} ${y - 8} L${x + 11} ${y + 10} Z`} fill={c} stroke="rgba(0,0,0,.1)" />;
    return <>{[[-7, -6], [7, -6], [0, 0], [-7, 6], [7, 6], [0, -11], [0, 11]].map(([dx, dy], k) => <circle key={k} cx={x + dx} cy={y + dy} r="7" fill={c} stroke="rgba(255,255,255,.6)" />)}</>;
  };
  return (
    <svg viewBox="0 0 300 300" className="w-full max-w-[380px]" role="img" aria-label={`Bó ${flowers[f].k} tông ${moods[mood].k}, ${n} bông`}>
      {pts.map((p, i) => <line key={`s${i}`} x1={p.x} y1={p.y} x2={150} y2={250} stroke={C.leaf} strokeWidth="2.5" />)}
      {[-40, -15, 15, 40].map((dx) => <ellipse key={dx} cx={150 + dx} cy={130} rx="10" ry="26" fill={C.leaf} opacity=".8" transform={`rotate(${dx} ${150 + dx} 130)`} />)}
      <AnimatePresence initial={false}>
        {pts.map((p, i) => (
          <motion.g key={`${f}-${mood}-${i}`} initial={reduce ? false : { scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: reduce ? 0 : i * 0.03 }} style={{ originX: `${p.x}px`, originY: `${p.y}px` }}>{head(p.x, p.y, p.c)}</motion.g>
        ))}
      </AnimatePresence>
      <path d="M92 168 L150 290 L208 168 Q150 186 92 168 Z" fill={C.paper} stroke="rgba(0,0,0,.12)" />
      <path d="M128 232 Q150 222 172 232 L162 248 L150 238 L138 248 Z" fill={C.rose} />
    </svg>
  );
}

export function HoaNgoPage({ lang }: { lang: string }) {
  const [f, setF] = useState(0); const [mood, setMood] = useState(0); const [sz, setSz] = useState(1);
  const [msg, setMsg] = useState("Chúc mừng sinh nhật. Luôn vui nhé!"); const [win, setWin] = useState<number | null>(null); const [sent, setSent] = useState(false);
  const total = flowers[f].p * sizes[sz].n + sizes[sz].wrap;
  const seg = (on: boolean) => `min-h-11 rounded-full px-4 text-[15px] font-medium transition-colors ${on ? "text-white" : "hover:bg-black/5"}`;
  return (
    <div className="min-h-dvh [font-family:var(--f-hn-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/hoa-ngo`} className="text-[26px] italic [font-family:var(--f-hn-d)]">Hoa Ngõ</a>
        <nav aria-label="Hoa Ngõ" className="flex gap-6 text-[15px] font-medium"><a href="#bo-hoa" className="hover:underline">Tự chọn bó</a><a href="#giao" className="hover:underline">Giao hoa</a></nav>
      </header>
      <main>
        <section className="mx-auto max-w-[1200px] px-5 pb-6 pt-10 text-center md:px-8 md:pt-16">
          <p className="text-[14px] font-semibold uppercase tracking-[.2em]" style={{ color: C.rose }}>Tiệm hoa trong hẻm · hoa về mỗi sáng</p>
          <h1 className="mx-auto mt-4 max-w-[16ch] text-[clamp(2.6rem,6.6vw,5.4rem)] font-medium leading-[1.05] [font-family:var(--f-hn-d)]">Bó hoa của bạn, <i style={{ color: C.rose }}>theo ý bạn.</i></h1>
          <p className="mx-auto mt-5 max-w-[48ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Chọn loại hoa, tông màu và cỡ bó. Tiệm cắm đúng như hình và gửi ảnh bó thật trước khi giao.</p>
        </section>

        <section id="bo-hoa" className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 py-12 md:grid-cols-2 md:px-8">
          <div className="grid place-items-center rounded-[200px_200px_24px_24px] p-6 md:sticky md:top-6" style={{ background: "#fff" }}><Bouquet f={f} mood={mood} n={sizes[sz].n} /></div>
          <div className="min-w-0 space-y-8">
            <div><h2 className="text-[22px] font-semibold [font-family:var(--f-hn-d)]">Hoa chính</h2>
              <div role="group" aria-label="Hoa chính" className="mt-3 flex flex-wrap gap-2">{flowers.map((x, i) => <button key={x.k} type="button" aria-pressed={f === i} onClick={() => setF(i)} className={seg(f === i)} style={f === i ? { background: C.rose } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x.k} · <span className="tnum">{vnd(x.p)}</span>/bông</button>)}</div></div>
            <div><h2 className="text-[22px] font-semibold [font-family:var(--f-hn-d)]">Tông màu</h2>
              <div role="group" aria-label="Tông màu" className="mt-3 flex flex-wrap gap-2">{moods.map((m, i) => <button key={m.k} type="button" aria-pressed={mood === i} onClick={() => setMood(i)} className="flex min-h-11 items-center gap-2 rounded-full px-3 pr-4 text-[15px]" style={{ boxShadow: `inset 0 0 0 ${mood === i ? 2 : 1}px ${mood === i ? C.ink : C.line}`, background: mood === i ? "#fff" : undefined }}><span className="flex" aria-hidden>{m.c.map((c) => <span key={c} className="-mr-1.5 size-5 rounded-full ring-2 ring-white" style={{ background: c }} />)}</span><span className="ml-1.5">{m.k}</span></button>)}</div></div>
            <div><h2 className="text-[22px] font-semibold [font-family:var(--f-hn-d)]">Cỡ bó</h2>
              <div role="group" aria-label="Cỡ bó" className="mt-3 grid grid-cols-3 gap-2">{sizes.map((s, i) => <button key={s.k} type="button" aria-pressed={sz === i} onClick={() => setSz(i)} className="min-h-14 rounded-[14px] text-[15px]" style={sz === i ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}><b className="block">{s.k}</b>{s.n} bông</button>)}</div></div>
            <label className="block"><span className="text-[22px] font-semibold [font-family:var(--f-hn-d)]">Lời nhắn trên thiệp</span>
              <textarea value={msg} maxLength={120} onChange={(e) => setMsg(e.target.value)} rows={2} className="mt-3 block w-full rounded-[14px] border border-black/20 bg-white p-3 text-[16px]" />
            </label>
            <div className="rotate-[-1.5deg] rounded-[6px] p-5 shadow-[0_10px_30px_-12px_rgba(46,31,36,.35)]" style={{ background: "#fff" }} role="figure" aria-label="Xem trước thiệp"><p className="text-[20px] italic leading-snug [font-family:var(--f-hn-d)]">{msg || "…"}</p></div>
            <p className="flex items-baseline justify-between gap-4 border-t pt-4 text-[17px]" style={{ borderColor: C.line }} aria-live="polite"><span>{sizes[sz].n} bông {flowers[f].k.toLowerCase()}, giấy gói và thiệp</span><b className="tnum shrink-0 whitespace-nowrap text-[26px] [font-family:var(--f-hn-d)]">{vnd(total)}</b></p>
          </div>
        </section>

        <section id="giao" className="px-5 pb-24 pt-8 md:px-8">
          <div className="mx-auto max-w-[1200px] rounded-[24px] p-6 md:p-10" style={{ background: C.rose, color: "#fff" }}>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium [font-family:var(--f-hn-d)]">Giao trong ngày, nội thành</h2>
            <div role="group" aria-label="Khung giờ giao" className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-4">{windows.map((w, i) => <button key={w} type="button" aria-pressed={win === i} onClick={() => { setWin(i); setSent(false); }} className="tnum min-h-12 rounded-[12px] text-[16px] font-semibold" style={win === i ? { background: "#fff", color: C.rose } : { boxShadow: "inset 0 0 0 1px rgba(255,255,255,.5)" }}>{w}</button>)}</div>
            {sent ? <p role="status" className="mt-6 rounded-[12px] p-4 text-[16px]" style={{ background: "#fff", color: C.ink }}>Đã nhận đơn. (Bản mẫu: chưa gửi đi đâu.) Tiệm sẽ gửi ảnh bó hoa trước khi giao.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); if (win !== null) setSent(true); }} className="mt-6 grid gap-3 md:grid-cols-[1fr_1fr_auto]">
                <label className="text-[14px] font-medium">Người nhận<input required className="mt-1.5 block h-12 w-full rounded-[10px] bg-white px-3 text-[16px] text-[#2E1F24]" /></label>
                <label className="text-[14px] font-medium">Địa chỉ giao<input required autoComplete="street-address" className="mt-1.5 block h-12 w-full rounded-[10px] bg-white px-3 text-[16px] text-[#2E1F24]" /></label>
                <button disabled={win === null} className="min-h-12 self-end rounded-full bg-white px-6 text-[16px] font-semibold disabled:opacity-50" style={{ color: C.rose }}>{win === null ? "Chọn giờ giao" : `Đặt · ${vnd(total + 30)}`}</button>
              </form>)}
            <p className="mt-4 text-[14px] text-white/85">Phí giao nội thành {vnd(30)}.</p>
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Hoa Ngõ là tiệm giả định trong bản mẫu của BizForge. Hoa, giá và khung giờ đều hư cấu.</footer>
    </div>
  );
}
