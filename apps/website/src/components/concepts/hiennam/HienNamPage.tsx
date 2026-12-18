"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { FLOORS, UNITS, priceOf } from "./spec";

// BF-REAL-003 Hiên Nam: a fictional riverside apartment block. One code-built 3D scene stays fixed behind the page;
// scrolling moves through arrival, site, floor, unit, sunlight and night. Prices, areas and places are illustrative.
const Scene = dynamic(() => import("./Scene"), { ssr: false });
const ink = "#10161B", paper = "#F3EEE6", brass = "#B4874E";
const ty = (n: number) => `${n.toLocaleString("vi-VN")} triệu`;
const hh = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

function Panel({ n, kicker, title, children, wide = false, dark = false }: { n: string; kicker: string; title: React.ReactNode; children: React.ReactNode; wide?: boolean; dark?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20% 0px" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`${wide ? "max-w-[27rem]" : "max-w-[25rem]"} rounded-[6px] p-6 shadow-[0_30px_80px_-30px_rgba(10,14,18,.55)] backdrop-blur-xl md:p-8 ${dark ? "bg-[#10161B]/72 text-[#F3EEE6]" : "bg-[#F3EEE6]/90 text-[#10161B]"}`}>
      <p className="flex items-center gap-3 text-[11.5px] font-medium uppercase tracking-[0.24em]" style={{ color: dark ? "#D9B47F" : "#7A5627" }}><span className="tabular-nums">{n}</span><span className="h-px w-8" style={{ background: "currentColor" }} />{kicker}</p>
      <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.02] [font-family:var(--f-hn-d)]">{title}</h2>
      <div className={`mt-5 text-[16px] leading-relaxed ${dark ? "text-[#F3EEE6]/80" : "text-[#3A3E40]"}`}>{children}</div>
    </motion.div>
  );
}

export function HienNamPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion() ?? false;
  const progress = useRef(0), hour = useRef(9), pinLayer = useRef<HTMLDivElement>(null);
  const [gl, setGl] = useState<boolean | null>(null), [lite, setLite] = useState(false), [curtain, setCurtain] = useState(true);
  const [ch, setCh] = useState(0), [floor, setFloor] = useState(9), [unit, setUnit] = useState("B"), [h, setH] = useState(9), [sent, setSent] = useState(false);
  useEffect(() => {
    const c = document.createElement("canvas"); setGl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    setLite(matchMedia("(max-width: 768px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);
    const t = setTimeout(() => setCurtain(false), reduce ? 0 : 700); return () => clearTimeout(t);
  }, [reduce]);
  useEffect(() => { // scroll → progress: hold while a chapter is read, travel to the next one in its last 55%
    const secs = [...document.querySelectorAll<HTMLElement>("[data-ch]")]; let raf = 0;
    const read = () => {
      const y = scrollY + innerHeight * 0.35, tops = secs.map((s) => s.offsetTop); let i = 0;
      while (i < tops.length - 1 && y >= tops[i + 1]) i++;
      const end = i < tops.length - 1 ? tops[i + 1] : document.documentElement.scrollHeight;
      const local = Math.min(1, Math.max(0, (y - tops[i]) / (end - tops[i]))), move = Math.max(0, (local - 0.45) / 0.55);
      progress.current = Math.min(1, (i + move) / (secs.length - 1)); setCh(move > 0.5 ? i + 1 : i); raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); }; read();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const u = UNITS.find((x) => x.id === unit)!;
  const setHour = (v: number) => { hour.current = v; setH(v); };

  return (
    <div className="relative bg-[#121A22] [font-family:var(--f-hn-s)]">
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-40" style={{ background: ink }} initial={{ clipPath: "inset(0 0 0 0)" }} animate={{ clipPath: curtain ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }} transition={{ duration: reduce ? 0 : 1.2, ease: [0.76, 0, 0.24, 1] }} />
      <div className="fixed inset-0 z-0">
        {gl ? <Scene progress={progress} hour={hour} floor={floor} unit={unit} onUnit={setUnit} lite={lite} still={reduce} pins={ch} pinLayer={pinLayer} /> : <div className="h-full w-full bg-[linear-gradient(#E6B48C,#3E5E63)]" />}
      </div>
      <div ref={pinLayer} className="pointer-events-none fixed inset-0 z-20" />

      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 md:px-12">
        <a href={`/${lang}/concepts/hien-nam`} className="rounded-[4px] bg-[#F3EEE6]/85 px-4 py-2 text-[18px] italic text-[#10161B] backdrop-blur [font-family:var(--f-hn-d)]">Hiên Nam</a>
        <nav aria-label="Hiên Nam" className="hidden gap-1 rounded-[4px] bg-[#F3EEE6]/85 p-1 text-[13px] text-[#10161B] backdrop-blur md:flex">
          {[["#vi-tri", "Vị trí"], ["#chon-tang", "Chọn tầng"], ["#chon-can", "Chọn căn"], ["#nang", "Nắng"]].map(([href, t]) => <a key={href} href={href} className="rounded-[3px] px-4 py-2 hover:bg-white">{t}</a>)}
        </nav>
        <a href="#tham-quan" className="rounded-[4px] px-5 py-2.5 text-[13px] text-[#F3EEE6]" style={{ background: ink }}>Hẹn xem nhà mẫu</a>
      </header>

      <main className="relative z-10">
        <section data-ch className="flex min-h-[100svh] flex-col justify-end bg-[linear-gradient(transparent_40%,rgba(10,14,18,.55))] px-5 pb-[10vh] text-[#F3EEE6] md:px-12">
          <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.3em] text-[#F3EEE6]/90">Căn hộ ven sông · 14 tầng · 78 căn</p>
          <h1 className="text-[clamp(4.4rem,15vw,15rem)] font-light italic leading-[0.86] tracking-[-0.03em] [font-family:var(--f-hn-d)] [text-shadow:0_2px_40px_rgba(0,0,0,.3)]">Hiên Nam</h1>
          <p className="mt-6 max-w-[34rem] text-[18px] leading-relaxed text-[#F3EEE6]/90">Mỗi căn có một khoảng hiên nhìn về phía sông. Cuộn để xem khu đất, chọn tầng, chọn căn và xem nắng đi qua căn đó trong ngày.</p>
        </section>

        <section id="vi-tri" data-ch className="flex min-h-[120svh] items-end px-5 pb-[14vh] md:items-center md:px-12 md:pb-0">
          <Panel n="01" kicker="Vị trí" title={<>Mười phút đi bộ<br /><em>là đủ cho một ngày.</em></>}>
            Vòng trong là 5 phút đi bộ, vòng ngoài 10 phút: bến thuyền, công viên ven sông, trường tiểu học và chợ.
            <p className="mt-4 text-[13px] text-[#5D564C]">Bản đồ và địa điểm dựng bằng code, minh hoạ cho bản mẫu; không phải vị trí thật.</p>
          </Panel>
        </section>

        <section id="chon-tang" data-ch className="flex min-h-[130svh] items-end px-5 pb-[12vh] md:items-center md:px-12 md:pb-0">
          <Panel n="02" kicker="Chọn tầng" title={<>Tầng {floor}</>} wide>
            <p>Tầng 1 là sảnh và cửa hàng. Từ tầng 2 đến tầng {FLOORS}, mỗi tầng có sáu căn; ba căn hướng sông.</p>
            <div role="group" aria-label="Chọn tầng" className="mt-5 grid grid-cols-7 gap-1.5">
              {Array.from({ length: FLOORS - 1 }, (_, i) => FLOORS - i).map((f) => (
                <button key={f} type="button" aria-pressed={f === floor} onClick={() => setFloor(f)}
                  className={`min-h-11 rounded-[3px] text-[14px] tabular-nums transition ${f === floor ? "bg-[#10161B] text-[#F3EEE6]" : "bg-white/70 hover:bg-white"}`}>{f}</button>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-[#5D564C]">Tầng cao hơn: gió nhiều hơn, giá cao hơn một chút. Bảng giá theo tầng là minh hoạ.</p>
          </Panel>
        </section>

        <section id="chon-can" data-ch className="relative min-h-[150svh] px-5 py-[12vh] md:px-12">
          <div className="mt-[52svh] md:sticky md:top-[13vh] md:ml-auto md:mt-0 md:w-fit">
            <Panel n="03" kicker={`Chọn căn · tầng ${floor}`} title={<>Căn {u.id}<span className="text-[0.55em] not-italic"> · {u.type}</span></>} wide>
              <div role="group" aria-label="Chọn căn" className="flex flex-wrap gap-1.5">
                {UNITS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === unit} onClick={() => setUnit(x.id)}
                  className={`min-h-11 rounded-[3px] px-3.5 text-[13.5px] transition ${x.id === unit ? "bg-[#10161B] text-[#F3EEE6]" : "bg-white/70 hover:bg-white"}`}>{x.id} · {x.type}</button>)}
              </div>
              <motion.dl key={`${unit}${floor}`} initial={reduce ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 grid grid-cols-3 gap-3 border-t border-[#10161B]/15 pt-5">
                <div><dt className="text-[12px] text-[#5D564C]">Phòng ngủ</dt><dd className="mt-1 text-[28px] font-light [font-family:var(--f-hn-d)]">{u.beds}</dd></div>
                <div><dt className="text-[12px] text-[#5D564C]">Diện tích</dt><dd className="mt-1 text-[28px] font-light [font-family:var(--f-hn-d)]">{u.area} m²</dd></div>
                <div><dt className="text-[12px] text-[#5D564C]">Giá tham khảo</dt><dd className="mt-2 text-[16px] font-medium">{ty(priceOf(u, floor))}</dd></div>
              </motion.dl>
              <p className="mt-3">{u.face}.</p>
              <p className="mt-3 text-[13px] text-[#5D564C]">Bấm nhãn trên mặt bằng hoặc chọn ở trên. Giá là minh hoạ cho dự án hư cấu, chưa gồm VAT và phí bảo trì.</p>
            </Panel>
          </div>
        </section>

        <section id="nang" data-ch className="flex min-h-[130svh] items-end px-5 pb-[12vh] md:items-center md:px-12 md:pb-0">
          <Panel n="04" kicker={`Nắng · căn ${u.id}, tầng ${floor}`} title={<>{hh(h)}</>} wide>
            <label className="block text-[13px] text-[#5D564C]">Kéo để đổi giờ trong ngày
              <input type="range" min={6} max={18} step={0.25} value={h} onChange={(e) => setHour(+e.target.value)} aria-valuetext={hh(h)} className="mt-3 block w-full accent-[#B4874E]" />
            </label>
            <div className="mt-1 flex justify-between text-[12px] tabular-nums text-[#5D564C]"><span>6:00</span><span>12:00</span><span>18:00</span></div>
            <p className="mt-5">{u.sun}.</p>
            <p className="mt-3 text-[13px] text-[#5D564C]">Bóng nắng mô phỏng gần đúng, chỉ để so sánh các hướng căn; không thay cho khảo sát thực tế.</p>
          </Panel>
        </section>

        <section id="tham-quan" data-ch className="flex min-h-[110svh] items-center justify-center px-5 py-[12vh] text-[#F3EEE6] md:px-12">
          <div className="grid w-full max-w-[1100px] items-end gap-10 md:grid-cols-2">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.26em] text-[#D9B47F]">05 · Buổi tối</p>
              <h2 className="mt-4 text-[clamp(2.8rem,7vw,6rem)] font-light italic leading-[0.92] [font-family:var(--f-hn-d)]">Về nhà khi đèn bờ sông vừa lên.</h2>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="rounded-[6px] bg-[#10161B]/72 p-6 backdrop-blur-xl md:p-8" aria-label="Hẹn xem nhà mẫu">
              <p className="text-[15px] text-[#F3EEE6]/85">Hẹn xem nhà mẫu căn <b>{u.id}</b>, tầng <b>{floor}</b>.</p>
              {[["Họ tên", "text", "name"], ["Số điện thoại", "tel", "tel"]].map(([l, t, a]) => <label key={l} className="mt-5 block text-[12px] uppercase tracking-[0.18em] text-[#F3EEE6]/70">{l}<input required type={t} autoComplete={a} className="mt-1 block w-full border-b border-[#F3EEE6]/40 bg-transparent py-2.5 text-[16px] normal-case tracking-normal text-[#F3EEE6] focus:border-[#D9B47F] focus:outline-none" /></label>)}
              <label className="mt-5 block text-[12px] uppercase tracking-[0.18em] text-[#F3EEE6]/70">Buổi<select className="mt-1 block w-full border-b border-[#F3EEE6]/40 bg-transparent py-2.5 text-[16px] normal-case tracking-normal text-[#F3EEE6] focus:outline-none">{["Sáng thứ Bảy", "Chiều thứ Bảy", "Sáng Chủ nhật", "Chiều Chủ nhật"].map((o) => <option key={o} className="text-[#10161B]">{o}</option>)}</select></label>
              <button className="mt-7 w-full rounded-[4px] py-3.5 text-[15px] font-medium text-[#10161B]" style={{ background: "#D9B47F" }}>Gửi lịch hẹn</button>
              <p role="status" className="mt-3 min-h-5 text-[13px] text-[#F3EEE6]/70">{sent ? "Bản concept: chưa gửi đi đâu." : "Không cần đặt cọc để xem nhà mẫu."}</p>
            </form>
          </div>
        </section>
      </main>
      <footer className="relative z-10 px-5 pt-16 pb-24 text-[#F3EEE6] md:px-12" style={{ background: ink }}>
        <p aria-hidden className="text-[clamp(5rem,20vw,19rem)] font-light italic leading-[0.85] tracking-[-0.03em] [font-family:var(--f-hn-d)]" style={{ color: brass }}>Hiên Nam</p>
        <p className="mt-8 max-w-3xl border-t border-[#F3EEE6]/20 pt-6 text-[13px] text-[#F3EEE6]/65">Hiên Nam là dự án hư cấu do BizForge dựng làm mẫu. Số tầng, diện tích, giá, địa điểm và bóng nắng chỉ để minh hoạ. Cảnh 3D dựng bằng code (Three.js, React Three Fiber), không phải phối cảnh của dự án thật. <span style={{ color: paper }}>Không phải lời chào bán.</span></p>
      </footer>
    </div>
  );
}
