"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-REAL-001 Ngõ Nắng: a small apartment agency. Listings filtered by district/bedrooms/budget, a code-drawn map whose pins
// follow the filter, a loan calculator, and a viewing request. All listings are invented.
const C = { bg: "#FFFDF7", ink: "#1A1A1A", sun: "#FFC83D", deep: "#7A4F00", mute: "#5B5850", line: "rgba(26,26,26,.12)", map: "#F3EEDF" };
type L = { id: number; n: string; q: string; br: number; m2: number; p: number; x: number; y: number; tag: string; tone: string };
const listings: L[] = [
  { id: 1, n: "Căn góc hai mặt thoáng", q: "Quận 3", br: 2, m2: 68, p: 4.2, x: 48, y: 40, tag: "Sổ hồng", tone: "#F7D9A8" },
  { id: 2, n: "Studio gần chợ Bàn Cờ", q: "Quận 3", br: 1, m2: 38, p: 2.1, x: 54, y: 48, tag: "Có nội thất", tone: "#E9E2CF" },
  { id: 3, n: "Ba phòng nhìn sông", q: "Bình Thạnh", br: 3, m2: 96, p: 6.8, x: 70, y: 30, tag: "Ban công rộng", tone: "#CFE0D8" },
  { id: 4, n: "Hai phòng trong hẻm yên", q: "Bình Thạnh", br: 2, m2: 64, p: 3.6, x: 64, y: 22, tag: "Gần trường", tone: "#F4CBB8" },
  { id: 5, n: "Căn hộ dịch vụ cải tạo", q: "Phú Nhuận", br: 1, m2: 45, p: 2.6, x: 40, y: 24, tag: "Cho thuê sẵn", tone: "#DCD6F0" },
  { id: 6, n: "Duplex tầng thượng", q: "Phú Nhuận", br: 3, m2: 110, p: 7.9, x: 32, y: 16, tag: "Sân thượng", tone: "#F7D9A8" },
  { id: 7, n: "Hai phòng mới bàn giao", q: "Quận 7", br: 2, m2: 72, p: 3.9, x: 58, y: 80, tag: "Sổ hồng", tone: "#CFE0D8" },
  { id: 8, n: "Ba phòng gần công viên", q: "Quận 7", br: 3, m2: 92, p: 5.4, x: 46, y: 86, tag: "Hồ bơi", tone: "#E9E2CF" },
];
const districts = ["Tất cả", "Quận 3", "Bình Thạnh", "Phú Nhuận", "Quận 7"];
const budgets = [["Mọi mức giá", 99], ["Dưới 3 tỷ", 3], ["Dưới 5 tỷ", 5], ["Dưới 7 tỷ", 7]] as const;
const ty = (n: number) => n.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " tỷ";
const vnd = (n: number) => Math.round(n / 1000) * 1000 > 0 ? (Math.round(n / 1000) * 1000).toLocaleString("vi-VN") + " đ" : "–";

function Plan({ br, tone }: { br: number; tone: string }) {
  return (
    <svg viewBox="0 0 160 110" className="h-full w-full" aria-hidden>
      <rect width="160" height="110" fill={tone} />
      <g fill="none" stroke={C.ink} strokeWidth="2.5"><rect x="14" y="12" width="132" height="86" />
        <path d="M70 12v52M14 64h56" />{br >= 2 && <path d="M108 12v40h38" />}{br >= 3 && <path d="M108 52v46" />}</g>
      <path d="M70 40a14 14 0 0 1 14 14" fill="none" stroke={C.ink} strokeWidth="1.5" />
      <rect x="20" y="70" width="30" height="18" rx="3" fill="#fff" opacity=".8" /><rect x="80" y="74" width="20" height="14" rx="2" fill="#fff" opacity=".8" />
    </svg>
  );
}

export function NgoNangPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [q, setQ] = useState("Tất cả"); const [br, setBr] = useState(0); const [bud, setBud] = useState(0); const [hover, setHover] = useState<number | null>(null);
  const [price, setPrice] = useState(4.2); const [down, setDown] = useState(30); const [yrs, setYrs] = useState(20); const [rate, setRate] = useState(9.5);
  const [want, setWant] = useState<L | null>(null); const [sent, setSent] = useState(false);
  const shown = useMemo(() => listings.filter((l) => (q === "Tất cả" || l.q === q) && (!br || l.br === br) && l.p < budgets[bud][1]), [q, br, bud]);
  const loan = price * 1e9 * (1 - down / 100); const r = rate / 100 / 12; const n = yrs * 12;
  const monthly = loan * r / (1 - Math.pow(1 + r, -n));
  const chip = (on: boolean) => `min-h-11 rounded-full px-4 text-[14px] font-medium transition-colors ${on ? "text-[#1A1A1A]" : "hover:bg-black/5"}`;
  return (
    <div className="min-h-dvh [font-family:var(--f-nn-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/ngo-nang`} className="flex items-center gap-2 text-[20px] font-extrabold tracking-[-0.02em] [font-family:var(--f-nn-d)]"><span aria-hidden className="size-6 rounded-full" style={{ background: C.sun }} />Ngõ Nắng</a>
        <nav aria-label="Ngõ Nắng" className="hidden gap-7 text-[15px] md:flex"><a href="#can-ho" className="hover:underline">Căn hộ</a><a href="#vay" className="hover:underline">Tính khoản vay</a><a href="#xem-nha" className="hover:underline">Hẹn xem nhà</a></nav>
      </header>
      <main>
        <section className="mx-auto max-w-[1280px] px-5 pb-12 pt-10 md:px-8 md:pt-16">
          <h1 className="max-w-[14ch] text-[clamp(2.6rem,6.4vw,5.6rem)] font-extrabold leading-[.98] tracking-[-0.04em] [font-family:var(--f-nn-d)]">Căn hộ nhỏ, <span className="rounded-[.2em] px-[.12em]" style={{ background: C.sun }}>nhiều nắng</span>, giá rõ ràng.</h1>
          <p className="mt-6 max-w-[36rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Tám căn đang bán ở bốn quận. Mỗi căn có bản vẽ mặt bằng, tình trạng giấy tờ và giá đã thương lượng sẵn với chủ nhà.</p>
        </section>

        <section id="can-ho" className="mx-auto max-w-[1280px] px-5 pb-20 md:px-8">
          <h2 className="sr-only">Căn hộ đang bán</h2>
          <div className="sticky top-0 z-20 -mx-5 flex flex-wrap items-center gap-2 border-b px-5 py-3 backdrop-blur-md md:-mx-8 md:px-8" style={{ borderColor: C.line, background: "rgba(255,253,247,.92)" }}>
            <div role="group" aria-label="Quận" className="flex flex-wrap gap-1.5">{districts.map((d) => <button key={d} type="button" aria-pressed={q === d} onClick={() => setQ(d)} className={chip(q === d)} style={q === d ? { background: C.sun } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{d}</button>)}</div>
            <label className="ml-auto flex items-center gap-2 text-[14px]">Phòng ngủ<select value={br} onChange={(e) => setBr(+e.target.value)} className="min-h-11 rounded-full bg-white px-3 text-[14px]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}><option value={0}>Bất kỳ</option><option value={1}>1</option><option value={2}>2</option><option value={3}>3</option></select></label>
            <label className="flex items-center gap-2 text-[14px]">Ngân sách<select value={bud} onChange={(e) => setBud(+e.target.value)} className="min-h-11 rounded-full bg-white px-3 text-[14px]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>{budgets.map(([k], i) => <option key={k} value={i}>{k}</option>)}</select></label>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
            <div>
              <p className="text-[15px]" style={{ color: C.mute }} aria-live="polite">{shown.length} căn phù hợp</p>
              <ul className="mt-4 grid gap-5 sm:grid-cols-2">
                <AnimatePresence initial={false}>{shown.map((l) => (
                  <motion.li key={l.id} layout={!reduce} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                    onMouseEnter={() => setHover(l.id)} onMouseLeave={() => setHover(null)} className="overflow-hidden rounded-[16px] bg-white" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                    <div className="aspect-[16/11]"><Plan br={l.br} tone={l.tone} /></div>
                    <div className="p-5">
                      <p className="text-[13px] font-medium uppercase tracking-[.08em]" style={{ color: C.deep }}>{l.q} · {l.tag}</p>
                      <h3 className="mt-1 text-[19px] font-semibold">{l.n}</h3>
                      <p className="tnum mt-1 text-[15px]" style={{ color: C.mute }}>{l.br} phòng ngủ · {l.m2} m² · {Math.round(l.p * 1000 / l.m2)} triệu/m²</p>
                      <div className="mt-4 flex items-center justify-between gap-3"><span className="tnum text-[24px] font-extrabold [font-family:var(--f-nn-d)]">{ty(l.p)}</span>
                        <span className="flex gap-2"><button type="button" onClick={() => { setPrice(l.p); document.getElementById("vay")?.scrollIntoView({ behavior: "smooth" }); }} className="min-h-10 rounded-full px-3 text-[13px] font-medium" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>Tính vay</button>
                          <button type="button" onClick={() => { setWant(l); setSent(false); document.getElementById("xem-nha")?.scrollIntoView({ behavior: "smooth" }); }} className="min-h-10 rounded-full px-3 text-[13px] font-semibold text-white" style={{ background: C.ink }}>Hẹn xem</button></span></div>
                    </div>
                  </motion.li>))}</AnimatePresence>
                {!shown.length && <li className="rounded-[16px] p-8 text-[16px]" style={{ background: C.map }}>Chưa có căn khớp bộ lọc. Để lại số, Ngõ Nắng báo khi có căn mới.</li>}
              </ul>
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative aspect-square overflow-hidden rounded-[16px]" style={{ background: C.map }} role="img" aria-label={`Bản đồ minh hoạ, ${shown.length} căn đang hiển thị`}>
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
                  <path d="M62 0c-4 18 10 26 4 40s-18 16-12 30 18 14 14 30" fill="none" stroke="#B9D4DE" strokeWidth="6" strokeLinecap="round" />
                  <g stroke="#fff" strokeWidth="1.6" fill="none"><path d="M0 34h100M0 60h100M22 0v100M44 0l10 100M80 0v100" /><path d="M0 10l100 30" /></g>
                  <rect x="40" y="62" width="12" height="9" rx="2" fill="#CFE0C4" />
                </svg>
                {listings.map((l) => { const on = shown.includes(l); const hi = hover === l.id; return (
                  <span key={l.id} className="absolute -translate-x-1/2 -translate-y-full transition-all duration-300" style={{ left: `${l.x}%`, top: `${l.y}%`, opacity: on ? 1 : 0.2, transform: `translate(-50%,-100%) scale(${hi ? 1.2 : 1})`, zIndex: hi ? 2 : 1 }}>
                    <span className="tnum block whitespace-nowrap rounded-full px-2 py-1 text-[12px] font-semibold" style={{ background: hi ? C.ink : on ? C.sun : "#fff", color: hi ? "#fff" : C.ink, boxShadow: "0 2px 6px rgba(0,0,0,.12)" }}>{ty(l.p)}</span>
                  </span>); })}
                {["Phú Nhuận", "Bình Thạnh", "Quận 3", "Quận 7"].map((d, i) => <span key={d} className="absolute text-[11px] font-semibold uppercase tracking-[.1em]" style={{ left: ["4%", "74%", "26%", "60%"][i], top: ["30%", "44%", "64%", "93%"][i], color: C.mute }}>{d}</span>)}
              </div>
              <p className="mt-2 text-[13px]" style={{ color: C.mute }}>Bản đồ vẽ minh hoạ, vị trí tương đối.</p>
            </div>
          </div>
        </section>

        <section id="vay" className="px-5 py-20 md:px-8" style={{ background: C.ink, color: "#fff" }}>
          <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1] tracking-[-0.03em] [font-family:var(--f-nn-d)]">Mỗi tháng trả bao nhiêu?</h2>
              <p className="mt-4 max-w-[28rem] text-[17px] leading-relaxed text-white/70">Ước tính theo dư nợ giảm dần, lãi suất cố định. Lãi suất thật tuỳ ngân hàng và hồ sơ của bạn.</p>
              <p className="mt-10 text-[14px] text-white/60">Trả hàng tháng (ước tính)</p>
              <p className="tnum mt-1 text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold [font-family:var(--f-nn-d)]" style={{ color: C.sun }} aria-live="polite">{vnd(monthly)}</p>
              <p className="tnum text-[15px] text-white/70">Vay {ty(loan / 1e9)} · trả trước {ty(price * down / 100)}</p>
            </div>
            <div className="space-y-7 self-center">
              {([["Giá căn hộ", price, setPrice, 1, 10, 0.1, ty(price)], ["Trả trước", down, setDown, 20, 70, 5, `${down}%`], ["Thời hạn vay", yrs, setYrs, 5, 30, 1, `${yrs} năm`], ["Lãi suất năm", rate, setRate, 6, 14, 0.1, `${rate.toFixed(1)}%`]] as [string, number, (v: number) => void, number, number, number, string][]).map(([k, v, set, mn, mx, st, out]) => (
                <label key={k} className="block text-[15px]"><span className="flex justify-between"><span className="text-white/80">{k}</span><output className="tnum font-semibold">{out}</output></span>
                  <input type="range" min={mn} max={mx} step={st} value={v} onChange={(e) => set(+e.target.value)} className="mt-3 block w-full accent-[#FFC83D]" /></label>))}
            </div>
          </div>
        </section>

        <section id="xem-nha" className="mx-auto max-w-[1280px] px-5 py-20 md:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            <div><h2 className="text-[clamp(2rem,4.4vw,3.6rem)] font-extrabold leading-[1] tracking-[-0.03em] [font-family:var(--f-nn-d)]">Hẹn xem nhà</h2><p className="mt-4 max-w-[28rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Một người của Ngõ Nắng đi cùng bạn, mang theo bản sao giấy tờ để bạn đọc trước.</p></div>
            {sent ? <p role="status" className="self-start rounded-[16px] p-6 text-[17px]" style={{ background: C.map }}>Đã ghi nhận{want ? `: ${want.n}, ${want.q}` : ""}. (Bản mẫu: chưa gửi đi đâu.)</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                <p className="rounded-[12px] p-4 text-[15px]" style={{ background: C.map }}>{want ? <>Căn: <b>{want.n}</b> · {want.q} · {ty(want.p)}</> : "Chọn “Hẹn xem” ở một căn bên trên, hoặc để trống để được gợi ý."}</p>
                <label className="block text-[15px] font-medium">Họ tên<input required autoComplete="name" className="mt-2 block h-12 w-full rounded-[12px] bg-white px-4 text-[16px] font-normal focus:outline-none focus:ring-2 focus:ring-[#7A4F00]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                <label className="block text-[15px] font-medium">Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-2 block h-12 w-full rounded-[12px] bg-white px-4 text-[16px] font-normal focus:outline-none focus:ring-2 focus:ring-[#7A4F00]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                <button className="min-h-12 rounded-full px-7 text-[16px] font-semibold" style={{ background: C.sun }}>Gửi yêu cầu</button>
              </form>)}
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Ngõ Nắng là sàn giả định trong bản mẫu của BizForge. Mọi căn hộ, giá và bản đồ đều hư cấu.</footer>
    </div>
  );
}
