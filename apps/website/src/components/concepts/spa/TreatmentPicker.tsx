"use client";
import { useMemo, useState } from "react";
import { useDays } from "../useDays";
import { AnimatePresence, motion } from "motion/react";

type T = { id: string; name: string; min: number; price: number; lead: string; incl: string[] };
const treatments: T[] = [
  { id: "da-nong", name: "Đá nóng bazan", min: 90, price: 1250000, lead: "Đá bazan làm ấm đến 52°C, đặt dọc sống lưng và lòng bàn tay, để nhiệt đi sâu vào những vùng cơ căng nhất.", incl: ["Trà gừng mật ong", "Ngâm chân muối khoáng", "Massage toàn thân với đá"] },
  { id: "thao-moc", name: "Thảo mộc cao nguyên", min: 75, price: 980000, lead: "Túi chườm sả, gừng, lá bưởi hấp nóng, kết hợp dầu trà xanh ép lạnh. Mùi hương nhẹ, ấm và rất ‘nhà’.", incl: ["Xông thảo mộc", "Chườm túi thảo dược", "Massage cổ vai gáy"] },
  { id: "tinh-tam", name: "Tĩnh tâm", min: 60, price: 750000, lead: "Dành cho người khó ngủ: 15 phút hướng dẫn hít thở, sau đó massage đầu, mặt và bàn tay trong ánh sáng rất thấp.", incl: ["Hít thở có hướng dẫn", "Massage đầu & mặt", "Trà hoa cúc"] },
  { id: "retreat", name: "Retreat nửa ngày", min: 240, price: 2900000, lead: "Bốn giờ trọn vẹn: tắm thảo mộc, đá nóng, bữa trưa chay nhẹ và một giờ nằm nghỉ trong phòng nhìn ra rừng thông.", incl: ["Tắm thảo mộc", "Liệu trình đá nóng", "Bữa trưa chay", "Phòng nghỉ riêng"] },
];
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
const dur = (m: number) => (m >= 120 ? `${m / 60} giờ` : `${m} phút`);
const SLOTS = ["9:00", "10:30", "13:00", "14:30", "16:00", "19:00"];
const DOW = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

export function TreatmentPicker() {
  const [sel, setSel] = useState(treatments[0]);
  const [step, setStep] = useState(1);
  const days = useDays(7);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);

  const full = useMemo(() => new Set(SLOTS.filter((_, i) => (i + day * 2) % 5 === 1)), [day]);

  const choose = (t: T) => { setSel(t); setDone(false); };
  const book = () => { setStep(2); document.getElementById("dat-lich")?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return (
    <>
      <section id="lieu-trinh" className="border-t border-[var(--cx-line)] bg-[#EFE7DC]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className="text-[12px] uppercase tracking-[0.24em] text-[var(--cx-muted)]">Bốn liệu trình</p>
            <h2 className="serif mt-4 text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-[1.08]">Chọn theo điều cơ thể đang cần.</h2>
            <ul className="mt-10 border-t border-[var(--cx-line)]" role="list">
              {treatments.map((t) => {
                const on = t.id === sel.id;
                return (
                  <li key={t.id} className="border-b border-[var(--cx-line)]">
                    <button type="button" aria-pressed={on} onClick={() => choose(t)}
                      className="group flex w-full items-baseline justify-between gap-4 py-5 text-left">
                      <span className={`serif text-[clamp(1.35rem,2vw,1.75rem)] transition-colors ${on ? "text-[var(--cx-ink)]" : "text-[var(--cx-muted)] group-hover:text-[var(--cx-ink)]"}`}>
                        {on && <motion.span layoutId="dot" className="mr-3 inline-block size-2 -translate-y-1 rounded-full bg-[var(--cx-accent)]" />}
                        {t.name}
                      </span>
                      <span className="tnum shrink-0 text-[14px] text-[var(--cx-muted)]">{dur(t.min)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <AnimatePresence mode="wait">
              <motion.article key={sel.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between gap-10 rounded-[2px] bg-[var(--cx-bg)] p-7 md:p-12">
                <div>
                  <div className="flex items-baseline justify-between">
                    <p className="serif tnum text-[clamp(3rem,6vw,5rem)] font-light leading-none">{sel.min >= 120 ? sel.min / 60 : sel.min}<span className="ml-2 text-[0.3em] text-[var(--cx-muted)]">{sel.min >= 120 ? "giờ" : "phút"}</span></p>
                    <p className="tnum text-[15px]">từ {vnd(sel.price)}</p>
                  </div>
                  <p className="mt-8 text-[17px] leading-relaxed">{sel.lead}</p>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {sel.incl.map((x) => <li key={x} className="rounded-full border border-[var(--cx-line)] px-3 py-1.5 text-[13px] text-[var(--cx-muted)]">{x}</li>)}
                  </ul>
                </div>
                <button type="button" onClick={book}
                  className="self-start rounded-full bg-[var(--cx-ink)] px-6 py-3.5 text-[14px] font-normal text-[var(--cx-bg)] transition-transform hover:-translate-y-0.5">
                  Đặt {sel.name.toLowerCase()} →
                </button>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section id="dat-lich" className="mx-auto max-w-[1440px] scroll-mt-6 px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-[12px] uppercase tracking-[0.24em] text-[var(--cx-muted)]">Đặt lịch</p>
            <h2 className="serif mt-4 text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-[1.08]">Ba bước, dưới một phút.</h2>
            <ol className="mt-10 space-y-3 text-[14px]">
              {["Liệu trình", "Ngày & giờ", "Thông tin"].map((s, i) => (
                <li key={s} className={`flex items-center gap-3 ${step === i + 1 && !done ? "text-[var(--cx-ink)]" : "text-[var(--cx-muted)]"}`}>
                  <span className={`grid size-7 place-items-center rounded-full border text-[12px] ${step > i + 1 || done ? "border-[var(--cx-accent)] bg-[var(--cx-accent)] text-white" : "border-[var(--cx-line)]"}`}>{step > i + 1 || done ? "✓" : i + 1}</span>{s}
                </li>
              ))}
            </ol>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="rounded-[2px] border border-[var(--cx-line)] bg-white/60 p-6 md:p-10" aria-live="polite">
              {done ? (
                <div>
                  <p className="serif text-[clamp(1.6rem,2.6vw,2.2rem)] font-light">Cảm ơn {name || "bạn"}. Hẹn gặp bạn.</p>
                  <p className="mt-4 text-[15px] text-[var(--cx-muted)]">{sel.name} · {days[day] && `${DOW[days[day].getDay()]} ${days[day].getDate()}/${days[day].getMonth() + 1}`} · {slot}</p>
                  <p className="mt-6 rounded-[2px] bg-[#EFE7DC] px-4 py-3 text-[13px]">Đây là bản demo concept: không có lịch hẹn hay dữ liệu nào được gửi đi.</p>
                  <button type="button" className="mt-8 text-[14px] underline underline-offset-4" onClick={() => { setDone(false); setStep(1); setSlot(null); }}>Đặt lại</button>
                </div>
              ) : step === 1 ? (
                <div>
                  <p className="text-[13px] text-[var(--cx-muted)]">Bạn đã chọn</p>
                  <p className="serif mt-2 text-[clamp(1.6rem,2.6vw,2.2rem)]">{sel.name}</p>
                  <p className="tnum mt-1 text-[15px] text-[var(--cx-muted)]">{dur(sel.min)} · từ {vnd(sel.price)}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {treatments.map((t) => (
                      <button key={t.id} type="button" aria-pressed={t.id === sel.id} onClick={() => choose(t)}
                        className={`rounded-full border px-3.5 py-2 text-[13px] ${t.id === sel.id ? "border-[var(--cx-ink)] bg-[var(--cx-ink)] text-[var(--cx-bg)]" : "border-[var(--cx-line)]"}`}>{t.name}</button>
                    ))}
                  </div>
                  <button type="button" onClick={() => setStep(2)} className="mt-10 rounded-full bg-[var(--cx-ink)] px-6 py-3.5 text-[14px] text-[var(--cx-bg)]">Chọn ngày →</button>
                </div>
              ) : step === 2 ? (
                <div>
                  <p className="text-[13px] text-[var(--cx-muted)]">Ngày</p>
                  <div className="mt-3 grid grid-cols-7 gap-1.5">
                    {days.map((d, i) => (
                      <button key={i} type="button" aria-pressed={i === day} onClick={() => { setDay(i); setSlot(null); }}
                        className={`flex flex-col items-center rounded-[2px] border py-2.5 text-[12px] ${i === day ? "border-[var(--cx-ink)] bg-[var(--cx-ink)] text-[var(--cx-bg)]" : "border-[var(--cx-line)]"}`}>
                        <span className="opacity-70">{DOW[d.getDay()]}</span><span className="tnum serif mt-0.5 text-[18px]">{d.getDate()}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-8 text-[13px] text-[var(--cx-muted)]">Giờ còn trống</p>
                  <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
                    {SLOTS.map((s) => {
                      const off = full.has(s);
                      return (
                        <button key={s} type="button" disabled={off} aria-pressed={slot === s} onClick={() => setSlot(s)}
                          className={`tnum rounded-[2px] border py-2.5 text-[14px] disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 ${slot === s ? "border-[var(--cx-accent)] bg-[var(--cx-accent)] text-white" : "border-[var(--cx-line)]"}`}>{s}</button>
                      );
                    })}
                  </div>
                  <div className="mt-10 flex items-center gap-6">
                    <button type="button" disabled={!slot} onClick={() => setStep(3)} className="rounded-full bg-[var(--cx-ink)] px-6 py-3.5 text-[14px] text-[var(--cx-bg)] disabled:opacity-35">Tiếp tục →</button>
                    <button type="button" onClick={() => setStep(1)} className="text-[14px] text-[var(--cx-muted)] underline underline-offset-4">Quay lại</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
                  <p className="text-[13px] text-[var(--cx-muted)]">{sel.name} · {days[day] && `${DOW[days[day].getDay()]} ${days[day].getDate()}/${days[day].getMonth() + 1}`} · {slot}</p>
                  <label className="mt-6 block text-[13px]" htmlFor="sp-name">Tên của bạn</label>
                  <input id="sp-name" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="off"
                    className="mt-2 w-full border-b border-[var(--cx-ink)] bg-transparent py-2 text-[17px] outline-none" />
                  <p className="mt-6 text-[13px] text-[var(--cx-muted)]">Bản demo không thu số điện thoại hay bất kỳ dữ liệu nào.</p>
                  <div className="mt-10 flex items-center gap-6">
                    <button type="submit" className="rounded-full bg-[var(--cx-ink)] px-6 py-3.5 text-[14px] text-[var(--cx-bg)]">Xác nhận lịch</button>
                    <button type="button" onClick={() => setStep(2)} className="text-[14px] text-[var(--cx-muted)] underline underline-offset-4">Quay lại</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
