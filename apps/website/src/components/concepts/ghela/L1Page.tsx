"use client";
/** Ghế Lá · L1 Premium Design: same content as Starter, told as an editorial catalogue (art direction, type, photography, detail). */
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { BRAND, NOTE, Pic, vnd, type PicName } from "./Pic";

const caps = "text-[11px] font-semibold uppercase tracking-[0.28em]";
const field = "mt-2 w-full border-b border-[#1E2A22]/30 bg-transparent py-3 text-[17px] focus:border-[#1E2A22] focus:outline-none";

function Fig({ name, alt, n, cap, className = "", img = "" }: { name: PicName; alt: string; n: string; cap: string; className?: string; img?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.figure className={className} initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
      <Pic name={name} alt={alt} sizes="(min-width: 768px) 60vw, 100vw" className={`w-full object-cover ${img}`} />
      <figcaption className="mt-3 flex gap-3 text-[13px] text-[#5A665D]"><span className="tabular-nums text-[#8A4526]">{n}</span>{cap}</figcaption>
    </motion.figure>
  );
}

export function L1Page({ lang }: { lang: string }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="bg-[#F1ECE3] text-[#1E2A22] [font-family:var(--f-ge-s)]">
      <header className="absolute inset-x-0 top-0 z-20 grid grid-cols-3 items-center px-5 py-5 text-[#F6F2EB] md:px-10">
        <nav className={`${caps} hidden gap-7 md:flex`}><a href="#bo-suu-tap">Bộ sưu tập</a><a href="#xuong">Xưởng</a></nav>
        <a href={`/${lang}/concepts/ghe-la/l1`} className="col-start-2 justify-self-center text-[26px] italic [font-family:var(--f-ge-r)]">Ghế Lá</a>
        <a href="#hen" className={`${caps} justify-self-end border-b border-current pb-1`}>Đặt hẹn</a>
      </header>

      <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#2A2520]">
        <Pic name="r-1" alt="Phòng khách lúc 07:15, nắng qua khung cửa rơi lên Ghế Lá N°1" priority className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,18,15,.35)_0%,rgba(20,18,15,0)_30%,rgba(20,18,15,0)_50%,rgba(20,18,15,.7)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 grid gap-6 px-5 pb-10 text-[#F6F2EB] md:grid-cols-12 md:px-10 md:pb-14">
          <div className="md:col-span-9">
            <p className={caps}>N°1 — Ghế thư giãn</p>
            <h1 className="mt-4 text-[clamp(3.6rem,10vw,10rem)] leading-[0.86] tracking-[-0.045em] [font-family:var(--f-ge-r)]">Ngồi lâu,<br /><i>vẫn nhẹ.</i></h1>
          </div>
          <p className="self-end text-[13px] text-[#F6F2EB]/80 md:col-span-3 md:text-right">Hình 01 · Phòng khách, 07:15</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-8 px-5 py-24 md:grid-cols-12 md:px-10 md:py-36">
        <p className={`${caps} text-[#8A4526] md:col-span-3`}>Lời mở</p>
        <p className="text-[clamp(1.7rem,3vw,2.9rem)] leading-[1.18] tracking-[-0.02em] [font-family:var(--f-ge-r)] md:col-span-8">Chúng tôi chỉ làm một chiếc ghế, và làm nó thật chậm. Một dải gỗ uốn từ chân lên tay, hai tấm đệm may viền, <i>đủ để ngồi đọc hết một cuốn sách</i>.</p>
      </section>

      <section id="bo-suu-tap" className="mx-auto grid max-w-[1440px] gap-10 px-5 md:grid-cols-12 md:px-10">
        <Fig className="md:col-span-7" name="s-arm" alt="Tay vịn óc chó dẹt như mái chèo" n="02" cap="Tay vịn dẹt như mái chèo, đủ rộng cho một tách trà." img="aspect-[4/3]" />
        <Fig className="md:col-span-4 md:col-start-9 md:mt-40" name="s-pipe" alt="Viền may trên đệm vải lá non" n="03" cap="Viền may tay giữ form góc đệm." img="aspect-[3/4]" />
      </section>

      <section className="mt-24 bg-[#1E2A22] text-[#EDE7DC] md:mt-36">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <p className={`${caps} text-[#D9A27E]`}>Thông số</p>
            <p className="mt-6 text-[clamp(5rem,12vw,11rem)] leading-[0.8] tracking-[-0.05em] [font-family:var(--f-ge-r)]">21<span className="text-[0.3em] italic tracking-normal"> ngày</span></p>
            <p className="mt-4 max-w-[22rem] text-[16px] text-[#EDE7DC]/75">Từ lúc chọn gỗ tới lúc ghế được đặt vào phòng khách của bạn.</p>
          </div>
          <dl className="md:col-span-6 md:col-start-7">
            {[["Kích thước", "Rộng 78 · Sâu 80 · Cao 94 cm · Mặt ngồi 46 cm"], ["Khung", "Sồi tự nhiên hoặc óc chó, uốn hơi nước, ghép mộng"], ["Đệm", "Mút D40, lò xo túi, năm đai chun"], ["Vải", "Bouclé hoặc bố dày, khoá kéo ẩn, giặt được"], ["Bảo hành", "5 năm khung và đệm"], ["Giá", `từ ${vnd(BRAND.price)} · Đôn ${vnd(BRAND.ottoman)}`]].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-t border-[#EDE7DC]/20 py-4 text-[16px]"><dt className="text-[#D9A27E]">{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex items-end justify-between gap-6"><h2 className="text-[clamp(2.4rem,5vw,4.6rem)] leading-none tracking-[-0.035em] [font-family:var(--f-ge-r)]">Bảng màu <i>bốn mùa</i></h2><p className={`${caps} hidden text-[#8A4526] md:block`}>Hình 04–07</p></div>
        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {BRAND.fabrics.map((x, i) => (
            <figure key={x.k}><Pic name={`s-front-${x.k}` as PicName} alt={`Ghế Lá N°1 màu ${x.n}`} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[4/5] w-full object-cover" />
              <figcaption className="mt-3 flex items-baseline justify-between border-t border-[#1E2A22]/20 pt-3"><span className="text-[18px] italic [font-family:var(--f-ge-r)]">{x.n}</span><span className="text-[12px] tabular-nums text-[#5A665D]">BL-0{i + 1}</span></figcaption></figure>))}
        </div>
      </section>

      <section id="xuong" className="mx-auto grid max-w-[1440px] gap-12 border-t border-[#1E2A22]/15 px-5 py-24 md:grid-cols-12 md:px-10">
        <h2 className="text-[clamp(2.2rem,4vw,3.8rem)] leading-[1] tracking-[-0.03em] [font-family:var(--f-ge-r)] md:col-span-4">Một người thợ, <i>từ đầu đến cuối</i>.</h2>
        <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 md:col-span-7 md:col-start-6">
          {BRAND.steps.map(([d, t], i) => (
            <li key={d}><p className="text-[56px] italic leading-none text-[#8A4526] [font-family:var(--f-ge-r)]">{i + 1}</p><p className={`${caps} mt-3 text-[#5A665D]`}>{d}</p><p className="mt-2 text-[17px] leading-relaxed">{t}</p></li>))}
        </ol>
      </section>

      <section className="relative h-[86svh] min-h-[480px] overflow-hidden bg-[#14171F]">
        <Pic name="r-5" alt="Ghế Lá N°1 dưới ánh đèn buổi tối" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,14,20,.72),rgba(12,14,20,0)_60%)]" />
        <blockquote className="absolute bottom-10 left-5 max-w-[34rem] text-[#F2EADF] md:bottom-16 md:left-10">
          <p className="text-[clamp(1.8rem,3.4vw,3.2rem)] leading-[1.1] tracking-[-0.02em] [font-family:var(--f-ge-r)]"><i>“Tối đến, vẫn là chỗ ngồi đầu tiên.”</i></p>
          <footer className="mt-4 text-[13px] text-[#F2EADF]/70">Hình 08 · 19:30</footer>
        </blockquote>
      </section>

      <section id="hen" className="mx-auto grid max-w-[1440px] gap-14 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
        <div className="md:col-span-5"><p className={`${caps} text-[#8A4526]`}>Showroom</p><h2 className="mt-4 text-[clamp(2.4rem,4.4vw,4.2rem)] leading-[0.98] tracking-[-0.035em] [font-family:var(--f-ge-r)]">Ngồi thử trước, <i>rồi hãy đặt</i>.</h2>
          <p className="mt-6 text-[16px] leading-relaxed text-[#3D4A41]">Mở cửa mỗi ngày. Mang theo ảnh phòng khách, chúng tôi gợi ý màu vải và gỗ.</p></div>
        {sent ? <p role="status" className="self-center border-l-2 border-[#8A4526] pl-5 text-[18px] md:col-span-6 md:col-start-7">Đã ghi nhận (bản mẫu: biểu mẫu không gửi dữ liệu đi đâu).</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-6 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            <label className={`${caps} text-[#5A665D]`}>Họ tên<input required className={field} /></label>
            <label className={`${caps} text-[#5A665D]`}>Điện thoại<input required inputMode="tel" className={field} /></label>
            <label className={`${caps} text-[#5A665D] sm:col-span-2`}>Ngày muốn ghé<input type="date" className={field} /></label>
            <button className="justify-self-start rounded-full bg-[#1E2A22] px-8 py-4 text-[15px] font-semibold text-[#F6F2EB] sm:col-span-2">Đặt hẹn ngồi thử</button>
          </form>)}
      </section>
      <footer className="border-t border-[#1E2A22]/15 px-5 pb-10 pt-16 md:px-10">
        <p className="text-[clamp(4rem,16vw,15rem)] italic leading-[0.8] tracking-[-0.05em] [font-family:var(--f-ge-r)]">Ghế Lá</p>
        <p className="mt-8 max-w-[44rem] text-[13px] text-[#5A665D]">{NOTE}</p>
      </footer>
    </div>
  );
}
