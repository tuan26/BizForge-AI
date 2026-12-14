"use client";
import { useState } from "react";
import { useDays } from "../useDays";
import { AnimatePresence, motion } from "motion/react";

const PRICE = 1650000;
const DOW = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const label = "text-[11px] font-medium uppercase tracking-[0.18em] [font-stretch:85%]";
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";

export function Reservation() {
  const [guests, setGuests] = useState(2);
  const days = useDays(8, 1);
  const [day, setDay] = useState(0);
  const [seat, setSeat] = useState<"Quầy bếp" | "Bàn riêng">("Quầy bếp");
  const [time, setTime] = useState<"18:00" | "20:30">("18:00");
  const [done, setDone] = useState(false);

  const left = (day * 3 + (time === "18:00" ? 5 : 2) + (seat === "Quầy bếp" ? 0 : 3)) % 7; // illustrative availability
  const soldOut = left === 0 || guests > left + 2;

  return (
    <section id="dat-ban" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="min-w-0 md:col-span-7">
          <p className={`${label} text-[var(--cx-muted)]`}>Đặt bàn</p>
          <h2 className="serif mt-4 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]">Giữ chỗ cho tối nay, hoặc tuần sau.</h2>

          <div className="mt-10 grid gap-8">
            <fieldset className="min-w-0">
              <legend className={`${label} text-[var(--cx-muted)]`}>Số khách</legend>
              <div className="mt-3 inline-flex items-center border border-[var(--cx-line)]">
                <button type="button" aria-label="Bớt một khách" onClick={() => setGuests((g) => Math.max(1, g - 1))} className="size-12 text-[20px] hover:bg-black/5">−</button>
                <output className="serif tnum w-14 text-center text-[24px]" aria-live="polite">{guests}</output>
                <button type="button" aria-label="Thêm một khách" onClick={() => setGuests((g) => Math.min(8, g + 1))} className="size-12 text-[20px] hover:bg-black/5">+</button>
              </div>
            </fieldset>
            <fieldset className="min-w-0">
              <legend className={`${label} text-[var(--cx-muted)]`}>Ngày</legend>
              <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none]">
                {days.map((d, i) => (
                  <button key={i} type="button" aria-pressed={i === day} onClick={() => setDay(i)}
                    className={`flex min-w-14 shrink-0 flex-col items-center border px-2 py-2.5 ${i === day ? "border-[var(--cx-ink)] bg-[var(--cx-ink)] text-[var(--cx-bg)]" : "border-[var(--cx-line)] hover:border-[var(--cx-ink)]"}`}>
                    <span className={label}>{DOW[d.getDay()]}</span><span className="serif tnum mt-1 text-[20px]">{d.getDate()}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-8 sm:grid-cols-2">
              {([["Chỗ ngồi", ["Quầy bếp", "Bàn riêng"], seat, setSeat], ["Lượt", ["18:00", "20:30"], time, setTime]] as const).map(([lg, opts, val, set]) => (
                <fieldset key={lg} className="min-w-0">
                  <legend className={`${label} text-[var(--cx-muted)]`}>{lg}</legend>
                  <div className="mt-3 grid grid-cols-2 border border-[var(--cx-line)]">
                    {opts.map((o) => (
                      <button key={o} type="button" aria-pressed={val === o} onClick={() => (set as (v: string) => void)(o)}
                        className={`tnum py-3 text-[14px] ${val === o ? "bg-[var(--cx-accent)] text-white" : "hover:bg-black/5"}`}>{o}</button>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
          </div>
        </div>

        <aside className="md:col-span-4 md:col-start-9">
          <div className="sticky top-6 border border-[var(--cx-ink)] p-6 md:p-8" aria-live="polite">
            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className="serif text-[28px] italic">Đã giữ chỗ.</p>
                  <p className="mt-4 text-[14px] text-[var(--cx-muted)]">Bản demo concept: không có đặt bàn hay dữ liệu nào được gửi đi.</p>
                  <button type="button" onClick={() => setDone(false)} className="mt-6 text-[14px] underline underline-offset-4">Chỉnh lại</button>
                </motion.div>
              ) : (
                <motion.div key="sum" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className={`${label} text-[var(--cx-muted)]`}>Tóm tắt</p>
                  <dl className="mt-5 space-y-3 text-[15px]">
                    {[["Khách", `${guests} người`], ["Ngày", days[day] ? `${DOW[days[day].getDay()]}, ${days[day].getDate()}/${days[day].getMonth() + 1}` : "…"], ["Chỗ ngồi", seat], ["Lượt", time]].map(([k, v]) => (
                      <div key={k} className="flex justify-between border-b border-[var(--cx-line)] pb-3"><dt className="text-[var(--cx-muted)]">{k}</dt><dd className="tnum">{v}</dd></div>
                    ))}
                  </dl>
                  <p className="mt-5 flex items-baseline justify-between"><span className="text-[14px] text-[var(--cx-muted)]">Tạm tính</span><span className="serif tnum text-[26px]">{vnd(guests * PRICE)}</span></p>
                  <p className={`mt-4 text-[13px] ${soldOut ? "text-[var(--cx-accent)]" : "text-[var(--cx-celadon)]"}`}>{soldOut ? "Lượt này đã kín. Thử lượt hoặc ngày khác." : `Còn ${left} chỗ cho lượt này.`}</p>
                  <button type="button" disabled={soldOut} onClick={() => setDone(true)}
                    className={`mt-6 w-full bg-[var(--cx-accent)] py-4 text-white transition-opacity disabled:opacity-30 ${label}`}>Giữ chỗ</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </section>
  );
}
