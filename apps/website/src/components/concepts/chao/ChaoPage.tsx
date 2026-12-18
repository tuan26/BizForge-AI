"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-CREATOR-001 Chảo Nhỏ: a home-cooking creator. Video wall with code-drawn thumbnails, a media kit for brands
// (all figures marked as invented), sponsorship packages and a brand inquiry form.
const C = { bg: "#FFF6E9", ink: "#2B1B12", chili: "#C23C14", herb: "#3C7A4A", butter: "#FFD25E", mute: "#6A5547", line: "rgba(43,27,18,.14)" };
const vids = [
  { t: "Cơm chiên trứng muối 10 phút", d: "8:24", c: "#FFD25E", dish: "rice" }, { t: "Canh chua cá lóc kiểu má", d: "12:05", c: "#F59E7A", dish: "soup" },
  { t: "Bánh xèo chảo nhỏ, giòn cả ngày", d: "15:40", c: "#FBBF24", dish: "pancake" }, { t: "Thịt kho trứng cho người lười", d: "9:58", c: "#C2703D", dish: "stew" },
  { t: "Gỏi cuốn tôm, cuốn không rách", d: "7:12", c: "#A7D7A9", dish: "roll" }, { t: "Chè bắp nước cốt dừa", d: "6:30", c: "#FDE68A", dish: "soup" },
] as const;
const packs = [
  { k: "Một lần nhắc", d: "Sản phẩm xuất hiện tự nhiên trong một video nấu, 30–60 giây.", p: "Từ 8 triệu đ" },
  { k: "Video riêng", d: "Một món nấu quanh sản phẩm của bạn. Bạn duyệt kịch bản trước khi quay.", p: "Từ 25 triệu đ" },
  { k: "Chuỗi ba tập", d: "Ba video trong một tháng, kèm short và bài đăng cộng đồng.", p: "Từ 60 triệu đ" },
];

function Thumb({ dish, c }: { dish: string; c: string }) {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <rect width="160" height="90" fill={c} />
      <circle cx="80" cy="52" r="34" fill="#2B1B12" /><circle cx="80" cy="52" r="28" fill="#3E2A1E" /><rect x="112" y="48" width="44" height="8" rx="4" fill="#2B1B12" />
      {dish === "rice" && Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={64 + (i % 5) * 8} cy={42 + Math.floor(i / 5) * 9} rx="3.4" ry="2" fill={i % 4 ? "#FFF8E1" : "#FBBF24"} />)}
      {dish === "soup" && <><circle cx="80" cy="52" r="24" fill="#F97316" opacity=".75" /><circle cx="72" cy="46" r="5" fill="#86EFAC" /><circle cx="88" cy="58" r="4" fill="#FDE68A" /></>}
      {dish === "pancake" && <><path d="M56 52a24 24 0 0 1 48 0z" fill="#FBBF24" /><circle cx="70" cy="46" r="3" fill="#F87171" /><circle cx="86" cy="44" r="3" fill="#F87171" /></>}
      {dish === "stew" && <><circle cx="72" cy="50" r="8" fill="#FFF8E1" /><circle cx="72" cy="50" r="4" fill="#FBBF24" /><rect x="82" y="46" width="14" height="12" rx="3" fill="#9A3412" /></>}
      {dish === "roll" && <><rect x="58" y="42" width="44" height="10" rx="5" fill="#FFF8E1" opacity=".9" /><rect x="58" y="54" width="44" height="10" rx="5" fill="#FFF8E1" opacity=".9" /><circle cx="68" cy="47" r="2.6" fill="#FB7185" /></>}
      <path d="M140 14v18l14-9z" fill="#fff" opacity=".9" />
    </svg>
  );
}

export function ChaoPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [pack, setPack] = useState(1); const [sent, setSent] = useState(false);
  return (
    <div className="min-h-dvh [font-family:var(--f-cn-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/chao-nho`} className="text-[24px] font-extrabold [font-family:var(--f-cn-d)]" style={{ color: C.chili }}>Chảo Nhỏ</a>
        <nav aria-label="Chảo Nhỏ" className="flex gap-5 text-[15px] font-medium"><a href="#video" className="hover:underline">Video</a><a href="#nhan-hang" className="hover:underline">Nhãn hàng</a></nav>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-16 pt-8 md:grid-cols-[1.1fr_.9fr] md:px-8 md:pt-14">
          <div>
            <p className="inline-block -rotate-2 rounded-full px-4 py-1.5 text-[14px] font-semibold" style={{ background: C.butter }}>Mỗi thứ Năm, 19:00</p>
            <h1 className="mt-6 text-[clamp(2.8rem,7vw,6rem)] font-extrabold leading-[.95] [font-family:var(--f-cn-d)]">Nấu ngon<br />bằng <span style={{ color: C.chili }}>một cái chảo</span>.</h1>
            <p className="mt-6 max-w-[32rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Món nhà, nguyên liệu chợ, bếp chung cư. Không máy móc đắt tiền, không cắt cảnh khi lỡ tay.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#video" className="inline-flex min-h-12 items-center rounded-full px-6 text-[16px] font-semibold text-white" style={{ background: C.chili }}>Xem video mới</a><a href="#nhan-hang" className="inline-flex min-h-12 items-center rounded-full px-6 text-[16px] font-semibold" style={{ boxShadow: `inset 0 0 0 2px ${C.ink}` }}>Hợp tác nhãn hàng</a></div>
          </div>
          <motion.div className="relative mx-auto w-full max-w-[460px]" initial={reduce ? false : { rotate: -8, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}>
            <svg viewBox="0 0 400 300" role="img" aria-label="Hình minh hoạ chiếc chảo với trứng ốp la và rau thơm">
              <rect x="300" y="138" width="96" height="22" rx="11" fill={C.ink} />
              <circle cx="170" cy="150" r="140" fill={C.ink} /><circle cx="170" cy="150" r="120" fill="#4A3426" />
              <path d="M110 120c30-50 110-40 120 10s-40 80-90 70-60-40-30-80z" fill="#FFFBF0" /><circle cx="168" cy="140" r="30" fill={C.butter} />
              {[[100, 200], [230, 210], [240, 90], [90, 110]].map(([x, y], i) => <path key={i} d={`M${x} ${y}c10-14 26-14 30 0-10 10-22 10-30 0z`} fill={C.herb} />)}
              {!reduce && [0, 1, 2].map((i) => <motion.path key={i} d={`M${140 + i * 30} 20c-10 -14 10 -24 0 -38`} fill="none" stroke={C.mute} strokeWidth="4" strokeLinecap="round" animate={{ y: [0, -10, 0], opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 2.4, delay: i * 0.4, repeat: Infinity }} />)}
            </svg>
          </motion.div>
        </section>

        <section id="video" className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold [font-family:var(--f-cn-d)]">Video mới</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {vids.map((v, i) => (
              <li key={v.t}><a href="#video" className="group block">
                <div className="relative aspect-video overflow-hidden rounded-[18px] transition-transform duration-300 group-hover:-rotate-1 group-hover:scale-[1.02]" style={{ boxShadow: `0 0 0 2px ${C.ink}` }}><Thumb dish={v.dish} c={v.c} />
                  <span className="tnum absolute bottom-2 right-2 rounded-md px-1.5 py-0.5 text-[12px] font-semibold text-white" style={{ background: "rgba(0,0,0,.7)" }}>{v.d}</span>
                  {i === 0 && <span className="absolute left-2 top-2 rounded-full px-2.5 py-1 text-[12px] font-bold" style={{ background: C.butter }}>Mới</span>}</div>
                <h3 className="mt-3 text-[17px] font-semibold leading-snug">{v.t}<span className="sr-only"> (video minh hoạ)</span></h3>
              </a></li>))}
          </ul>
        </section>

        <section id="nhan-hang" className="px-5 py-16 md:px-8 md:py-24" style={{ background: C.ink, color: C.bg }}>
          <div className="mx-auto max-w-[1200px]">
            <p className="text-[14px] font-semibold uppercase tracking-[.14em]" style={{ color: C.butter }}>Media kit</p>
            <h2 className="mt-3 max-w-[18ch] text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-tight [font-family:var(--f-cn-d)]">Người xem Chảo Nhỏ nấu thật, mua thật.</h2>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] md:grid-cols-4" style={{ background: "rgba(255,246,233,.15)" }}>
              {[["Người theo dõi", "000K"], ["Lượt xem / video", "000K"], ["Nữ, 25–40 tuổi", "00%"], ["Xem đến cuối", "00%"]].map(([k, v]) => <div key={k} className="p-6" style={{ background: C.ink }}><dt className="text-[14px] opacity-75">{k}</dt><dd className="tnum mt-2 text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold [font-family:var(--f-cn-d)]" style={{ color: C.butter }}>{v}</dd></div>)}
            </dl>
            <p className="mt-3 text-[13px] opacity-70">Bản mẫu: ô số để trống có chủ ý. Website thật sẽ lấy số liệu từ kênh của chính bạn.</p>
            <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
              <div role="radiogroup" aria-label="Gói hợp tác" className="grid gap-3">
                {packs.map((x, i) => (
                  <button key={x.k} type="button" role="radio" aria-checked={pack === i} onClick={() => setPack(i)} className="flex flex-wrap items-baseline justify-between gap-3 rounded-[18px] p-5 text-left transition-colors" style={pack === i ? { background: C.butter, color: C.ink } : { boxShadow: "inset 0 0 0 1px rgba(255,246,233,.25)" }}>
                    <span className="max-w-[30rem]"><b className="text-[20px] font-extrabold [font-family:var(--f-cn-d)]">{x.k}</b><span className="mt-1 block text-[15px] opacity-80">{x.d}</span></span><span className="tnum text-[16px] font-semibold">{x.p}</span>
                  </button>))}
              </div>
              {sent ? <p role="status" className="self-start rounded-[18px] p-6 text-[17px]" style={{ background: C.bg, color: C.ink }}>Đã nhận đề nghị “{packs[pack].k}”. (Bản mẫu: chưa gửi đi đâu.)</p> : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4 rounded-[18px] p-6" style={{ background: C.bg, color: C.ink }}>
                  <p className="text-[15px]">Gói: <b>{packs[pack].k}</b></p>
                  <label className="block text-[14px] font-semibold">Nhãn hàng<input required className="mt-2 block h-12 w-full rounded-[12px] bg-white px-4 text-[16px] font-normal focus:outline-none focus:ring-2 focus:ring-[#C23C14]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                  <label className="block text-[14px] font-semibold">Email công việc<input required type="email" autoComplete="email" className="mt-2 block h-12 w-full rounded-[12px] bg-white px-4 text-[16px] font-normal focus:outline-none focus:ring-2 focus:ring-[#C23C14]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                  <label className="block text-[14px] font-semibold">Sản phẩm muốn giới thiệu<textarea rows={3} className="mt-2 block w-full rounded-[12px] bg-white p-4 text-[16px] font-normal focus:outline-none focus:ring-2 focus:ring-[#C23C14]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
                  <button className="min-h-12 w-full rounded-full text-[16px] font-semibold text-white" style={{ background: C.chili }}>Gửi đề nghị</button>
                </form>)}
            </div>
          </div>
        </section>
      </main>
      <footer className="px-5 pb-20 pt-8 text-center text-[13px]" style={{ color: C.mute }}>Chảo Nhỏ là kênh giả định trong bản mẫu của BizForge. Ảnh món ăn vẽ bằng code.</footer>
    </div>
  );
}
