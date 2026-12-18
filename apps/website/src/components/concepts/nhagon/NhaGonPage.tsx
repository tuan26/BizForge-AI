"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-CLEAN-001 Nhà Gọn: hourly home cleaning. Set the home size, rooms and extras; the floor plan drawn in code shows each
// room being cleaned, hours and staff are estimated, and a weekly plan is cheaper than one visit. Prices are invented.
const C = { bg: "#F1F7F6", ink: "#13302D", t: "#0F7C6E", sun: "#FFD166", mute: "#4F6663", line: "rgba(19,48,45,.14)" };
const extras = [{ id: "fridge", k: "Lau tủ lạnh", h: 0.5 }, { id: "win", k: "Lau kính, cửa sổ", h: 1 }, { id: "iron", k: "Ủi quần áo", h: 1 }, { id: "sofa", k: "Hút bụi sofa, nệm", h: 1 }];
const plans = [{ k: "Một lần", off: 0 }, { k: "Hằng tuần", off: 0.15 }, { k: "Hai lần mỗi tuần", off: 0.2 }];
const RATE = 95;
const vnd = (n: number) => `${Math.round(n * 1000).toLocaleString("vi-VN")} đ`;

export function NhaGonPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [area, setArea] = useState(70); const [bed, setBed] = useState(2); const [bath, setBath] = useState(2);
  const [ex, setEx] = useState<string[]>([]); const [pl, setPl] = useState(1); const [sent, setSent] = useState(false);
  const hours = Math.max(2, Math.ceil((area / 30 + bed * 0.3 + bath * 0.5 + extras.filter((e) => ex.includes(e.id)).reduce((a, e) => a + e.h, 0)) * 2) / 2);
  const staff = hours > 4 ? 2 : 1; const span = hours / staff;
  const price = hours * RATE * (1 - plans[pl].off);
  const rooms = [{ k: "Phòng khách", x: 10, y: 10, w: 170, h: 110 }, { k: "Bếp", x: 190, y: 10, w: 100, h: 110 },
    ...Array.from({ length: bed }, (_, i) => ({ k: `Ngủ ${i + 1}`, x: 10 + i * (280 / bed), y: 130, w: 280 / bed - 10, h: 90 })),
    ...Array.from({ length: bath }, (_, i) => ({ k: `WC ${i + 1}`, x: 300, y: 10 + i * (210 / bath), w: 80, h: 210 / bath - 10 }))];
  const step = (v: number, set: (n: number) => void, min: number, max: number, label: string) => (
    <div className="flex items-center justify-between gap-3 rounded-[16px] bg-white px-4 py-2">
      <span className="text-[16px] font-medium">{label}</span>
      <span className="flex items-center gap-1">
        <button type="button" aria-label={`Bớt ${label.toLowerCase()}`} disabled={v <= min} onClick={() => set(v - 1)} className="grid size-11 place-items-center rounded-full text-[22px] disabled:opacity-30" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>−</button>
        <output className="tnum w-8 text-center text-[18px] font-semibold" aria-live="polite">{v}</output>
        <button type="button" aria-label={`Thêm ${label.toLowerCase()}`} disabled={v >= max} onClick={() => set(v + 1)} className="grid size-11 place-items-center rounded-full text-[22px] disabled:opacity-30" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }}>+</button>
      </span>
    </div>);
  return (
    <div className="min-h-dvh [font-family:var(--f-ng-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/nha-gon`} className="text-[26px] font-bold [font-family:var(--f-ng-d)]">nhà gọn<span style={{ color: C.t }}>.</span></a>
        <nav aria-label="Nhà Gọn" className="flex gap-6 text-[15px] font-medium"><a href="#tinh-gio" className="hover:underline">Tính giờ</a><a href="#cam-ket" className="hover:underline">Cách làm</a></nav>
      </header>
      <main>
        <section className="mx-auto max-w-[1200px] px-5 pb-14 pt-8 md:px-8 md:pt-16">
          <h1 className="max-w-[16ch] text-[clamp(2.6rem,6.6vw,5.4rem)] font-bold leading-[1.08] [font-family:var(--f-ng-d)]">Về nhà là <span className="rounded-[18px] px-3" style={{ background: C.sun }}>gọn</span>, không phải dọn.</h1>
          <p className="mt-6 max-w-[50ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Nhân viên có hợp đồng, mang theo dụng cụ, làm theo danh sách việc bạn chọn. Không hài lòng phần nào, quay lại làm lại phần đó.</p>
        </section>

        <section id="tinh-gio" className="px-5 pb-16 md:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[.9fr_1.1fr]">
            <div className="min-w-0 space-y-3">
              <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)] font-bold [font-family:var(--f-ng-d)]">Nhà bạn thế nào?</h2>
              <label className="block rounded-[16px] bg-white px-4 py-3 text-[16px] font-medium">Diện tích: <span className="tnum">{area} m²</span>
                <input type="range" min={30} max={200} step={5} value={area} onChange={(e) => setArea(+e.target.value)} className="mt-2 block w-full accent-[#0F7C6E]" /></label>
              {step(bed, setBed, 1, 4, "Phòng ngủ")}
              {step(bath, setBath, 1, 3, "Phòng tắm")}
              <fieldset className="min-w-0 rounded-[16px] bg-white px-4 py-3"><legend className="sr-only">Việc thêm</legend>
                <p className="text-[16px] font-medium" aria-hidden>Việc thêm</p>
                <div className="mt-2 flex flex-wrap gap-2">{extras.map((e) => { const on = ex.includes(e.id); return <button key={e.id} type="button" aria-pressed={on} onClick={() => setEx(on ? ex.filter((x) => x !== e.id) : [...ex, e.id])} className="min-h-11 rounded-full px-4 text-[15px]" style={on ? { background: C.t, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{e.k} <span className="opacity-75">+{e.h.toString().replace(".", ",")}h</span></button>; })}</div>
              </fieldset>
            </div>
            <div className="min-w-0 rounded-[24px] bg-white p-5 md:p-8">
              <svg viewBox="0 0 390 230" className="w-full" role="img" aria-label={`Sơ đồ nhà minh hoạ: ${rooms.map((r) => r.k).join(", ")}`}>
                {rooms.map((r, i) => (
                  <g key={r.k}>
                    <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="8" fill={C.bg} stroke={C.line} strokeWidth="2" />
                    <motion.rect x={r.x} y={r.y} height={r.h} rx="8" fill={C.t} opacity=".18" initial={{ width: 0 }} animate={{ width: reduce ? r.w : [0, r.w] }} transition={{ duration: 1.2, delay: reduce ? 0 : i * 0.35, repeat: reduce ? 0 : Infinity, repeatDelay: rooms.length * 0.35 }} />
                    <text x={r.x + 10} y={r.y + 22} fontSize="13" fill={C.ink} fontFamily="var(--f-ng-s)">{r.k}</text>
                  </g>))}
              </svg>
              <div role="group" aria-label="Lịch dọn" className="mt-6 grid grid-cols-3 gap-2">{plans.map((x, i) => <button key={x.k} type="button" aria-pressed={pl === i} onClick={() => setPl(i)} className="min-h-14 rounded-[14px] px-2 text-[14px]" style={pl === i ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}><b className="block text-[15px]">{x.k}</b>{x.off ? `giảm ${x.off * 100}%` : "giá gốc"}</button>)}</div>
              <div className="mt-6 grid gap-2 sm:grid-cols-3" aria-live="polite">
                <p className="rounded-[14px] p-4" style={{ background: C.bg }}><span className="block text-[14px]" style={{ color: C.mute }}>Tổng công</span><b className="tnum text-[24px] [font-family:var(--f-ng-d)]">{hours.toString().replace(".", ",")} giờ</b></p>
                <p className="rounded-[14px] p-4" style={{ background: C.bg }}><span className="block text-[14px]" style={{ color: C.mute }}>Nhân viên</span><b className="tnum text-[24px] [font-family:var(--f-ng-d)]">{staff} người · {span.toString().replace(".", ",")}h</b></p>
                <p className="rounded-[14px] p-4" style={{ background: C.sun }}><span className="block text-[14px]">Mỗi lần</span><b className="tnum text-[24px] [font-family:var(--f-ng-d)]">{vnd(price)}</b></p>
              </div>
              {sent ? <p role="status" className="mt-5 rounded-[14px] p-4 text-[16px]" style={{ background: C.bg }}>Đã nhận lịch. (Bản mẫu: chưa gửi đi đâu.) Nhà Gọn sẽ gọi xác nhận giờ đến.</p> : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                  <label className="text-[14px] font-medium">Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-1.5 block h-12 w-full rounded-[12px] border border-black/20 px-3 text-[16px]" /></label>
                  <label className="text-[14px] font-medium">Ngày bắt đầu<input required type="date" className="mt-1.5 block h-12 w-full rounded-[12px] border border-black/20 px-3 text-[16px]" /></label>
                  <button className="min-h-12 self-end rounded-full px-6 text-[16px] font-semibold text-white" style={{ background: C.t }}>Đặt lịch</button>
                </form>)}
            </div>
          </div>
        </section>

        <section id="cam-ket" className="px-5 pb-24 md:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-4 md:grid-cols-3">
            {[["Cùng một người", "Lịch hằng tuần giữ nguyên nhân viên, trừ khi bạn muốn đổi."], ["Danh sách rõ ràng", "Làm xong, nhân viên đánh dấu từng việc và chụp ảnh gửi bạn."], ["Làm lại miễn phí", "Phần nào chưa sạch, báo trong 24 giờ, quay lại làm lại."]].map(([t, d]) => (
              <div key={t} className="rounded-[20px] bg-white p-6"><b className="text-[20px] [font-family:var(--f-ng-d)]">{t}</b><p className="mt-2 text-[16px]" style={{ color: C.mute }}>{d}</p></div>))}
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Nhà Gọn là dịch vụ giả định trong bản mẫu của BizForge. Giá, giờ và cam kết đều hư cấu.</footer>
    </div>
  );
}
