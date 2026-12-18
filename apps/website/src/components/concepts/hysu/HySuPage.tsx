"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-EVENT-001 Hỷ Sự: a wedding planner. A budget planner splits the couple's budget by guest count and style into
// venue, food, decor, photo and attire; a countdown checklist shows what to do by month. All figures are invented examples.
const C = { bg: "#F7F2EA", ink: "#2A1E1A", red: "#9E2B25", gold: "#B8862F", mute: "#6A5A52", line: "rgba(42,30,26,.14)" };
const styles = [
  { k: "Ấm cúng tại nhà", per: 0.38, split: [0.1, 0.5, 0.15, 0.13, 0.12] },
  { k: "Nhà hàng tiệc cưới", per: 0.55, split: [0.08, 0.58, 0.14, 0.11, 0.09] },
  { k: "Ngoài trời, sân vườn", per: 0.7, split: [0.2, 0.42, 0.2, 0.1, 0.08] },
];
const parts = ["Địa điểm", "Tiệc & đồ uống", "Trang trí & hoa", "Ảnh & quay phim", "Trang phục & trang điểm"];
const tones = ["#9E2B25", "#C8553D", "#B8862F", "#6E7F5B", "#4B5B73"];
const plan = [
  { m: 9, t: "Chốt ngày, ngân sách, danh sách khách sơ bộ" },
  { m: 6, t: "Đặt địa điểm, ê-kíp ảnh, thử váy áo" },
  { m: 3, t: "In thiệp, chốt thực đơn, tập dượt nghi lễ" },
  { m: 1, t: "Gửi thiệp, xếp chỗ ngồi, chốt số khách" },
  { m: 0, t: "Ngày cưới: Hỷ Sự lo phần còn lại" },
];

export function HySuPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [guests, setGuests] = useState(200);
  const [st, setSt] = useState(1);
  const [done, setDone] = useState<number[]>([]);
  const [sent, setSent] = useState(false);
  const s = styles[st];
  const total = Math.round(guests * s.per * 10) / 10;
  const tr = (n: number) => `${n.toLocaleString("vi-VN", { maximumFractionDigits: 1 })} triệu`;
  return (
    <div className="min-h-dvh [font-family:var(--f-hs-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/hy-su`} className="text-[26px] [font-family:var(--f-hs-d)]"><span style={{ color: C.red }}>囍</span> Hỷ Sự</a>
        <nav aria-label="Hỷ Sự" className="flex gap-6 text-[15px] font-medium"><a href="#ngan-sach" className="hover:underline">Ngân sách</a><a href="#lo-trinh" className="hover:underline">Lộ trình</a></nav>
      </header>
      <main>
        <section className="relative mx-auto max-w-[1200px] overflow-hidden px-5 pb-16 pt-10 text-center md:px-8 md:pt-20">
          <svg aria-hidden viewBox="0 0 600 160" className="pointer-events-none absolute inset-x-0 top-4 mx-auto hidden w-full max-w-[720px] opacity-40 md:block">
            {Array.from({ length: 9 }, (_, i) => <motion.path key={i} d={`M${40 + i * 65} 20 q10 30 0 60 q-10 30 0 60`} stroke={i % 2 ? C.gold : C.red} strokeWidth="1.5" fill="none" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: i * 0.08 }} />)}
          </svg>
          <p className="relative text-[14px] font-semibold uppercase tracking-[.22em]" style={{ color: "#7F5A1C" }}>Lên kế hoạch cưới · trọn gói hoặc từng phần</p>
          <h1 className="relative mx-auto mt-5 max-w-[15ch] text-[clamp(2.6rem,6.8vw,5.6rem)] leading-[1.08] [font-family:var(--f-hs-d)]">Một ngày trọn vẹn, <span style={{ color: C.red }}>không ai phải chạy.</span></h1>
          <p className="relative mx-auto mt-6 max-w-[50ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Biết trước tiền đi đâu, việc nào làm tháng nào. Hai bạn lo phần quan trọng nhất: có mặt và vui.</p>
        </section>

        <section id="ngan-sach" className="px-5 py-16 md:px-8" style={{ background: "#fff" }}>
          <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div className="min-w-0">
              <h2 className="text-[clamp(2rem,4vw,3rem)] [font-family:var(--f-hs-d)]">Ngân sách tham khảo</h2>
              <label className="mt-8 block text-[16px] font-medium">Số khách: <span className="tnum font-semibold">{guests}</span>
                <input type="range" min={50} max={600} step={10} value={guests} onChange={(e) => setGuests(+e.target.value)} className="mt-3 block w-full accent-[#9E2B25]" />
              </label>
              <fieldset className="mt-8 min-w-0"><legend className="text-[16px] font-medium">Kiểu tiệc</legend>
                <div className="mt-3 space-y-2">{styles.map((x, i) => (
                  <label key={x.k} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[12px] px-4" style={{ boxShadow: `inset 0 0 0 ${st === i ? 2 : 1}px ${st === i ? C.red : C.line}` }}>
                    <input type="radio" name="hs-style" checked={st === i} onChange={() => setSt(i)} className="size-5 accent-[#9E2B25]" /><span className="flex-1 text-[16px]">{x.k}</span><span className="tnum text-[14px]" style={{ color: C.mute }}>~{tr(x.per)}/khách</span>
                  </label>))}</div>
              </fieldset>
            </div>
            <div className="min-w-0 rounded-[20px] p-6 md:p-8" style={{ background: C.bg }} aria-live="polite">
              <p className="text-[15px]" style={{ color: C.mute }}>Tổng ước tính cho {guests} khách</p>
              <p className="tnum mt-1 text-[clamp(2.4rem,5vw,3.6rem)] [font-family:var(--f-hs-d)]">{tr(total)}</p>
              <div className="mt-6 flex h-5 overflow-hidden rounded-full" aria-hidden>{s.split.map((p, i) => <motion.span key={i} layout={!reduce} style={{ width: `${p * 100}%`, background: tones[i] }} />)}</div>
              <ul className="mt-6 divide-y" style={{ borderColor: C.line }}>
                {parts.map((p, i) => <li key={p} className="flex items-center justify-between gap-3 py-3 text-[16px]" style={{ borderColor: C.line }}><span className="flex items-center gap-2.5"><span className="size-3 rounded-full" style={{ background: tones[i] }} aria-hidden />{p}</span><span className="tnum">{tr(Math.round(total * s.split[i] * 10) / 10)} <span className="text-[14px]" style={{ color: C.mute }}>· {Math.round(s.split[i] * 100)}%</span></span></li>)}
              </ul>
              <p className="mt-4 text-[14px] leading-relaxed" style={{ color: C.mute }}>Con số minh hoạ để hai bạn hình dung. Báo giá thật tuỳ địa điểm và thời điểm.</p>
            </div>
          </div>
        </section>

        <section id="lo-trinh" className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <h2 className="text-[clamp(2rem,4vw,3rem)] [font-family:var(--f-hs-d)]">Lộ trình chín tháng</h2>
          <p className="mt-2 text-[16px]" style={{ color: C.mute }} aria-live="polite">Đã xong {done.length}/{plan.length} mốc</p>
          <ol className="relative mt-8 space-y-3 border-l-2 pl-6" style={{ borderColor: C.gold }}>
            {plan.map((p, i) => { const on = done.includes(i); return (
              <li key={p.t} className="relative">
                <span className="absolute -left-[33px] top-4 size-4 rounded-full ring-4" style={{ background: on ? C.red : C.bg, boxShadow: `inset 0 0 0 2px ${C.red}`, ["--tw-ring-color" as string]: C.bg }} aria-hidden />
                <label className="flex min-h-14 cursor-pointer items-center gap-4 rounded-[12px] bg-white px-4 py-3">
                  <input type="checkbox" checked={on} onChange={() => setDone(on ? done.filter((x) => x !== i) : [...done, i])} className="size-5 accent-[#9E2B25]" />
                  <span className="tnum w-24 shrink-0 text-[15px] font-semibold" style={{ color: C.red }}>{p.m ? `Trước ${p.m} tháng` : "Ngày cưới"}</span>
                  <span className={`text-[16px] ${on ? "line-through opacity-60" : ""}`}>{p.t}</span>
                </label>
              </li>); })}
          </ol>
        </section>

        <section className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-[1200px] rounded-[20px] p-6 text-center md:p-12" style={{ background: C.red, color: "#fff" }}>
            <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] [font-family:var(--f-hs-d)]">Hẹn một buổi cà phê với Hỷ Sự</h2>
            {sent ? <p role="status" className="mx-auto mt-6 max-w-[40ch] rounded-[12px] bg-white p-4 text-[16px]" style={{ color: C.ink }}>Đã nhận. (Bản mẫu: chưa gửi đi đâu.) Hỷ Sự sẽ gọi để hẹn giờ.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mx-auto mt-6 grid max-w-[760px] gap-3 text-left md:grid-cols-[1fr_1fr_auto]">
                <label className="text-[14px] font-medium">Tên hai bạn<input required className="mt-1.5 block h-12 w-full rounded-[10px] bg-white px-3 text-[16px] text-[#2A1E1A]" /></label>
                <label className="text-[14px] font-medium">Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-1.5 block h-12 w-full rounded-[10px] bg-white px-3 text-[16px] text-[#2A1E1A]" /></label>
                <button className="min-h-12 self-end rounded-full bg-white px-6 text-[16px] font-semibold" style={{ color: C.red }}>Gửi kèm ngân sách</button>
              </form>)}
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Hỷ Sự là đơn vị giả định trong bản mẫu của BizForge. Ngân sách và lộ trình chỉ là ví dụ minh hoạ.</footer>
    </div>
  );
}
