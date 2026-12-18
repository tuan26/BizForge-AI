"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-PET-001 Lông Mượt: a pet grooming spa. Choose dog or cat and weight; the pet drawn in code grows with the weight,
// the size band and price follow, add-ons stack up, then book with pick-up. Prices are invented.
const C = { bg: "#FFF8EF", ink: "#2B2118", o: "#C4502A", sun: "#F7C873", mint: "#CFE8DC", mute: "#6B5A4A", line: "rgba(43,33,24,.14)" };
const bands = [{ k: "S", max: 5, base: 250 }, { k: "M", max: 12, base: 350 }, { k: "L", max: 25, base: 480 }, { k: "XL", max: 45, base: 650 }];
const extras = [{ id: "nail", k: "Cắt móng, mài móng", p: 60 }, { id: "ear", k: "Vệ sinh tai", p: 50 }, { id: "teeth", k: "Chải răng", p: 70 }, { id: "spa", k: "Tắm bùn khoáng, dưỡng lông", p: 150 }, { id: "cut", k: "Cắt tỉa tạo kiểu", p: 200 }];
const vnd = (n: number) => `${(n * 1000).toLocaleString("vi-VN")} đ`;

function Pet({ kind, w }: { kind: "cho" | "meo"; w: number }) {
  const reduce = useReducedMotion();
  const s = 0.55 + Math.min(w, 45) / 45 * 0.6;
  return (
    <svg viewBox="0 0 240 200" className="w-full max-w-[340px]" role="img" aria-label={`Hình ${kind === "cho" ? "chó" : "mèo"} minh hoạ, ${w} kg`}>
      <ellipse cx="120" cy="186" rx={70 * s} ry="8" fill={C.line} />
      <motion.g animate={{ scale: s }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 14 }} style={{ originX: "120px", originY: "186px" }}>
        <ellipse cx="120" cy="140" rx="62" ry="44" fill={kind === "cho" ? C.sun : "#E8D5C0"} />
        <circle cx="120" cy="86" r="42" fill={kind === "cho" ? C.sun : "#E8D5C0"} />
        {kind === "cho"
          ? <><ellipse cx="84" cy="82" rx="14" ry="28" fill={C.o} transform="rotate(18 84 82)" /><ellipse cx="156" cy="82" rx="14" ry="28" fill={C.o} transform="rotate(-18 156 82)" /></>
          : <><path d="M86 62 L92 30 L112 52 Z" fill="#D7BFA6" /><path d="M154 62 L148 30 L128 52 Z" fill="#D7BFA6" /></>}
        <circle cx="106" cy="84" r="5" fill={C.ink} /><circle cx="134" cy="84" r="5" fill={C.ink} />
        <ellipse cx="120" cy="100" rx="8" ry="6" fill={C.ink} />
        <path d="M110 110 Q120 118 130 110" stroke={C.ink} strokeWidth="3" fill="none" strokeLinecap="round" />
        {[0, 1, 2].map((i) => <motion.circle key={i} cx={70 + i * 50} cy={50 - i * 8} r="9" fill="#fff" stroke={C.mint} strokeWidth="3" animate={reduce ? undefined : { y: [-4, 4, -4] }} transition={{ duration: 2.4, delay: i * 0.4, repeat: Infinity }} />)}
      </motion.g>
    </svg>
  );
}

export function LongMuotPage({ lang }: { lang: string }) {
  const [kind, setKind] = useState<"cho" | "meo">("cho");
  const [w, setW] = useState(8);
  const [add, setAdd] = useState<string[]>(["nail"]);
  const [pick, setPick] = useState(false);
  const [sent, setSent] = useState(false);
  const band = bands.find((b) => w <= b.max) ?? bands[3];
  const base = kind === "meo" ? band.base + 80 : band.base;
  const total = base + extras.filter((e) => add.includes(e.id)).reduce((a, e) => a + e.p, 0) + (pick ? 80 : 0);
  return (
    <div className="min-h-dvh [font-family:var(--f-lmt-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/long-muot`} className="text-[28px] font-extrabold [font-family:var(--f-lmt-d)]" style={{ color: C.o }}>lông mượt</a>
        <nav aria-label="Lông Mượt" className="flex gap-6 text-[15px] font-semibold"><a href="#gia" className="hover:underline">Bảng giá</a><a href="#hen" className="hover:underline">Đặt hẹn</a></nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 pb-12 pt-6 md:grid-cols-[1.1fr_.9fr] md:px-8 md:pt-12">
          <div>
            <h1 className="text-[clamp(2.6rem,6.5vw,5.2rem)] font-extrabold leading-[1.02] [font-family:var(--f-lmt-d)]">Tắm thơm, móng gọn,<br /><span style={{ color: C.o }}>về nhà vẫn vui.</span></h1>
            <p className="mt-5 max-w-[44ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Mỗi bé một khung giờ riêng, không nhốt chung lồng. Chủ được xem ảnh trong lúc tắm và nhận lại bé đúng giờ hẹn.</p>
            <a href="#gia" className="mt-7 inline-flex min-h-12 items-center rounded-full px-7 text-[17px] font-semibold text-white" style={{ background: C.o }}>Tính giá cho bé nhà bạn</a>
          </div>
          <div className="grid place-items-center rounded-[40px] p-6" style={{ background: C.mint }}><Pet kind={kind} w={w} /></div>
        </section>

        <section id="gia" className="px-5 py-16 md:px-8" style={{ background: "#fff" }}>
          <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div className="min-w-0">
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold [font-family:var(--f-lmt-d)]">Bé nhà bạn</h2>
              <div role="group" aria-label="Loài" className="mt-6 inline-flex rounded-full p-1" style={{ background: C.bg }}>
                {(["cho", "meo"] as const).map((x) => <button key={x} type="button" aria-pressed={kind === x} onClick={() => setKind(x)} className="min-h-11 rounded-full px-6 text-[16px] font-semibold" style={kind === x ? { background: C.ink, color: "#fff" } : undefined}>{x === "cho" ? "Chó" : "Mèo"}</button>)}
              </div>
              <label className="mt-8 block text-[16px] font-semibold">Cân nặng: <span className="tnum">{w} kg</span> · size {band.k}
                <input type="range" min={1} max={45} value={w} onChange={(e) => setW(+e.target.value)} className="mt-3 block w-full accent-[#C4502A]" />
              </label>
              <div className="mt-2 flex justify-between text-[13px]" style={{ color: C.mute }}>{bands.map((b) => <span key={b.k}>{b.k} ≤ {b.max} kg</span>)}</div>
              <fieldset className="mt-8 min-w-0">
                <legend className="text-[16px] font-semibold">Thêm dịch vụ</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {extras.map((e) => { const on = add.includes(e.id); return (
                    <button key={e.id} type="button" aria-pressed={on} onClick={() => setAdd(on ? add.filter((x) => x !== e.id) : [...add, e.id])} className="min-h-11 rounded-full px-4 text-[15px] transition-colors" style={on ? { background: C.sun, boxShadow: `inset 0 0 0 2px ${C.ink}` } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                      {on ? "✓ " : "+ "}{e.k} · <span className="tnum">{vnd(e.p)}</span>
                    </button>); })}
                </div>
              </fieldset>
              <label className="mt-6 flex min-h-11 items-center gap-3 text-[16px]"><input type="checkbox" checked={pick} onChange={(e) => setPick(e.target.checked)} className="size-5 accent-[#C4502A]" />Đưa đón tận nhà trong 5 km (+{vnd(80)})</label>
            </div>
            <div id="hen" className="self-start rounded-[28px] p-6 md:p-8" style={{ background: C.bg, boxShadow: `inset 0 0 0 1px ${C.line}` }}>
              <p className="text-[15px] font-semibold" style={{ color: C.mute }}>Tắm sấy cơ bản {kind === "cho" ? "chó" : "mèo"} size {band.k}: <span className="tnum">{vnd(base)}</span></p>
              <p className="tnum mt-2 text-[clamp(2.2rem,4vw,3rem)] font-extrabold [font-family:var(--f-lmt-d)]" aria-live="polite">{vnd(total)}</p>
              {sent ? <p role="status" className="mt-5 rounded-[16px] p-4 text-[16px]" style={{ background: C.mint }}>Đã nhận lịch hẹn. (Bản mẫu: chưa gửi đi đâu.) Tiệm sẽ nhắn lại để chốt giờ.</p> : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-5 space-y-3">
                  <label className="block text-[15px] font-semibold">Tên bé<input required className="mt-1.5 block h-12 w-full rounded-[14px] border border-black/20 bg-white px-4 text-[16px]" /></label>
                  <label className="block text-[15px] font-semibold">Số điện thoại chủ<input required inputMode="tel" autoComplete="tel" className="mt-1.5 block h-12 w-full rounded-[14px] border border-black/20 bg-white px-4 text-[16px]" /></label>
                  <label className="block text-[15px] font-semibold">Ngày muốn đến<input required type="date" className="mt-1.5 block h-12 w-full rounded-[14px] border border-black/20 bg-white px-4 text-[16px]" /></label>
                  <button className="min-h-12 w-full rounded-full text-[17px] font-semibold text-white" style={{ background: C.o }}>Đặt hẹn</button>
                </form>)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold [font-family:var(--f-lmt-d)]">Một buổi ở tiệm</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {[["Khám lông và da", "Phát hiện ve, nấm, rối lông trước khi tắm."], ["Tắm hai lần", "Sữa tắm theo loại lông, nước ấm vừa tay."], ["Sấy và chải", "Máy sấy êm, bé nhát thì sấy tay."], ["Gửi ảnh cho chủ", "Ảnh trước và sau, kèm ghi chú nếu thấy lạ."]].map(([t, d], i) => (
              <li key={t} className="rounded-[24px] p-5" style={{ background: i % 2 ? C.mint : "#FCE9CF" }}><span className="text-[34px] font-extrabold [font-family:var(--f-lmt-d)]" style={{ color: C.o }}>{i + 1}</span><b className="mt-1 block text-[18px]">{t}</b><p className="mt-1 text-[15px]" style={{ color: C.mute }}>{d}</p></li>))}
          </ol>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Lông Mượt là tiệm giả định trong bản mẫu của BizForge. Giá và dịch vụ đều hư cấu.</footer>
    </div>
  );
}
