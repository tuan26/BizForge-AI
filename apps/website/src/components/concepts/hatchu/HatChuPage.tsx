"use client";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

const tiles = [
  { c: "A", bg: "#C6F432", x: "6%", y: "18%", r: -8, m: true }, { c: "b", bg: "#FFFFFF", x: "80%", y: "12%", r: 10 }, { c: "C", bg: "#FF8A3D", x: "86%", y: "62%", r: -6 },
  { c: "?", bg: "#FFFFFF", x: "10%", y: "70%", r: 12 }, { c: "e", bg: "#FFD84D", x: "70%", y: "80%", r: 6, m: true },
];
const courses = [
  { age: "4–6 tuổi", name: "Hạt Mầm", d: "Nghe, hát, chơi với chữ cái. 45 phút mỗi buổi.", bg: "#C6F432" },
  { age: "7–10 tuổi", name: "Hạt Chồi", d: "Đọc truyện ngắn, nói thành câu, phát âm chuẩn.", bg: "#FFD84D" },
  { age: "11–15 tuổi", name: "Hạt Lá", d: "Thuyết trình, viết đoạn văn, luyện thi Cambridge.", bg: "#FF8A3D" },
];
const days = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]; const slots = ["17:30", "19:00", "9:00 sáng"];

export function HatChuPage({ lang }: { lang: string }) {
  const area = useRef<HTMLDivElement>(null); const reduce = useReducedMotion();
  const [day, setDay] = useState("T7"); const [slot, setSlot] = useState("9:00 sáng"); const [course, setCourse] = useState(courses[1].name); const [sent, setSent] = useState(false);
  return (
    <div className="min-h-dvh bg-white text-[#1B1035] [font-family:var(--f-hat-s)]">
      <header className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-5 md:px-10">
        <a href={`/${lang}/concepts/hat-chu`} className="flex items-center gap-2 text-[22px] font-bold tracking-[-0.03em]"><span className="grid size-9 place-items-center rounded-full bg-[#6C3BFF] text-white">h</span>Hạt Chữ</a>
        <nav className="hidden gap-7 text-[15px] md:flex"><a href="#khoa">Khoá học</a><a href="#hoc-thu">Học thử</a></nav>
        <a href="#hoc-thu" className="rounded-full bg-[#6C3BFF] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#5A2BE6]">Đăng ký học thử</a>
      </header>

      <section ref={area} className="relative mx-3 overflow-hidden rounded-[36px] bg-[#6C3BFF] px-6 py-32 text-white md:mx-6 md:py-32">
        {tiles.map((t) => (
          <motion.button key={t.c} drag={!reduce} dragConstraints={area} dragElastic={0.2} whileDrag={{ scale: 1.12, rotate: 0 }} whileHover={{ scale: 1.06 }}
            aria-label={`Chữ ${t.c}, kéo thử`} className={`absolute z-10 ${"m" in t ? "grid" : "hidden md:grid"} ${t.c === "A" ? "max-md:!left-[4%] max-md:!top-[3%]" : ""} ${t.c === "e" ? "max-md:!left-auto max-md:!top-auto max-md:bottom-[3%] max-md:right-[4%]" : ""} size-[clamp(64px,9vw,120px)] cursor-grab place-items-center rounded-[22px] text-[clamp(2rem,5vw,4rem)] font-bold text-[#1B1035] shadow-[0_14px_0_rgba(27,16,53,.25)] active:cursor-grabbing`}
            style={{ left: t.x, top: t.y, background: t.bg, rotate: t.r }}>{t.c}</motion.button>
        ))}
        <div className="relative mx-auto max-w-[820px] text-center">
          <p className="text-[24px] text-[#C6F432] [font-family:var(--f-hat-h)]">kéo thử mấy chữ cái xem!</p>
          <h1 className="mt-3 text-[clamp(2.6rem,6.4vw,5.6rem)] font-bold leading-[1] tracking-[-0.045em]">Tiếng Anh nảy mầm từ những câu hỏi nhỏ.</h1>
          <p className="mx-auto mt-6 max-w-[34rem] text-[18px] leading-relaxed text-white/85">Lớp tối đa 8 bạn. Con được hỏi, được sai và được khen đúng lúc.</p>
          <a href="#hoc-thu" className="mt-9 inline-block rounded-full bg-[#C6F432] px-7 py-4 text-[17px] font-bold text-[#1B1035] shadow-[0_6px_0_#1B1035] transition-transform hover:-translate-y-0.5">Chọn buổi học thử</a>
        </div>
      </section>

      <section id="khoa" className="mx-auto max-w-[1360px] px-5 py-20 md:px-10 md:py-28">
        <h2 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold tracking-[-0.04em]">Ba lớp theo độ tuổi</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {courses.map((c, i) => (
            <motion.article key={c.name} initial={reduce ? false : { y: 30, opacity: 0, rotate: i % 2 ? 2 : -2 }} whileInView={{ y: 0, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 140, damping: 16, delay: i * 0.08 }}
              className="rounded-[28px] p-7 ring-2 ring-[#1B1035]" style={{ background: c.bg }}>
              <p className="text-[20px] [font-family:var(--f-hat-h)]">{c.age}</p>
              <h3 className="mt-2 text-[34px] font-bold tracking-[-0.03em]">{c.name}</h3>
              <p className="mt-3 text-[16px] leading-relaxed">{c.d}</p>
              <button onClick={() => { setCourse(c.name); document.getElementById("hoc-thu")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }} className="mt-6 rounded-full bg-[#1B1035] px-5 py-2.5 text-[15px] font-semibold text-white">Học thử lớp này</button>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="hoc-thu" className="mx-3 mb-16 rounded-[36px] bg-[#F1ECFF] px-6 py-16 md:mx-6 md:px-14 md:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-2">
          <div><h2 className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold leading-[1] tracking-[-0.04em]">Chọn buổi học thử miễn phí</h2>
            <p className="mt-4 text-[17px] text-[#4B3F6B]">Đang chọn: <b>{course}</b>, {day} lúc {slot}.</p></div>
          {sent ? <p role="status" className="self-center rounded-[22px] bg-white p-6 text-[18px]">Đã giữ chỗ (bản mẫu: chưa gửi đi đâu). Trung tâm sẽ gọi xác nhận.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-6">
              <fieldset><legend className="text-[15px] font-semibold">Ngày</legend><div className="mt-2 flex flex-wrap gap-2">{days.map((d) => <button type="button" key={d} aria-pressed={d === day} onClick={() => setDay(d)} className={`size-12 rounded-full text-[15px] font-semibold ring-2 ring-[#1B1035] ${d === day ? "bg-[#6C3BFF] text-white" : "bg-white"}`}>{d}</button>)}</div></fieldset>
              <fieldset><legend className="text-[15px] font-semibold">Giờ</legend><div className="mt-2 flex flex-wrap gap-2">{slots.map((s) => <button type="button" key={s} aria-pressed={s === slot} onClick={() => setSlot(s)} className={`rounded-full px-4 py-2.5 text-[15px] font-semibold ring-2 ring-[#1B1035] ${s === slot ? "bg-[#6C3BFF] text-white" : "bg-white"}`}>{s}</button>)}</div></fieldset>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-[14px] font-semibold">Tên phụ huynh<input required className="mt-1.5 w-full rounded-[14px] border-2 border-[#1B1035] bg-white px-4 py-3 text-[16px] font-normal focus:outline-none focus:ring-4 focus:ring-[#6C3BFF]/30" /></label>
                <label className="text-[14px] font-semibold">Số điện thoại<input required inputMode="tel" className="mt-1.5 w-full rounded-[14px] border-2 border-[#1B1035] bg-white px-4 py-3 text-[16px] font-normal focus:outline-none focus:ring-4 focus:ring-[#6C3BFF]/30" /></label>
              </div>
              <button className="rounded-full bg-[#1B1035] px-7 py-4 text-[17px] font-bold text-white shadow-[0_6px_0_#6C3BFF]">Giữ chỗ học thử</button>
            </form>
          )}
        </div>
      </section>
      <footer className="pb-16 text-center text-[14px] text-[#4B3F6B]">Hạt Chữ là trung tâm giả định trong bản mẫu của BizForge.</footer>
    </div>
  );
}
