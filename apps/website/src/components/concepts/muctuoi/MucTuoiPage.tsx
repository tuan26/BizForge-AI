"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-PRINT-001 Mực Tươi: a quick-print shop. Pick a product, quantity, paper and finish; the quote updates per piece and
// in total, and a name card drawn in code previews the customer's own text and colour, front and back. Prices are invented.
const C = { bg: "#FFFFFF", ink: "#111111", m: "#D1006F", c: "#00A0D2", y: "#FFD400", mute: "#5C5C5C", line: "rgba(17,17,17,.14)", soft: "#F4F4F4" };
const products = [
  { k: "Danh thiếp", u: "danh thiếp", s: "9 × 5,4 cm", qty: [100, 200, 500, 1000], unit: [900, 600, 380, 260] },
  { k: "Tờ rơi A5", u: "tờ rơi A5", s: "14,8 × 21 cm", qty: [100, 500, 1000, 3000], unit: [2500, 1100, 750, 520] },
  { k: "Sticker tròn", u: "sticker tròn", s: "Ø 5 cm, cắt sẵn", qty: [100, 300, 1000, 2000], unit: [1500, 900, 480, 360] },
];
const papers = [{ k: "Couche 300", f: 1 }, { k: "Kraft", f: 1.15 }, { k: "Mỹ thuật vân", f: 1.4 }];
const finishes = [{ k: "Không cán", f: 0 }, { k: "Cán mờ", f: 120 }, { k: "Ép kim một mặt", f: 450 }];
const inks = [C.m, C.c, "#111111", "#2F7A3B"];
const inkNames = ["Hồng sen", "Xanh lơ", "Đen", "Xanh lá"];

const DAY = [["08:00", "Mở cửa nhận file", "Qua Zalo, email hoặc USB tại quầy."], ["11:00", "Chốt file buổi sáng", "Tiệm gửi bản duyệt, bạn xác nhận."], ["13:00", "Lên máy in", "In thử một tờ, so màu với bản duyệt."], ["15:30", "Cán, cắt, đóng gói", "Cắt theo lề, đếm đủ số lượng."], ["17:00", "Nhận hàng", "Lấy tại tiệm hoặc gọi xe giao."]];
const SPEC = [["Hệ màu", "CMYK, tiệm tự chuyển nếu file là RGB"], ["Lề an toàn", "2 mm mỗi cạnh, chữ cách mép 3 mm"], ["Định dạng", "PDF, AI, PNG, JPG"], ["Khổ lớn nhất", "A3+ (32 × 47 cm)"], ["Bản duyệt", "Gửi trước khi in, in khi bạn đồng ý"]];
const grain = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";
const laid = "repeating-linear-gradient(0deg, rgba(0,0,0,.05) 0 1px, transparent 1px 5px)";
const PAPER = [
  { k: "Couche 300", gsm: "300 gsm", d: "Mặt láng, màu lên rực. Hợp danh thiếp, tờ rơi khuyến mãi.", bg: "linear-gradient(135deg,#E9EEF2,#C9D3DB)", card: "linear-gradient(120deg,#FFFFFF 40%,#EEF3F7 55%,#FFFFFF 70%)", tex: "none", inkc: "#D1006F" },
  { k: "Kraft", gsm: "350 gsm", d: "Giấy nâu tự nhiên, hợp quán cà phê, đồ thủ công, thẻ treo.", bg: "#E7D9C1", card: "#B88A5A", tex: grain, inkc: "#111111" },
  { k: "Mỹ thuật vân", gsm: "300 gsm", d: "Có vân sờ được, chữ in sắc nét. Hợp spa, studio, quà tặng.", bg: "#F1EEE6", card: "#FBF9F3", tex: `${laid}, ${grain}`, inkc: "#2F7A3B" },
];

const Crop = ({ className }: { className: string }) => <span aria-hidden className={`absolute size-5 ${className}`} style={{ borderColor: C.ink }} />;
function Press({ reduce }: { reduce: boolean }) {
  const m = (d: number) => (reduce ? {} : { initial: { y: 40, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { delay: d, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } });
  return (
    <div className="relative aspect-[5/4] overflow-hidden rounded-[4px]" style={{ background: C.soft }}>
      <div aria-hidden className="absolute inset-0" style={{ backgroundImage: grain }} />
      <Crop className="left-4 top-4 border-l border-t" /><Crop className="right-4 top-4 border-r border-t" /><Crop className="bottom-4 left-4 border-b border-l" /><Crop className="bottom-4 right-4 border-b border-r" />
      <svg aria-hidden viewBox="0 0 40 40" className="absolute right-8 top-8 size-8"><circle cx="20" cy="20" r="11" fill="none" stroke={C.ink} /><path d="M20 2v36M2 20h36" stroke={C.ink} /></svg>
      <motion.div {...m(0.1)} className="absolute left-[8%] top-[10%] w-[44%] rotate-[-5deg] rounded-[3px] bg-white p-[4%] shadow-[0_30px_50px_-20px_rgba(0,0,0,.4)]" style={{ aspectRatio: "148/210" }}>
        <div className="h-[46%] rounded-[2px]" style={{ background: `linear-gradient(135deg, ${C.m}, ${C.y})` }} />
        <b className="mt-[8%] block text-[clamp(1rem,2.4vw,1.8rem)] font-black uppercase leading-[.95] [font-family:var(--f-mt-d)]">Khai trương<br />giảm 20%</b>
        <span className="mt-[6%] block h-1.5 w-3/4 rounded-full bg-black/15" /><span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-black/15" />
      </motion.div>
      <motion.div {...m(0.3)} className="absolute right-[8%] top-[30%] w-[46%] rotate-[4deg]">
        {[2, 1, 0].map((k) => <div key={k} className="absolute inset-0 rounded-[3px] bg-white shadow-[0_6px_14px_-8px_rgba(0,0,0,.35)]" style={{ transform: `translate(${k * 5}px, ${k * 5}px)`, aspectRatio: "90/54" }} />)}
        <div className="relative flex flex-col justify-between rounded-[3px] bg-white p-[7%] shadow-[0_20px_30px_-16px_rgba(0,0,0,.4)]" style={{ aspectRatio: "90/54" }}>
          <span className="text-[clamp(.7rem,1.4vw,1rem)] font-black uppercase [font-family:var(--f-mt-d)]" style={{ color: C.m }}>Tiệm của bạn</span>
          <span><b className="block text-[clamp(.8rem,1.6vw,1.1rem)] leading-tight">Nguyễn An</b><span className="text-[clamp(.6rem,1.1vw,.8rem)]" style={{ color: C.mute }}>Chủ tiệm</span></span>
        </div>
      </motion.div>
      <motion.div {...m(0.5)} className="absolute bottom-[9%] left-[40%] grid aspect-square w-[22%] rotate-[-12deg] place-items-center rounded-full shadow-[0_16px_26px_-12px_rgba(0,0,0,.45)]" style={{ background: C.c }}>
        <span className="text-center text-[clamp(.7rem,1.5vw,1.1rem)] font-black uppercase leading-[.95] text-white [font-family:var(--f-mt-d)]">Cảm ơn<br />bạn!</span>
      </motion.div>
      <div aria-hidden className="absolute bottom-5 right-5 flex">{[C.c, C.m, C.y, C.ink].map((c, i) => <span key={c} className="size-5" style={{ background: c, opacity: 1 - i * 0 }} />)}</div>
    </div>
  );
}
const vnd = (n: number) => `${Math.round(n).toLocaleString("vi-VN")} đ`;

export function MucTuoiPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [p, setP] = useState(0); const [q, setQ] = useState(1); const [pa, setPa] = useState(0); const [fi, setFi] = useState(1);
  const [name, setName] = useState("Nguyễn An"); const [role, setRole] = useState("Chủ tiệm"); const [ink, setInk] = useState(0); const [back, setBack] = useState(false); const [sent, setSent] = useState(false);
  const pr = products[p]; const per = pr.unit[q] * papers[pa].f + (p === 0 ? finishes[fi].f : finishes[fi].f * 1.5);
  const total = per * pr.qty[q];
  const sel = (on: boolean) => (on ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` });
  return (
    <div className="min-h-dvh [font-family:var(--f-mt-s)]" style={{ background: C.bg, color: C.ink }}>
      <div className="flex h-2" aria-hidden><span className="flex-1" style={{ background: C.c }} /><span className="flex-1" style={{ background: C.m }} /><span className="flex-1" style={{ background: C.y }} /><span className="flex-1" style={{ background: C.ink }} /></div>
      <header className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/muc-tuoi`} className="text-[30px] font-black uppercase leading-none [font-family:var(--f-mt-d)]">Mực<span style={{ color: C.m }}>Tươi</span></a>
        <nav aria-label="Mực Tươi" className="flex gap-6 text-[15px] font-medium"><a href="#bao-gia" className="hover:underline">Báo giá</a><a href="#gui-file" className="hover:underline">Gửi file</a></nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1240px] items-end gap-10 px-5 pb-16 pt-6 md:px-8 md:pt-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-[clamp(3.6rem,10vw,9rem)] font-black uppercase leading-[.98] [font-family:var(--f-mt-d)]">In sáng,<br /><span style={{ color: C.m }}>lấy chiều.</span></h1>
            <p className="mt-6 max-w-[46ch] text-[18px] leading-relaxed" style={{ color: C.mute }}>Gửi file trước 11 giờ, chiều có hàng. Bảng giá công khai, tính ngay trên trang, không phải chờ báo giá.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#bao-gia" className="min-h-12 rounded-[4px] px-6 py-3 text-[16px] font-bold uppercase text-white" style={{ background: C.ink }}>Tính giá ngay</a><a href="#gui-file" className="min-h-12 rounded-[4px] px-6 py-3 text-[16px] font-bold uppercase" style={{ boxShadow: `inset 0 0 0 2px ${C.ink}` }}>Gửi file</a></div>
          </div>
          <figure>
            <Press reduce={!!reduce} />
            <figcaption className="mt-3 flex justify-between text-[13px]" style={{ color: C.mute }}><span>Hình 01 · Danh thiếp, tờ rơi A5, sticker tròn</span><span>Minh hoạ vẽ bằng code</span></figcaption>
          </figure>
        </section>

        <section aria-labelledby="ngay-h" className="border-y-4 px-5 py-14 md:px-8" style={{ borderColor: C.ink }}>
          <div className="mx-auto max-w-[1240px]">
            <h2 id="ngay-h" className="text-[clamp(2.4rem,5vw,4rem)] font-black uppercase leading-none [font-family:var(--f-mt-d)]">Một ngày ở xưởng</h2>
            <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
              {DAY.map(([h, t, d], i) => (
                <li key={h} className="border-t-2 pt-4" style={{ borderColor: [C.c, C.m, C.y, C.ink, C.m][i] }}>
                  <span className="tnum block text-[clamp(2.6rem,4.4vw,3.6rem)] font-black leading-none [font-family:var(--f-mt-d)]">{h}</span>
                  <b className="mt-3 block text-[17px]">{t}</b><p className="mt-1 text-[15px] leading-relaxed" style={{ color: C.mute }}>{d}</p>
                </li>))}
            </ol>
          </div>
        </section>

        <section id="bao-gia" className="px-5 py-14 md:px-8" style={{ background: C.soft }}>
          <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="min-w-0 space-y-7">
              <h2 className="text-[clamp(2.4rem,5vw,4rem)] font-black uppercase leading-none [font-family:var(--f-mt-d)]">Tính giá</h2>
              <div role="group" aria-label="Sản phẩm" className="grid grid-cols-3 gap-2">{products.map((x, i) => <button key={x.k} type="button" aria-pressed={p === i} onClick={() => { setP(i); setQ(1); }} className="min-h-16 rounded-[4px] bg-white p-2 text-[15px]" style={sel(p === i)}><b className="block">{x.k}</b><span className="text-[13px] opacity-80">{x.s}</span></button>)}</div>
              <div role="group" aria-label="Số lượng" className="grid grid-cols-4 gap-2">{pr.qty.map((n, i) => <button key={n} type="button" aria-pressed={q === i} onClick={() => setQ(i)} className="tnum min-h-12 rounded-[4px] bg-white text-[16px] font-semibold" style={sel(q === i)}>{n.toLocaleString("vi-VN")}</button>)}</div>
              <div role="group" aria-label="Giấy" className="flex flex-wrap gap-2">{papers.map((x, i) => <button key={x.k} type="button" aria-pressed={pa === i} onClick={() => setPa(i)} className="min-h-11 rounded-full bg-white px-4 text-[15px]" style={sel(pa === i)}>{x.k}</button>)}</div>
              <div role="group" aria-label="Hoàn thiện" className="flex flex-wrap gap-2">{finishes.map((x, i) => <button key={x.k} type="button" aria-pressed={fi === i} onClick={() => setFi(i)} className="min-h-11 rounded-full bg-white px-4 text-[15px]" style={sel(fi === i)}>{x.k}</button>)}</div>
              <div className="flex flex-wrap items-end justify-between gap-3 border-t-4 pt-4" style={{ borderColor: C.ink }} aria-live="polite">
                <span className="text-[15px]" style={{ color: C.mute }}>{pr.qty[q].toLocaleString("vi-VN")} {pr.u} · <span className="tnum">{vnd(per)}</span>/cái</span>
                <b className="tnum text-[clamp(2.2rem,4vw,3.2rem)] font-black leading-none [font-family:var(--f-mt-d)]">{vnd(total)}</b>
              </div>
            </div>

            <div className="min-w-0">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-[14px] font-medium">Tên trên thiệp<input value={name} maxLength={28} onChange={(e) => setName(e.target.value)} className="mt-1.5 block h-12 w-full rounded-[4px] border border-black/25 bg-white px-3 text-[16px]" /></label>
                <label className="text-[14px] font-medium">Chức danh<input value={role} maxLength={28} onChange={(e) => setRole(e.target.value)} className="mt-1.5 block h-12 w-full rounded-[4px] border border-black/25 bg-white px-3 text-[16px]" /></label>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[14px] font-medium">Màu mực</span>
                {inks.map((c, i) => <button key={c} type="button" aria-pressed={ink === i} aria-label={inkNames[i]} onClick={() => setInk(i)} className="grid size-11 place-items-center rounded-full"><span className="size-7 rounded-full" style={{ background: c, boxShadow: ink === i ? `0 0 0 3px #fff, 0 0 0 5px ${C.ink}` : undefined }} /></button>)}
                <button type="button" aria-pressed={back} onClick={() => setBack(!back)} className="ml-auto min-h-11 rounded-full bg-white px-4 text-[15px]" style={sel(back)}>{back ? "Xem mặt trước" : "Lật mặt sau"}</button>
              </div>
              <div className="mt-6 [perspective:1200px]">
                <motion.div animate={{ rotateY: back ? 180 : 0 }} transition={reduce ? { duration: 0 } : { duration: 0.6 }} className="relative mx-auto aspect-[90/54] w-full max-w-[460px] [transform-style:preserve-3d]">
                  <div className="absolute inset-0 flex flex-col justify-between rounded-[6px] bg-white p-[6%] shadow-[0_20px_40px_-16px_rgba(0,0,0,.35)] [backface-visibility:hidden]" aria-hidden={back}>
                    <span className="text-[clamp(1rem,2.4vw,1.3rem)] font-black uppercase [font-family:var(--f-mt-d)]" style={{ color: inks[ink] }}>Tiệm của bạn</span>
                    <span><b className="block text-[clamp(1.2rem,3vw,1.7rem)] leading-tight">{name || "Tên"}</b><span className="text-[clamp(.8rem,1.8vw,1rem)]" style={{ color: C.mute }}>{role || "Chức danh"}</span></span>
                    <span className="tnum text-[clamp(.75rem,1.6vw,.9rem)]" style={{ color: C.mute }}>0000 000 000 · ten@tiem.vn</span>
                  </div>
                  <div className="absolute inset-0 grid place-items-center rounded-[6px] [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ background: inks[ink] }} aria-hidden={!back}>
                    <span className="text-[clamp(2rem,6vw,3.4rem)] font-black uppercase text-white [font-family:var(--f-mt-d)]">Tiệm của bạn</span>
                  </div>
                </motion.div>
              </div>
              <p className="mt-4 text-center text-[13px]" style={{ color: C.mute }}>Xem trước minh hoạ. Bản in thật theo file bạn gửi, tiệm gửi bản duyệt trước khi in.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="giay-h" className="mx-auto max-w-[1240px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4"><h2 id="giay-h" className="text-[clamp(2.4rem,5vw,4rem)] font-black uppercase leading-none [font-family:var(--f-mt-d)]">Ba loại giấy</h2><p className="max-w-[40ch] text-[15px]" style={{ color: C.mute }}>Sờ mẫu tại tiệm trước khi in. Ảnh dưới là minh hoạ chất giấy, không phải ảnh chụp.</p></div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PAPER.map((x, i) => (
              <figure key={x.k}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[4px]" style={{ background: x.bg }}>
                  <div aria-hidden className="absolute inset-0" style={{ backgroundImage: x.tex, opacity: 0.9 }} />
                  <div aria-hidden className="absolute left-[14%] top-[16%] w-[62%] rotate-[-6deg] rounded-[3px] p-[6%] shadow-[0_24px_40px_-18px_rgba(0,0,0,.45)]" style={{ background: x.card, backgroundImage: x.tex }}>
                    <span className="block text-[clamp(1rem,1.6vw,1.3rem)] font-black uppercase [font-family:var(--f-mt-d)]" style={{ color: x.inkc }}>Tiệm của bạn</span>
                    <span className="mt-[18%] block h-2 w-2/3 rounded-full" style={{ background: x.inkc, opacity: 0.35 }} /><span className="mt-2 block h-2 w-1/2 rounded-full" style={{ background: x.inkc, opacity: 0.25 }} />
                  </div>
                  <span className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1 text-[13px] font-bold">{x.gsm}</span>
                </div>
                <figcaption className="mt-4"><span className="text-[13px] tnum" style={{ color: C.mute }}>0{i + 1}</span><b className="ml-3 text-[20px]">{x.k}</b><p className="mt-1 text-[15px] leading-relaxed" style={{ color: C.mute }}>{x.d}</p></figcaption>
              </figure>))}
          </div>
        </section>

        <section aria-labelledby="ts-h" className="px-5 py-16 text-white md:px-8 md:py-24" style={{ background: C.ink }}>
          <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[1fr_1.4fr]">
            <div><h2 id="ts-h" className="text-[clamp(2.4rem,5vw,4rem)] font-black uppercase leading-none [font-family:var(--f-mt-d)]">Thông số file</h2><p className="mt-6 text-[clamp(5rem,12vw,9rem)] font-black leading-none [font-family:var(--f-mt-d)]" style={{ color: C.y }}>300<span className="ml-2 text-[20px] text-white">dpi</span></p><p className="mt-2 text-[15px] text-white/70">Độ phân giải tối thiểu cho ảnh trong file in.</p></div>
            <dl className="self-end">{SPEC.map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-white/20 py-4 text-[16px]"><dt className="text-white/65">{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </section>

        <section id="gui-file" className="mx-auto max-w-[1240px] px-5 pb-24 pt-14 md:px-8">
          <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
            <div>
              <h2 className="text-[clamp(2.4rem,5vw,4rem)] font-black uppercase leading-none [font-family:var(--f-mt-d)]">Gửi file</h2>
              <ul className="mt-5 space-y-2 text-[16px]">{["PDF, AI hoặc ảnh 300 dpi", "Chừa lề 2 mm mỗi cạnh", "Chưa có file? Tiệm dàn trang giúp, miễn phí cho danh thiếp"].map((t) => <li key={t} className="flex gap-2"><span aria-hidden style={{ color: C.m }}>■</span>{t}</li>)}</ul>
            </div>
            {sent ? <p role="status" className="self-start rounded-[4px] p-5 text-[16px]" style={{ background: C.y }}>Đã nhận đơn. (Bản mẫu: chưa gửi đi đâu.) Tiệm sẽ gửi bản duyệt qua Zalo.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-3 self-start">
                <label className="text-[14px] font-medium">Số điện thoại hoặc Zalo<input required inputMode="tel" className="mt-1.5 block h-12 w-full rounded-[4px] border border-black/25 px-3 text-[16px]" /></label>
                <label className="text-[14px] font-medium">Ghi chú<textarea rows={2} className="mt-1.5 block w-full rounded-[4px] border border-black/25 p-3 text-[16px]" defaultValue={`${pr.qty[q]} ${pr.u}, ${papers[pa].k}, ${finishes[fi].k.toLowerCase()}`} key={`${p}${q}${pa}${fi}`} /></label>
                <button className="min-h-12 rounded-[4px] text-[17px] font-bold uppercase text-white" style={{ background: C.m }}>Đặt in · {vnd(total)}</button>
              </form>)}
          </div>
        </section>
      </main>
      <footer className="overflow-hidden border-t-4 px-5 pb-24 pt-10 md:px-8" style={{ borderColor: C.ink }}>
        <p aria-hidden className="mx-auto max-w-[1240px] text-[clamp(4.2rem,17vw,15rem)] font-black uppercase leading-[.86] [font-family:var(--f-mt-d)]">Mực<span style={{ color: C.m }}>Tươi</span></p>
        <div className="mx-auto mt-6 flex max-w-[1240px] flex-wrap justify-between gap-3 text-[13px]" style={{ color: C.mute }}><span>Mực Tươi là xưởng in giả định trong bản mẫu của BizForge. Giá, giấy và thời gian đều hư cấu.</span><span className="flex gap-1" aria-hidden>{[C.c, C.m, C.y, C.ink].map((c) => <i key={c} className="size-3" style={{ background: c }} />)}</span></div>
      </footer>
    </div>
  );
}
