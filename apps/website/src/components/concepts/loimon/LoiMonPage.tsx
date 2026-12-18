"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-TRAVEL-001 Lối Mòn: small-group treks in the northern mountains. A code-drawn route map that draws the selected day,
// a day-by-day itinerary, group-size pricing and a departure request. Places are generic; the operator is invented.
const C = { bg: "#F1EDE4", ink: "#1E2620", rust: "#B23A1E", moss: "#5E7A4C", stone: "#D9D2C3", mute: "#59605A", line: "rgba(30,38,32,.15)" };
const daysPlan = [
  { k: "Ngày 1", t: "Thị trấn → bản Dao", km: 12, up: 620, s: "Xe đón 6:00, đi bộ qua ruộng bậc thang. Ngủ nhà sàn, cơm cùng chủ nhà.", d: "M40 250 C90 230 120 200 160 190" },
  { k: "Ngày 2", t: "Đèo đá → thung lũng", km: 16, up: 980, s: "Ngày dài nhất. Leo đèo buổi sáng, nghỉ trưa bên suối, xuống thung lũng trước 17:00.", d: "M160 190 C210 170 230 110 290 100" },
  { k: "Ngày 3", t: "Rừng sa mu → điểm đón", km: 10, up: 340, s: "Đi xuyên rừng, đường dễ. Xe đón 14:00 về thị trấn.", d: "M290 100 C330 92 350 130 380 140" },
];
const deps = ["Thứ Sáu 9/1", "Thứ Sáu 16/1", "Thứ Sáu 23/1", "Thứ Sáu 6/2"];
const priceFor = (n: number) => (n >= 6 ? 3900000 : n >= 4 ? 4300000 : 4900000);
const vnd = (n: number) => n.toLocaleString("vi-VN") + " đ";

export function LoiMonPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [day, setDay] = useState(0); const [n, setN] = useState(4); const [dep, setDep] = useState(deps[0]); const [sent, setSent] = useState(false);
  const p = daysPlan[day];
  return (
    <div className="min-h-dvh [font-family:var(--f-lm-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="flex h-16 items-center justify-between border-b px-5 md:px-10" style={{ borderColor: C.line }}>
        <a href={`/${lang}/concepts/loi-mon`} className="text-[26px] font-extrabold uppercase tracking-[.02em] [font-family:var(--f-lm-d)]">Lối Mòn</a>
        <nav aria-label="Lối Mòn" className="flex gap-6 text-[16px] font-bold uppercase tracking-[.08em] [font-family:var(--f-lm-d)]"><a href="#lo-trinh" className="hover:underline">Lộ trình</a><a href="#dat-cho" className="hover:underline">Đặt chỗ</a></nav>
      </header>
      <main>
        <section className="grid border-b md:grid-cols-[1fr_1fr]" style={{ borderColor: C.line }}>
          <div className="flex flex-col justify-end px-5 py-12 md:px-10 md:py-20">
            <p className="text-[15px] font-bold uppercase tracking-[.16em] [font-family:var(--f-lm-d)]" style={{ color: C.rust }}>3 ngày · 38 km · nhóm tối đa 8 người</p>
            <h1 className="mt-4 text-[clamp(3.6rem,10vw,9rem)] font-extrabold uppercase leading-[.86] [font-family:var(--f-lm-d)]">Đi chậm<br />qua núi.</h1>
            <p className="mt-6 max-w-[30rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Ba ngày đi bộ qua bản làng và đèo đá. Hướng dẫn viên người địa phương, ngủ nhà dân, mang ít đồ, nhìn nhiều hơn.</p>
            <a href="#dat-cho" className="mt-8 inline-flex min-h-12 w-fit items-center px-7 text-[18px] font-bold uppercase tracking-[.08em] text-white [font-family:var(--f-lm-d)]" style={{ background: C.rust }}>Chọn ngày khởi hành</a>
          </div>
          <div className="relative min-h-[340px] overflow-hidden" style={{ background: C.stone }} aria-hidden>
            <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
              <path d="M0 260 70 150l50 60 70-130 80 120 50-70 80 110v160H0z" fill={C.moss} opacity=".55" />
              <path d="M0 320 90 220l60 50 80-110 90 120 80-60v180H0z" fill={C.moss} />
              <path d="M190 80l-24 34h48z" fill={C.bg} />
              <path d="M0 360c80-20 140 10 220-10s120-30 180-10v60H0z" fill={C.ink} />
            </svg>
          </div>
        </section>

        <section id="lo-trinh" className="px-5 py-16 md:px-10 md:py-24">
          <h2 className="text-[clamp(2.4rem,5.4vw,4.6rem)] font-extrabold uppercase leading-none [font-family:var(--f-lm-d)]">Lộ trình</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_.9fr]">
            <div className="relative aspect-[4/3] overflow-hidden" style={{ background: C.stone }}>
              <svg viewBox="0 0 420 300" className="absolute inset-0 h-full w-full" role="img" aria-label={`Bản đồ minh hoạ lộ trình, đang xem ${p.k}: ${p.t}`}>
                {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${40 + i * 30} C120 ${20 + i * 30} 260 ${70 + i * 28} 420 ${30 + i * 30}`} fill="none" stroke={C.ink} strokeOpacity=".08" strokeWidth="1.2" />)}
                {daysPlan.map((x) => <path key={x.k} d={x.d} fill="none" stroke={C.ink} strokeOpacity=".25" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />)}
                <motion.path key={day} d={p.d} fill="none" stroke={C.rust} strokeWidth="6" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: "easeInOut" }} />
                {[[40, 250], [160, 190], [290, 100], [380, 140]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="9" fill={i === day || i === day + 1 ? C.rust : C.bg} stroke={C.ink} strokeWidth="3" /><text x={x} y={y - 16} textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink} style={{ fontFamily: "var(--f-lm-d)" }}>{["Thị trấn", "Bản Dao", "Thung lũng", "Điểm đón"][i]}</text></g>)}
              </svg>
            </div>
            <div>
              <div role="tablist" aria-label="Ngày" className="flex gap-2">{daysPlan.map((x, i) => <button key={x.k} role="tab" type="button" aria-selected={day === i} aria-controls="lm-ngay" onClick={() => setDay(i)} className="min-h-12 flex-1 text-[18px] font-bold uppercase [font-family:var(--f-lm-d)]" style={day === i ? { background: C.ink, color: C.bg } : { boxShadow: `inset 0 0 0 2px ${C.ink}` }}>{x.k}</button>)}</div>
              <div id="lm-ngay" role="tabpanel" className="mt-8">
                <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] font-extrabold uppercase leading-tight [font-family:var(--f-lm-d)]">{p.t}</h3>
                <dl className="mt-5 flex gap-10 [font-family:var(--f-lm-d)]"><div><dt className="text-[14px] uppercase tracking-[.1em]" style={{ color: C.mute }}>Quãng đường</dt><dd className="tnum text-[36px] font-extrabold">{p.km} km</dd></div><div><dt className="text-[14px] uppercase tracking-[.1em]" style={{ color: C.mute }}>Leo dốc</dt><dd className="tnum text-[36px] font-extrabold">{p.up} m</dd></div></dl>
                <p className="mt-4 text-[17px] leading-relaxed" style={{ color: C.mute }}>{p.s}</p>
              </div>
              <div className="mt-10 border-t pt-6" style={{ borderColor: C.line }}>
                <h3 className="text-[20px] font-bold uppercase [font-family:var(--f-lm-d)]">Mang theo</h3>
                <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-[16px]">{["Giày có độ bám", "Áo gió mỏng", "Bình nước 1 lít", "Đèn pin đội đầu", "Áo ấm cho buổi tối", "Thuốc cá nhân"].map((x) => <li key={x} className="flex gap-2"><span aria-hidden style={{ color: C.rust }}>▲</span>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section id="dat-cho" className="px-5 py-16 md:px-10 md:py-24" style={{ background: C.ink, color: C.bg }}>
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-[clamp(2.4rem,5.4vw,4.6rem)] font-extrabold uppercase leading-none [font-family:var(--f-lm-d)]">Đặt chỗ</h2>
              <p className="mt-5 max-w-[28rem] text-[17px] leading-relaxed opacity-75">Nhóm càng đông, giá mỗi người càng thấp. Giá gồm xe đón, hướng dẫn viên, hai đêm nhà dân và các bữa ăn.</p>
              <p className="mt-10 text-[14px] uppercase tracking-[.12em] opacity-70 [font-family:var(--f-lm-d)]">Mỗi người</p>
              <p className="tnum text-[clamp(2.6rem,6vw,4.6rem)] font-extrabold [font-family:var(--f-lm-d)]" aria-live="polite">{vnd(priceFor(n))}</p>
              <p className="tnum text-[16px] opacity-75">Cả nhóm {n} người: {vnd(priceFor(n) * n)}</p>
            </div>
            {sent ? <p role="status" className="self-start p-6 text-[17px]" style={{ background: C.bg, color: C.ink }}>Đã giữ {n} chỗ, khởi hành {dep}. (Bản mẫu: chưa gửi đi đâu.)</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-7">
                <fieldset><legend className="text-[15px] font-bold uppercase tracking-[.1em] [font-family:var(--f-lm-d)]">Khởi hành</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2">{deps.map((d, i) => <button key={d} type="button" aria-pressed={dep === d} onClick={() => setDep(d)} className="min-h-12 px-3 text-left text-[16px]" style={dep === d ? { background: "#8F2E17" } : { boxShadow: "inset 0 0 0 1px rgba(241,237,228,.3)" }}>{d}<span className="block text-[13px] opacity-90">{["Còn 3 chỗ", "Còn 6 chỗ", "Còn 8 chỗ", "Còn 8 chỗ"][i]}</span></button>)}</div>
                </fieldset>
                <label className="block text-[15px] font-bold uppercase tracking-[.1em] [font-family:var(--f-lm-d)]">Số người: <output className="tnum">{n}</output><input type="range" min={1} max={8} value={n} onChange={(e) => setN(+e.target.value)} className="mt-3 block w-full accent-[#B23A1E]" /></label>
                <div className="grid grid-cols-3 text-center text-[13px] opacity-75"><span>1–3: 4,9 tr</span><span>4–5: 4,3 tr</span><span>6–8: 3,9 tr</span></div>
                <label className="block text-[15px]">Số điện thoại / Zalo<input required inputMode="tel" className="mt-2 block h-12 w-full px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-[#B23A1E]" style={{ background: C.bg, color: C.ink }} /></label>
                <button className="min-h-12 w-full text-[18px] font-bold uppercase tracking-[.08em] [font-family:var(--f-lm-d)]" style={{ background: C.bg, color: C.ink }}>Giữ chỗ</button>
              </form>)}
          </div>
        </section>
      </main>
      <footer className="px-5 pb-20 pt-6 text-center text-[13px] md:px-10" style={{ color: C.mute }}>Lối Mòn là đơn vị giả định trong bản mẫu của BizForge. Lộ trình, giá và bản đồ chỉ để minh hoạ.</footer>
    </div>
  );
}
