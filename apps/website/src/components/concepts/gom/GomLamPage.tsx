"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { Pot, shapes, glazes } from "./Pot";

// Layout adapted from "Story" by HTML5 UP (html5up.net, CC BY 3.0): split banner, alternating spotlights, gallery, contact.
const C = { paper: "#F4EFE6", ink: "#22201C", lam: "#2C4A7A", ngoc: "#9DB8A0", nung: "#B5633A", mute: "#5C564C" };
type GlazeKey = keyof typeof glazes;
const items: { n: string; s: keyof typeof shapes; g: GlazeKey; p: string }[] = [
  { n: "Bình cổ cao", s: "binh", g: "lam", p: "680.000" }, { n: "Chén trà", s: "chen", g: "ngoc", p: "160.000" }, { n: "Lọ hoa thấp", s: "lo", g: "tro", p: "420.000" },
  { n: "Cốc men nâu", s: "coc", g: "nau", p: "220.000" }, { n: "Đĩa vành rộng", s: "dia", g: "trang", p: "260.000" }, { n: "Ấm bụng tròn", s: "am", g: "lam", p: "890.000" },
  { n: "Chén ăn cơm", s: "chen", g: "trang", p: "140.000" }, { n: "Bình hoa nhỏ", s: "binh", g: "ngoc", p: "390.000" }, { n: "Lọ men tro", s: "lo", g: "nau", p: "450.000" },
];
const glazeName: Record<GlazeKey, string> = { lam: "Men lam", ngoc: "Men ngọc", tro: "Men tro", nau: "Men nâu", trang: "Men trắng vẽ lam" };
const classes = [{ k: "Thử bàn xoay", t: "2 giờ · tự nặn 2 món", p: "450.000 đ/người" }, { k: "Vẽ men lam", t: "2,5 giờ · vẽ trên chén có sẵn", p: "380.000 đ/người" }, { k: "Khoá 4 buổi", t: "Mỗi tuần 1 buổi · từ đất đến nung", p: "2.200.000 đ/người" }];
const days = ["T7 21/12", "CN 22/12", "T7 28/12", "CN 29/12"];

function Spotlight({ flip, bg, children, art }: { flip?: boolean; bg: string; children: React.ReactNode; art: React.ReactNode }) {
  return (
    <section className={`flex flex-col ${flip ? "md:flex-row-reverse" : "md:flex-row"} border-t border-black/10`}>
      <div className="grid min-h-[300px] place-items-center md:min-h-[460px] md:w-[38%]" style={{ background: bg }}>{art}</div>
      <div className="flex flex-col justify-center px-6 py-14 md:w-[62%] md:px-20 md:py-20">{children}</div>
    </section>
  );
}

export function GomLamPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [glaze, setGlaze] = useState<GlazeKey | "all">("all");
  const [cls, setCls] = useState(classes[0].k); const [day, setDay] = useState(days[0]); const [seats, setSeats] = useState(2); const [sent, setSent] = useState(false);
  const shown = items.filter((i) => glaze === "all" || i.g === glaze);
  const btn = "inline-flex min-h-11 items-center rounded-full px-6 text-[15px] font-medium transition-colors";
  return (
    <div className="min-h-dvh [font-family:var(--f-gom-s)]" style={{ background: C.paper, color: C.ink }}>
      <main>
      {/* Banner: text left, art right (Story "banner style1 orient-left") */}
      <section className="flex flex-col md:min-h-[92dvh] md:flex-row">
        <div className="flex flex-col justify-between px-6 pb-10 pt-6 md:w-1/2 md:px-16 md:pb-16">
          <header className="flex items-center justify-between">
            <a href={`/${lang}/concepts/gom-lam`} className="text-[20px] [font-family:var(--f-gom-r)]">Gốm <i>Lam</i></a>
            <nav className="flex gap-5 text-[15px]" aria-label="Gốm Lam"><a href="#lop" className="underline-offset-4 hover:underline">Lớp nặn</a><a href="#cua-hang" className="underline-offset-4 hover:underline">Cửa hàng</a></nav>
          </header>
          <div className="py-10 md:py-14">
            <p className="text-[14px] tracking-[.08em]" style={{ color: C.lam }}>XƯỞNG GỐM NHỎ · NUNG CỦI</p>
            <h1 className="mt-5 max-w-[11ch] text-[clamp(2.8rem,6.2vw,5.4rem)] font-light leading-[1.02] tracking-[-0.02em] [font-family:var(--f-gom-r)]">Mỗi chiếc chén là <i>một buổi chiều</i>.</h1>
            <p className="mt-6 max-w-[32rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Chúng tôi làm gốm bằng tay, men lam pha từ tro và đá. Cuối tuần, xưởng mở cửa cho bạn ngồi vào bàn xoay.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#lop" className={btn} style={{ background: C.lam, color: "#fff" }}>Đặt lớp cuối tuần</a>
              <a href="#cua-hang" className={`${btn} ring-1 ring-black/20 hover:bg-black/5`}>Xem đồ gốm</a>
            </div>
          </div>
          <p className="text-[13px]" style={{ color: C.mute }}>Mở cửa thứ Bảy, Chủ nhật · 9:00 đến 17:00</p>
        </div>
        <div className="relative grid min-h-[340px] place-items-center overflow-hidden md:w-1/2" style={{ background: C.lam }}>
          <motion.div initial={reduce ? false : { y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} className="flex items-end gap-[2vw] px-6">
            <Pot profile={shapes.lo} g={glazes.trang} label="Lọ hoa men trắng vẽ lam" className="w-[22vw] max-w-[170px] min-w-[90px]" />
            <Pot profile={shapes.binh} g={glazes.ngoc} label="Bình cổ cao men ngọc" className="w-[30vw] max-w-[260px] min-w-[130px]" />
            <Pot profile={shapes.chen} g={glazes.tro} label="Chén men tro" className="mb-1 w-[16vw] max-w-[120px] min-w-[70px]" />
          </motion.div>
        </div>
      </section>

      <Spotlight bg={C.ngoc} art={<Pot profile={shapes.coc} g={glazes.nau} label="Cốc men nâu" className="w-[42%] max-w-[200px]" />}>
        <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-light leading-tight [font-family:var(--f-gom-r)]">Bàn xoay đầu tiên của bạn</h2>
        <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Hai giờ, một khối đất, một người thợ ngồi cạnh. Không cần biết trước gì. Món bạn nặn được tráng men và nung, ba tuần sau đến lấy.</p>
        <a href="#lop" className={`${btn} mt-7 w-fit ring-1 ring-black/20 hover:bg-black/5`}>Xem lịch lớp</a>
      </Spotlight>
      <Spotlight flip bg="#E7DCCB" art={<Pot profile={shapes.am} g={glazes.lam} label="Ấm bụng tròn men lam" className="w-[52%] max-w-[240px]" />}>
        <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-light leading-tight [font-family:var(--f-gom-r)]">Men lam, <i>nung củi</i></h2>
        <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Lò củi giữ lửa hai ngày. Tro bay bám vào men nên không món nào giống món nào. Vết loang là chữ ký của lò.</p>
      </Spotlight>
      <Spotlight bg={C.nung} art={<div className="flex flex-wrap items-end justify-center gap-4 px-4"><Pot profile={shapes.chen} g={glazes.trang} label="Chén men trắng vẽ lam" className="w-[110px] md:w-[150px]" /><Pot profile={shapes.chen} g={glazes.trang} label="Chén men trắng vẽ lam, chiếc thứ hai" className="w-[110px] md:w-[150px]" /><Pot profile={shapes.dia} g={glazes.lam} label="Đĩa men lam" className="w-[130px] md:w-[190px]" /></div>}>
        <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-light leading-tight [font-family:var(--f-gom-r)]">Bộ chén riêng cho quán</h2>
        <p className="mt-4 max-w-[36rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Quán trà, nhà hàng nhỏ: chọn dáng, chọn men, in dấu quán dưới đáy. Đặt từ 30 món, giao trong 6 tuần.</p>
        <a href="#lop" onClick={() => setCls("Đặt hàng cho quán")} className={`${btn} mt-7 w-fit ring-1 ring-black/20 hover:bg-black/5`}>Hỏi đặt hàng</a>
      </Spotlight>

      <section className="border-t border-black/10 px-6 py-20 text-center md:py-28">
        <p className="mx-auto max-w-[22ch] text-[clamp(1.8rem,3.6vw,3rem)] font-light leading-[1.15] [font-family:var(--f-gom-r)]">Chúng tôi không làm hai món giống hệt nhau. <i style={{ color: C.lam }}>Cũng không cố.</i></p>
      </section>

      {/* Gallery (Story "gallery style2"), with a glaze filter */}
      <section id="cua-hang" className="border-t border-black/10 px-6 py-20 md:px-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-light [font-family:var(--f-gom-r)]">Ra lò tuần này</h2>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo men">
              {(["all", ...Object.keys(glazeName)] as const).map((k) => (
                <button key={k} type="button" aria-pressed={glaze === k} onClick={() => setGlaze(k as GlazeKey | "all")}
                  className={`min-h-11 rounded-full px-4 text-[14px] ring-1 transition-colors ${glaze === k ? "text-white ring-transparent" : "ring-black/20 hover:bg-black/5"}`} style={glaze === k ? { background: C.ink } : undefined}>
                  {k === "all" ? "Tất cả" : glazeName[k as GlazeKey]}
                </button>
              ))}
            </div>
          </div>
          <ul className="mt-10 grid grid-cols-2 border-l border-t border-black/10 md:grid-cols-3">
            {shown.map((i) => (
              <li key={i.n + i.g} className="border-b border-r border-black/10 p-5 md:p-8">
                <div className="grid aspect-square place-items-center rounded-[2px]" style={{ background: "#EDE5D8" }}><Pot profile={shapes[i.s]} g={glazes[i.g]} label={`${i.n}, ${glazeName[i.g].toLowerCase()}`} className="w-[56%]" /></div>
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3"><h3 className="text-[16px] font-medium">{i.n}</h3><span className="text-[15px] tabular-nums">{i.p} đ</span></div>
                <p className="text-[14px]" style={{ color: C.mute }}>{glazeName[i.g]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact (Story "wrapper style1" form), reworked into a workshop booking */}
      <section id="lop" className="border-t border-black/10 px-6 py-20 md:px-16 md:py-24" style={{ background: "#ECE4D6" }}>
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.8rem)] font-light [font-family:var(--f-gom-r)]">Đặt lớp cuối tuần</h2>
            <p className="mt-4 max-w-[30rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Mỗi lớp tối đa 6 người. Giá đã gồm đất, men, nung và trà.</p>
          </div>
          {sent ? (
            <p role="status" className="self-start rounded-[4px] bg-white p-6 text-[17px]">Đã giữ chỗ: {cls}, {day}, {seats} người. (Bản mẫu: chưa gửi đi đâu.) Xưởng sẽ nhắn xác nhận.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-7">
              <fieldset><legend className="text-[14px] font-medium">Lớp</legend>
                <div className="mt-2 grid gap-2">{[...classes, { k: "Đặt hàng cho quán", t: "Từ 30 món · báo giá riêng", p: "" }].map((c) => (
                  <label key={c.k} className={`flex cursor-pointer items-center justify-between gap-4 rounded-[4px] px-4 py-3 ring-1 ${cls === c.k ? "bg-white ring-[#2C4A7A] ring-2" : "ring-black/15"}`}>
                    <span className="flex items-center gap-3"><input type="radio" name="lop" checked={cls === c.k} onChange={() => setCls(c.k)} className="accent-[#2C4A7A]" /><span><b className="font-medium">{c.k}</b><span className="block text-[14px]" style={{ color: C.mute }}>{c.t}</span></span></span>
                    <span className="text-[14px] tabular-nums">{c.p}</span>
                  </label>))}</div>
              </fieldset>
              <fieldset><legend className="text-[14px] font-medium">Ngày</legend>
                <div className="mt-2 flex flex-wrap gap-2">{days.map((d) => <button type="button" key={d} aria-pressed={d === day} onClick={() => setDay(d)} className={`min-h-11 rounded-full px-4 text-[14px] ring-1 ${d === day ? "text-white ring-transparent" : "ring-black/20"}`} style={d === day ? { background: C.lam } : undefined}>{d}</button>)}</div>
              </fieldset>
              <div className="flex flex-wrap items-end gap-6">
                <div><span className="text-[14px] font-medium" id="so-nguoi">Số người</span>
                  <div className="mt-2 flex items-center gap-3" aria-labelledby="so-nguoi">
                    <button type="button" aria-label="Bớt một người" onClick={() => setSeats(Math.max(1, seats - 1))} className="size-11 rounded-full ring-1 ring-black/20">−</button>
                    <output className="w-6 text-center text-[18px] tabular-nums">{seats}</output>
                    <button type="button" aria-label="Thêm một người" onClick={() => setSeats(Math.min(6, seats + 1))} className="size-11 rounded-full ring-1 ring-black/20">+</button>
                  </div></div>
                <label className="min-w-[14rem] flex-1 text-[14px] font-medium">Số điện thoại<input required inputMode="tel" className="mt-2 block h-11 w-full rounded-[4px] bg-white px-4 text-[16px] font-normal ring-1 ring-black/15 focus:outline-none focus:ring-2 focus:ring-[#2C4A7A]" /></label>
              </div>
              <button className={btn} style={{ background: C.lam, color: "#fff" }}>Giữ chỗ</button>
            </form>
          )}
        </div>
      </section>

      </main>
      <footer className="px-6 pb-20 pt-10 text-center text-[13px] md:px-16" style={{ color: C.mute }}>
        <p>Gốm Lam là xưởng gốm giả định trong bản mẫu của BizForge.</p>
        <p className="mt-1">Bố cục dựa trên <a className="underline" href="https://html5up.net/story" rel="noopener">Story</a> của HTML5 UP (CC BY 3.0). Hình gốm vẽ bằng code.</p>
      </footer>
    </div>
  );
}
