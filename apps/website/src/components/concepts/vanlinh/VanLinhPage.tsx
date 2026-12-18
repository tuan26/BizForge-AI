"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import type { Villa } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

const VILLAS: Villa[] = [
  { id: "v1", name: "Villa Sương", pos: [1, -2], beds: 2, area: 96, view: "Hướng hồ, ban công gỗ" },
  { id: "v2", name: "Villa Thông", pos: [3, -1], beds: 3, area: 128, view: "Giữa rừng thông, bồn tắm ngoài trời" },
  { id: "v3", name: "Villa Đỉnh", pos: [4.5, -3.5], beds: 3, area: 142, view: "Trên đỉnh đồi, nhìn cả thung lũng" },
  { id: "v4", name: "Villa Mây", pos: [2, -5], beds: 4, area: 186, view: "Hai tầng, sân lửa riêng" },
  { id: "v5", name: "Villa Suối", pos: [-1, -3.5], beds: 2, area: 88, view: "Gần suối, lối đi bộ riêng" },
  { id: "v6", name: "Villa Hồ", pos: [-2, -1], beds: 1, area: 64, view: "Sát mép hồ, phù hợp cặp đôi" },
];
const FROM = { 1: 3200000, 2: 4800000, 3: 6900000, 4: 9800000 } as Record<number, number>;
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";

/** Wordmark that widens and loosens as the page scrolls (Bricolage Grotesque wdth/wght axes). */
function ScrollType({ text, still }: { text: string; still: boolean }) {
  const { scrollYProgress } = useScroll();
  const wdth = useTransform(scrollYProgress, [0, 0.18], [75, 100]), wght = useTransform(scrollYProgress, [0, 0.18], [700, 300]), ls = useTransform(scrollYProgress, [0, 0.18], ["-0.05em", "0.02em"]);
  const fvs = useTransform([wdth, wght] as never, ([a, b]: number[]) => `"wdth" ${a.toFixed(1)}, "wght" ${b.toFixed(0)}, "opsz" 96`);
  return <motion.h1 className="text-[clamp(4.2rem,17vw,17rem)] uppercase leading-[0.82] [font-family:var(--f-vl-d)]" style={still ? { fontVariationSettings: '"wdth" 90, "wght" 500, "opsz" 96' } : { fontVariationSettings: fvs, letterSpacing: ls }}>{text}</motion.h1>;
}

function Chapter({ id, n, kicker, title, children, dark = false }: { id: string; n: string; kicker: string; title: string; children: React.ReactNode; dark?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <section id={id} data-ch className="relative flex min-h-[120svh] items-end px-5 pb-[16vh] md:items-center md:px-12 md:pb-0">
      <motion.div initial={reduce ? false : { opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-25% 0px" }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className={`max-w-[30rem] rounded-[22px] p-6 backdrop-blur-md md:p-8 ${dark ? "bg-[#0F1620]/60 text-[#EEF0EA]" : "bg-[#F4EFE6]/88 text-[#1E2A22]"}`}>
        <p className={`text-[12px] uppercase tracking-[0.26em] ${dark ? "text-[#E3A857]" : "text-[#553C14]"}`}>{n} · {kicker}</p>
        <h2 className="mt-4 text-[clamp(2.1rem,4.4vw,3.8rem)] uppercase leading-[0.92] [font-family:var(--f-vl-d)] [font-variation-settings:'wdth'_85,'wght'_560]">{title}</h2>
        <div className={`mt-5 text-[16.5px] leading-relaxed ${dark ? "text-[#EEF0EA]/80" : "text-[#33402F]"}`}>{children}</div>
      </motion.div>
    </section>
  );
}

export function VanLinhPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion() ?? false;
  const progress = useRef(0);
  const [gl, setGl] = useState<boolean | null>(null), [lite, setLite] = useState(false), [curtain, setCurtain] = useState(true);
  const pinLayer = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState("v3"), [pins, setPins] = useState(false), [asked, setAsked] = useState(false);
  useEffect(() => {
    const c = document.createElement("canvas"); setGl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    setLite(matchMedia("(max-width: 768px)").matches || (navigator.hardwareConcurrency ?? 8) <= 4);
    const t = setTimeout(() => setCurtain(false), reduce ? 0 : 800); return () => clearTimeout(t);
  }, [reduce]);
  useEffect(() => { // scroll → progress (chapter i = i/(n-1)); hold while reading, travel in the last 55%
    const secs = [...document.querySelectorAll<HTMLElement>("[data-ch]")]; let raf = 0;
    const read = () => {
      const y = scrollY + innerHeight * 0.35, tops = secs.map((s) => s.offsetTop); let i = 0;
      while (i < tops.length - 1 && y >= tops[i + 1]) i++;
      const end = i < tops.length - 1 ? tops[i + 1] : document.documentElement.scrollHeight;
      const local = Math.min(1, Math.max(0, (y - tops[i]) / (end - tops[i]))), move = Math.max(0, (local - 0.45) / 0.55);
      progress.current = Math.min(1, (i + move) / (secs.length - 1)); setPins(i === 3); raf = 0;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); }; read();
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const v = VILLAS.find((x) => x.id === sel)!;

  return (
    <div className="relative bg-[#141B26] [font-family:var(--f-vl-s)]">
      <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-40 bg-[#1E2A22]" initial={{ clipPath: "circle(150% at 50% 50%)" }} animate={{ clipPath: curtain ? "circle(150% at 50% 50%)" : "circle(0% at 50% 50%)" }} transition={{ duration: reduce ? 0 : 1.3, ease: [0.76, 0, 0.24, 1] }} />
      <div className="fixed inset-0 z-0">
        {gl ? <Scene progress={progress} villas={VILLAS} selected={sel} onSelect={(id) => { setSel(id); setAsked(false); }} lite={lite} still={reduce} showPins={pins} pinLayer={pinLayer} /> : <div className="h-full w-full bg-[linear-gradient(#BFD4E2,#5E7A3A)]" />}
      </div>

      <div ref={pinLayer} className="pointer-events-none fixed inset-0 z-20" />
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 md:px-12">
        <a href={`/${lang}/concepts/van-linh`} className="rounded-full bg-[#F4EFE6]/80 px-4 py-2 text-[15px] uppercase tracking-[0.08em] text-[#1E2A22] backdrop-blur [font-family:var(--f-vl-d)] [font-variation-settings:'wdth'_80,'wght'_650]">Vân Lĩnh</a>
        <nav className="hidden gap-1 rounded-full bg-[#F4EFE6]/80 p-1 text-[13px] text-[#1E2A22] backdrop-blur md:flex">
          {[["#binh-minh", "Bình minh"], ["#quy-hoach", "Quy hoạch"], ["#chon-can", "Chọn căn"]].map(([h, t]) => <a key={h} href={h} className="rounded-full px-4 py-2 hover:bg-white">{t}</a>)}
        </nav>
        <a href="#chon-can" className="rounded-full bg-[#1E2A22] px-5 py-2.5 text-[13px] text-[#F4EFE6]">Đặt lịch tham quan</a>
      </header>

      <main className="relative z-10">
        <section data-ch className="flex min-h-[100svh] flex-col justify-end bg-[linear-gradient(transparent_35%,rgba(12,18,12,.55))] px-5 pb-[10vh] text-[#F4EFE6] [text-shadow:0_2px_30px_rgba(0,0,0,.35)] md:px-12">
          <p className="mb-4 text-[12px] uppercase tracking-[0.3em] text-[#F4EFE6]/85">Khu nghỉ dưỡng đồi thông · Lâm Đồng</p>
          <ScrollType text="Vân Lĩnh" still={reduce} />
          <p className="mt-6 max-w-[32rem] text-[18px] leading-relaxed text-[#F4EFE6]/90">Sáu căn villa gỗ rải trên một sườn đồi 18 ha. Cuộn để bay qua khu đất, từ lúc sương còn trên mặt hồ đến khi đèn các căn lên.</p>
        </section>

        <Chapter id="binh-minh" n="01" kicker="Bình minh" title="Sương tan trên mặt hồ lúc sáu giờ.">
          Lối đi bộ vòng hồ dài 1,2 km, nối các căn với nhà ăn chung. Buổi sáng có cà phê và bánh mì nướng bên bến thuyền.
        </Chapter>
        <Chapter id="quy-hoach" n="02" kicker="Quy hoạch" title="Giữ lại bảy phần mười rừng thông.">
          Các căn đặt theo đường đồng mức để không san đồi. Mỗi vạch trên bản đồ là 25 cm độ cao, vạch đậm là 1 m.
          <p className="mt-4 text-[13.5px] text-[#4A4436]">Địa hình, cây và nhà được dựng bằng code, minh hoạ cho bản mẫu; không phải bản đồ thật.</p>
        </Chapter>

        <section id="chon-can" data-ch className="relative min-h-[140svh] px-5 py-[12vh] md:px-12">
          <div className="mt-[46svh] max-w-[25rem] rounded-[22px] md:ml-auto bg-[#F4EFE6]/88 p-6 text-[#1E2A22] shadow-[0_30px_80px_-30px_rgba(10,20,10,.5)] backdrop-blur-xl md:sticky md:top-[14vh] md:mt-0 md:p-7">
            <p className="text-[12px] uppercase tracking-[0.26em] text-[#553C14]">03 · Chọn căn</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.2vw,2.8rem)] uppercase leading-[0.92] [font-family:var(--f-vl-d)] [font-variation-settings:'wdth'_85,'wght'_560]">Bấm một căn trên đồi</h2>
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Danh sách villa">
              {VILLAS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === sel} onClick={() => { setSel(x.id); setAsked(false); }}
                className={`rounded-full px-3.5 py-2 text-[13px] transition ${x.id === sel ? "bg-[#1E2A22] text-[#F4EFE6]" : "bg-white/70 hover:bg-white"}`}>{x.name}</button>)}
            </div>
            <motion.dl key={v.id} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 grid grid-cols-3 gap-3 border-t border-[#1E2A22]/15 pt-5">
              <div><dt className="text-[12px] text-[#5B5141]">Phòng ngủ</dt><dd className="mt-1 text-[26px] [font-family:var(--f-vl-d)]">{v.beds}</dd></div>
              <div><dt className="text-[12px] text-[#5B5141]">Diện tích</dt><dd className="mt-1 text-[26px] [font-family:var(--f-vl-d)]">{v.area} m²</dd></div>
              <div><dt className="text-[12px] text-[#5B5141]">Giá/đêm từ</dt><dd className="mt-1.5 text-[17px] font-medium">{vnd(FROM[v.beds])}</dd></div>
            </motion.dl>
            <p className="mt-3 text-[15px] text-[#33402F]">{v.view}</p>
            <button type="button" onClick={() => setAsked(true)} className="mt-6 w-full rounded-full bg-[#1E2A22] py-3.5 text-[15px] text-[#F4EFE6] hover:bg-[#2F4A2B]">Đặt lịch tham quan {v.name}</button>
            <p role="status" className="mt-3 min-h-5 text-[13px] text-[#5B5141]">{asked ? "Bản concept: chưa gửi yêu cầu đi đâu." : "Giá minh hoạ, thương hiệu hư cấu."}</p>
          </div>
        </section>

        <section data-ch className="flex min-h-[100svh] flex-col items-center justify-center px-5 text-center text-[#EEF0EA]">
          <h2 className="max-w-[14ch] text-[clamp(2.8rem,8vw,7.5rem)] uppercase leading-[0.86] [font-family:var(--f-vl-d)] [font-variation-settings:'wdth'_80,'wght'_600]">Khi đèn các căn lên</h2>
          <p className="mt-6 max-w-[30rem] text-[17px] leading-relaxed text-[#EEF0EA]/80">Không tivi, không karaoke. Bếp lửa, trời sao và tiếng thông. Nhận khách từ thứ Năm đến Chủ nhật.</p>
          <a href="#chon-can" className="mt-10 rounded-full bg-[#E3A857] px-8 py-4 text-[15px] font-medium text-[#141B26] hover:bg-[#F0BE76]">Chọn căn và ngày</a>
        </section>
      </main>
      <footer className="relative z-10 bg-[#141B26] px-5 py-10 text-[13px] text-[#EEF0EA]/60 md:px-12">
        Vân Lĩnh là thương hiệu hư cấu do BizForge dựng làm mẫu. Diện tích, giá và quy hoạch chỉ để minh hoạ. Cảnh 3D dựng bằng code (Three.js, React Three Fiber).
      </footer>
    </div>
  );
}
