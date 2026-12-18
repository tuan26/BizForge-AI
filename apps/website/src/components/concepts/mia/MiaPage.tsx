"use client";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { Bottle } from "./Bottle";
import { FlavorTrack, MiaStory } from "./MiaStory";

type Flavor = { id: string; name: string; note: string; bg: string; ink: string; label: string; liquid: string; price: number };
const flavors: Flavor[] = [
  { id: "goc", name: "Nguyên bản", note: "Mía lau ép lạnh, không thêm đường", bg: "#C6F04F", ink: "#0E2A12", label: "#FFFFFF", liquid: "#E9F2B8", price: 25000 },
  { id: "tac", name: "Mía tắc", note: "Thêm tắc tươi, chua nhẹ", bg: "#FFD23F", ink: "#2A1A00", label: "#FF6A2B", liquid: "#F7E6A2", price: 28000 },
  { id: "dau", name: "Mía dâu tằm", note: "Dâu tằm Đà Lạt, màu hồng tự nhiên", bg: "#FF9EC0", ink: "#3A0A1F", label: "#FFFFFF", liquid: "#F6B7CC", price: 32000 },
];
const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
const ease = [0.16, 1, 0.3, 1] as const;

export function MiaPage({ lang }: { lang: string }) {
  const [f, setF] = useState(flavors[0]);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0); const rot = useSpring(useTransform(mx, [-1, 1], [-8, 8]), { stiffness: 120, damping: 14 });
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = flavors.reduce((s, x) => s + (cart[x.id] || 0) * x.price, 0);
  const add = (id: string, d = 1) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + d) }));

  return (
    <motion.div animate={{ backgroundColor: f.bg, color: f.ink }} transition={{ duration: reduce ? 0 : 0.6, ease }} className="min-h-dvh overflow-x-clip [font-family:var(--f-mia-s)]"
      onPointerMove={(e) => mx.set((e.clientX / innerWidth) * 2 - 1)}>
      <header className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-5 md:px-10">
        <a href={`/${lang}/concepts/mia-mia`} className="text-[22px] font-black lowercase tracking-[-0.04em] [font-family:var(--f-mia-d)]">mía mía</a>
        <nav className="hidden gap-8 text-[15px] font-bold md:flex"><a href="#vi">Các vị</a><a href="#quay">Quầy</a><a href="#dat">Đặt sỉ</a></nav>
        <button onClick={() => setOpen(true)} className="rounded-full px-5 py-2.5 text-[15px] font-extrabold ring-2 ring-current" aria-label={`Giỏ hàng, ${count} chai`}>Giỏ · {count}</button>
      </header>

      <section className="relative mx-auto max-w-[1500px] px-3 pb-10 md:px-6">
        <h1 aria-label="Mía Mía" className="select-none text-center text-[clamp(5.5rem,27vw,26rem)] font-black lowercase leading-[0.78] tracking-[-0.07em] [font-family:var(--f-mia-d)]">
          <span className="block">mía</span><span className="block">mía</span>
        </h1>
        <motion.div style={{ rotate: reduce ? 0 : rot }} className="pointer-events-none absolute left-1/2 top-[4%] w-[15vw] max-w-[300px] md:top-[6%] md:w-[22vw] md:min-w-[120px] -translate-x-1/2 drop-shadow-[0_40px_40px_rgba(0,0,0,.25)]">
          <AnimatePresence mode="popLayout">
            <motion.div key={f.id} initial={{ y: 60, opacity: 0, rotate: -10 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ y: -40, opacity: 0, rotate: 8 }} transition={{ duration: 0.6, ease }}>
              <Bottle label={f.label} ink={f.ink} liquid={f.liquid} className="w-full" />
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <div className="mt-16 flex flex-col items-center gap-6 md:mt-12 md:flex-row md:justify-between">
          <p className="max-w-[26rem] text-center text-[19px] font-bold leading-snug md:text-left">Nước mía ép lạnh mỗi sáng, đóng chai mang đi. Uống trong ngày, ngọt từ cây mía.</p>
          <div role="radiogroup" aria-label="Chọn vị" className="flex gap-2 rounded-full bg-white/40 p-1.5 backdrop-blur">
            {flavors.map((x) => (
              <button key={x.id} role="radio" aria-checked={x.id === f.id} onClick={() => setF(x)}
                className={`rounded-full px-4 py-2.5 text-[15px] font-extrabold transition-colors ${x.id === f.id ? "bg-current" : "hover:bg-white/50"}`}>
                <span style={x.id === f.id ? { color: f.bg } : undefined}>{x.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y-2 border-current py-4" aria-hidden>
        <div className="lab-marquee flex w-max gap-10 whitespace-nowrap text-[clamp(1.6rem,4vw,3rem)] font-black lowercase tracking-[-0.04em] [font-family:var(--f-mia-d)]">
          {Array.from({ length: 2 }).flatMap((_, k) => ["ép mỗi sáng", "✺", "uống trong ngày", "✺", "không thêm đường", "✺", "chai thuỷ tinh hoàn lại", "✺"].map((t, i) => <span key={`${k}${i}`}>{t}</span>))}
        </div>
      </div>

      <MiaStory f={f} reduce={!!reduce} />
      <FlavorTrack flavors={flavors} reduce={!!reduce} />

      <section id="vi" className="mx-auto max-w-[1500px] px-5 py-20 md:px-10 md:py-28">
        <h2 className="text-[clamp(2.4rem,6vw,5.5rem)] font-black lowercase leading-[0.9] tracking-[-0.06em] [font-family:var(--f-mia-d)]">ba vị, một cây mía.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {flavors.map((x, i) => (
            <motion.article key={x.id} whileHover={reduce ? undefined : { y: -8, rotate: i === 1 ? 1.5 : -1.5 }} transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="rounded-[28px] p-6" style={{ background: x.bg, color: x.ink, boxShadow: "0 0 0 2px currentColor" }}>
              <div className="mx-auto w-[42%]"><Bottle label={x.label} ink={x.ink} liquid={x.liquid} className="w-full" /></div>
              <h3 className="mt-6 text-[26px] font-black lowercase tracking-[-0.04em] [font-family:var(--f-mia-d)]">{x.name}</h3>
              <p className="mt-1 text-[16px] font-semibold">{x.note}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-[20px] font-black tabular-nums">{vnd(x.price)}</span>
                <div className="flex items-center gap-2">
                  {cart[x.id] ? <><button onClick={() => add(x.id, -1)} aria-label={`Bớt ${x.name}`} className="size-10 rounded-full text-[20px] font-black ring-2 ring-current">−</button><span className="w-6 text-center font-black tabular-nums">{cart[x.id]}</span></> : null}
                  <button onClick={() => add(x.id)} aria-label={`Thêm ${x.name}`} className="h-10 rounded-full bg-current px-4 font-black"><span style={{ color: x.bg }}>{cart[x.id] ? "+" : "Thêm"}</span></button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="quay" className="mx-auto grid max-w-[1500px] gap-10 px-5 pb-24 md:grid-cols-2 md:px-10">
        <div className="rounded-[28px] bg-current p-8 md:p-12"><div style={{ color: f.bg }}>
          <h2 className="text-[clamp(2rem,4.5vw,4rem)] font-black lowercase leading-[0.95] tracking-[-0.05em] [font-family:var(--f-mia-d)]">ghé quầy, lấy chai lạnh.</h2>
          <p className="mt-5 max-w-[28rem] text-[17px] font-semibold">Quầy mở 7:00 đến 19:00. Mang chai cũ đến đổi, giảm 2.000đ mỗi chai. (Địa điểm minh hoạ trong bản mẫu.)</p>
        </div></div>
        <div id="dat" className="rounded-[28px] p-8 ring-2 ring-current md:p-12">
          <h2 className="text-[clamp(2rem,4.5vw,4rem)] font-black lowercase leading-[0.95] tracking-[-0.05em] [font-family:var(--f-mia-d)]">đặt sỉ cho quán.</h2>
          <p className="mt-5 max-w-[28rem] text-[17px] font-semibold">Quán cà phê, văn phòng, sự kiện: nhận chai giao trong buổi sáng, đặt trước một ngày.</p>
          <a href="#" onClick={(e) => e.preventDefault()} className="mt-8 inline-block rounded-full bg-current px-6 py-3.5 text-[16px] font-black"><span style={{ color: f.bg }}>Nhắn Zalo đặt sỉ</span></a>
        </div>
      </section>
      <footer className="px-5 pb-16 text-center text-[14px] font-bold md:px-10">mía mía · bản mẫu concept, giá và địa điểm chỉ để minh hoạ</footer>

      <AnimatePresence>
        {open && (
          <motion.aside role="dialog" aria-label="Giỏ hàng" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.45, ease }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[420px] flex-col bg-white p-6 text-[#111] shadow-2xl" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
            <div className="flex items-center justify-between"><h2 className="text-[24px] font-black lowercase [font-family:var(--f-mia-d)]">giỏ của bạn</h2><button autoFocus onClick={() => setOpen(false)} className="rounded-full px-3 py-1.5 font-bold ring-1 ring-black/20">Đóng</button></div>
            <ul className="mt-6 flex-1 space-y-4">
              {count === 0 && <li className="text-[16px] text-neutral-600">Chưa có chai nào. Chọn vị ở mục “Các vị”.</li>}
              {flavors.filter((x) => cart[x.id]).map((x) => <li key={x.id} className="flex justify-between text-[16px] font-bold"><span>{x.name} × {cart[x.id]}</span><span className="tabular-nums">{vnd(cart[x.id] * x.price)}</span></li>)}
            </ul>
            <div className="border-t border-black/10 pt-4"><p className="flex justify-between text-[18px] font-black"><span>Tạm tính</span><span className="tabular-nums">{vnd(total)}</span></p>
              <button disabled={!count} className="mt-4 w-full rounded-full bg-[#111] py-3.5 font-black text-white disabled:opacity-40">Đặt giao (bản mẫu)</button></div>
          </motion.aside>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
