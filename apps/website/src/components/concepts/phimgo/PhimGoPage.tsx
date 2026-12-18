"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-MUSIC-001 Phím Gỗ: a small music school. A playable one-octave piano (Web Audio, nothing loaded from outside),
// an instrument and age picker that suggests a course, and a free trial lesson booking. Courses and fees are invented.
const C = { bg: "#FAF6EF", ink: "#22180F", wood: "#7A3E1D", cream: "#F1E3CC", mute: "#6B5B4B", line: "rgba(34,24,15,.14)" };
const white = [{ n: "Đô", f: 261.63, key: "a" }, { n: "Rê", f: 293.66, key: "s" }, { n: "Mi", f: 329.63, key: "d" }, { n: "Fa", f: 349.23, key: "f" }, { n: "Son", f: 392, key: "g" }, { n: "La", f: 440, key: "h" }, { n: "Si", f: 493.88, key: "j" }, { n: "Đô", f: 523.25, key: "k" }];
const black = [{ at: 0, f: 277.18, n: "Đô thăng" }, { at: 1, f: 311.13, n: "Rê thăng" }, { at: 3, f: 369.99, n: "Fa thăng" }, { at: 4, f: 415.3, n: "Son thăng" }, { at: 5, f: 466.16, n: "La thăng" }];
const instruments = ["Piano", "Guitar", "Violin", "Thanh nhạc"] as const;
const ages = ["4–6 tuổi", "7–12 tuổi", "13–17 tuổi", "Người lớn"] as const;
const course = (i: number, a: number) => {
  const name = instruments[i];
  if (a === 0) return { k: `${name} vỡ lòng qua trò chơi`, t: "30 phút/buổi · 1 kèm 2", fee: "1.200.000 đ/tháng" };
  if (a === 3) return { k: `${name} cho người đi làm`, t: "60 phút/buổi · 1 kèm 1 · tối và cuối tuần", fee: "2.000.000 đ/tháng" };
  return { k: `${name} cơ bản đến nâng cao`, t: "45 phút/buổi · 1 kèm 1 · thi chứng chỉ nếu muốn", fee: "1.600.000 đ/tháng" };
};

export function PhimGoPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const ctx = useRef<AudioContext | null>(null);
  const [on, setOn] = useState<number | null>(null); const [played, setPlayed] = useState<{ id: number; n: string }[]>([]); const seq = useRef(0);
  const [ins, setIns] = useState(0); const [age, setAge] = useState(1); const [sent, setSent] = useState(false);
  const play = (f: number, id: number, label: string) => {
    ctx.current ??= new AudioContext();
    const a = ctx.current; const o = a.createOscillator(); const g = a.createGain();
    o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.25, a.currentTime); g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 1.2);
    o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + 1.2);
    setOn(id); setTimeout(() => setOn((x) => (x === id ? null : x)), 180); seq.current += 1; const id2 = seq.current; setPlayed((p) => [...p.slice(-7), { id: id2, n: label }]);
  };
  const c = course(ins, age);
  return (
    <div className="min-h-dvh [font-family:var(--f-pg-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/phim-go`} className="text-[28px] [font-family:var(--f-pg-d)]" style={{ color: C.wood }}>Phím Gỗ</a>
        <nav aria-label="Phím Gỗ" className="flex gap-6 text-[15px] font-medium"><a href="#dan" className="hover:underline">Thử đàn</a><a href="#khoa" className="hover:underline">Khoá học</a></nav>
      </header>
      <main>
        <section className="mx-auto max-w-[1200px] px-5 pb-10 pt-8 text-center md:px-8 md:pt-16">
          <h1 className="mx-auto max-w-[14ch] text-[clamp(2.8rem,7vw,5.8rem)] leading-[1.05] [font-family:var(--f-pg-d)]">Học nhạc như <span style={{ color: C.wood }}>học nói.</span></h1>
          <p className="mx-auto mt-6 max-w-[50ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Nghe trước, chơi sau, đọc nốt khi đã thích. Lớp nhỏ trong một căn nhà gỗ, có phòng đàn để luyện thêm.</p>
        </section>

        <section id="dan" className="mx-auto max-w-[900px] px-5 pb-16 md:px-8">
          <h2 className="text-center text-[clamp(1.8rem,3.6vw,2.6rem)] [font-family:var(--f-pg-d)]">Thử bấm một bài</h2>
          <p className="mt-2 text-center text-[16px]" style={{ color: C.mute }}>Bấm phím, hoặc gõ A S D F G H J K trên bàn phím.</p>
          <div className="mt-8 rounded-[20px] p-4 md:p-6" style={{ background: C.wood }} onKeyDown={(e) => { const i = white.findIndex((w) => w.key === e.key.toLowerCase()); if (i >= 0 && !e.repeat) play(white[i].f, i, white[i].n); }}>
            <div className="relative flex h-[200px] gap-1 md:h-[240px]" role="group" aria-label="Đàn piano một quãng tám">
              {white.map((w, i) => (
                <motion.button key={i} type="button" onClick={() => play(w.f, i, w.n)} aria-label={`Nốt ${w.n}${i === 7 ? " cao" : ""}`} animate={{ y: on === i && !reduce ? 4 : 0 }} transition={{ duration: 0.08 }}
                  className="relative flex flex-1 items-end justify-center rounded-b-[10px] pb-3 text-[14px] font-medium" style={{ background: on === i ? C.cream : "#fff", boxShadow: "inset 0 -6px 0 rgba(0,0,0,.08)" }}>{w.n}</motion.button>))}
              {black.map((b, j) => (
                <motion.button key={`b${j}`} type="button" onClick={() => play(b.f, 10 + j, b.n)} aria-label={`Nốt ${b.n}`} animate={{ y: on === 10 + j && !reduce ? 3 : 0 }} transition={{ duration: 0.08 }}
                  className="absolute top-0 h-[58%] w-[7%] -translate-x-1/2 rounded-b-[8px]" style={{ left: `${((b.at + 1) / 8) * 100}%`, background: on === 10 + j ? "#5A3A22" : C.ink }} />))}
            </div>
          </div>
          <p className="mt-4 min-h-7 text-center text-[17px]" aria-live="polite">
            <AnimatePresence initial={false}>{played.map((n) => <motion.span key={n.id} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mx-1 inline-block">{n.n}</motion.span>)}</AnimatePresence>
          </p>
          <p className="text-center text-[15px]" style={{ color: C.mute }}>Gợi ý: Đô Đô Son Son La La Son. Quen không?</p>
        </section>

        <section id="khoa" className="px-5 py-16 md:px-8" style={{ background: C.cream }}>
          <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-2">
            <div className="min-w-0 space-y-7">
              <h2 className="text-[clamp(2rem,4vw,3rem)] [font-family:var(--f-pg-d)]">Tìm lớp phù hợp</h2>
              <div role="group" aria-label="Nhạc cụ" className="grid grid-cols-2 gap-2 sm:grid-cols-4">{instruments.map((x, i) => <button key={x} type="button" aria-pressed={ins === i} onClick={() => setIns(i)} className="min-h-12 rounded-full text-[16px] font-medium" style={ins === i ? { background: C.wood, color: "#fff" } : { background: C.bg, boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x}</button>)}</div>
              <div role="group" aria-label="Độ tuổi" className="grid grid-cols-2 gap-2 sm:grid-cols-4">{ages.map((x, i) => <button key={x} type="button" aria-pressed={age === i} onClick={() => setAge(i)} className="min-h-12 rounded-full text-[16px] font-medium" style={age === i ? { background: C.ink, color: "#fff" } : { background: C.bg, boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x}</button>)}</div>
              <AnimatePresence mode="wait">
                <motion.div key={`${ins}-${age}`} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} className="rounded-[18px] p-6" style={{ background: C.bg }} aria-live="polite">
                  <h3 className="text-[26px] [font-family:var(--f-pg-d)]">{c.k}</h3>
                  <p className="mt-2 text-[16px]" style={{ color: C.mute }}>{c.t}</p>
                  <p className="tnum mt-3 text-[20px] font-semibold">{c.fee}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="self-start rounded-[18px] p-6 md:p-8" style={{ background: C.ink, color: "#fff" }}>
              <h3 className="text-[28px] [font-family:var(--f-pg-d)]">Học thử miễn phí một buổi</h3>
              <p className="mt-2 text-[16px] text-white/75">{instruments[ins]} · {ages[age]}. Giáo viên nghe bé (hoặc bạn) chơi thử rồi mới gợi ý lớp.</p>
              {sent ? <p role="status" className="mt-6 rounded-[12px] p-4 text-[16px]" style={{ background: C.cream, color: C.ink }}>Đã nhận đăng ký. (Bản mẫu: chưa gửi đi đâu.) Trường sẽ gọi hẹn giờ.</p> : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 space-y-3">
                  <label className="block text-[14px] text-white/80">Tên người học<input required className="mt-1.5 block h-12 w-full rounded-[10px] bg-white px-3 text-[16px] text-[#22180F]" /></label>
                  <label className="block text-[14px] text-white/80">Số điện thoại liên hệ<input required inputMode="tel" autoComplete="tel" className="mt-1.5 block h-12 w-full rounded-[10px] bg-white px-3 text-[16px] text-[#22180F]" /></label>
                  <button className="min-h-12 w-full rounded-full text-[16px] font-semibold" style={{ background: C.cream, color: C.ink }}>Đăng ký học thử</button>
                </form>)}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Phím Gỗ là trường nhạc giả định trong bản mẫu của BizForge. Khoá học và học phí đều hư cấu.</footer>
    </div>
  );
}
