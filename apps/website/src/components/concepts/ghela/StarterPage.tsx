"use client";
/** Ghế Lá · Starter: one clean page that sells the chair. Clear layout, good photos, a simple colour picker, a contact form. */
import { useState } from "react";
import { BRAND, NOTE, Pic, vnd, type PicName } from "./Pic";

const field = "mt-1.5 w-full rounded-lg border border-[#1E2A22]/20 bg-white px-3.5 py-3 text-[16px] focus:border-[#1E2A22] focus:outline-none";

export function StarterPage({ lang }: { lang: string }) {
  const [f, setF] = useState(0), [sent, setSent] = useState(false);
  return (
    <div className="bg-[#FAF8F4] text-[#1E2A22] [font-family:var(--f-ge-s)]">
      <header className="sticky top-0 z-20 border-b border-[#1E2A22]/10 bg-[#FAF8F4]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4">
          <a href={`/${lang}/concepts/ghe-la/starter`} className="text-[20px] font-bold tracking-[-0.02em]">Ghế Lá</a>
          <nav className="hidden gap-7 text-[15px] md:flex"><a href="#san-pham">Sản phẩm</a><a href="#mau">Màu vải</a><a href="#lien-he">Liên hệ</a></nav>
          <a href="#lien-he" className="rounded-lg bg-[#1E2A22] px-4 py-2 text-[14px] font-semibold text-white">Đặt hẹn</a>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-[14px] font-semibold text-[#8A4526]">Xưởng ghế thư giãn · Bình Dương</p>
          <h1 className="mt-3 text-[clamp(2.4rem,5vw,3.8rem)] font-bold leading-[1.05] tracking-[-0.03em]">Ghế thư giãn làm tay, ngồi êm nhiều năm.</h1>
          <p className="mt-5 max-w-[30rem] text-[17px] leading-relaxed text-[#3D4A41]">Khung gỗ sồi hoặc óc chó, đệm lò xo túi, vải tháo giặt được. Đóng trong 21 ngày, giao và lắp tận nhà.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#san-pham" className="rounded-lg bg-[#1E2A22] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#2F4236]">Xem sản phẩm</a>
            <a href="#lien-he" className="rounded-lg px-6 py-3.5 text-[15px] font-semibold ring-1 ring-[#1E2A22]/30 hover:bg-white">Hẹn ngồi thử</a>
          </div>
        </div>
        <Pic name="s-hero" alt="Ghế Lá N°1, vải bouclé kem, khung sồi" priority sizes="(min-width: 768px) 600px, 100vw" className="aspect-[4/3] w-full rounded-2xl object-cover" />
      </section>

      <section id="san-pham" className="border-t border-[#1E2A22]/10 bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16">
          <h2 className="text-[30px] font-bold tracking-[-0.02em]">Sản phẩm</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {([["s-set", BRAND.product, "Ghế thư giãn một chỗ, rộng 78 × sâu 80 × cao 94 cm.", BRAND.price], ["s-ott", "Đôn Lá", "Đôn gác chân cùng bộ, 56 × 42 cm.", BRAND.ottoman]] as [PicName, string, string, number][]).map(([p, n, d, pr]) => (
              <article key={n} className="overflow-hidden rounded-2xl border border-[#1E2A22]/10">
                <Pic name={p} alt={n} sizes="(min-width: 768px) 560px, 100vw" className="aspect-[16/10] w-full object-cover" />
                <div className="flex items-end justify-between gap-4 p-5"><div><h3 className="text-[20px] font-bold">{n}</h3><p className="mt-1 text-[15px] text-[#3D4A41]">{d}</p></div><p className="shrink-0 text-[18px] font-semibold tabular-nums">từ {vnd(pr)}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="mau" className="mx-auto max-w-[1200px] px-5 py-16">
        <h2 className="text-[30px] font-bold tracking-[-0.02em]">Bốn màu vải</h2>
        <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-wrap gap-2">{BRAND.fabrics.map((x, i) => (
            <button key={x.k} type="button" aria-pressed={i === f} onClick={() => setF(i)} className={`flex items-center gap-2 rounded-lg px-4 py-3 text-[15px] ring-1 ${i === f ? "bg-[#1E2A22] text-white ring-[#1E2A22]" : "ring-[#1E2A22]/20 hover:ring-[#1E2A22]"}`}>
              <span className="size-5 rounded-full ring-1 ring-black/15" style={{ background: x.c }} />{x.n}</button>))}</div>
          <Pic key={f} name={`s-front-${BRAND.fabrics[f].k}` as PicName} alt={`Ghế Lá N°1 màu ${BRAND.fabrics[f].n}`} sizes="(min-width: 768px) 640px, 100vw" className="aspect-square w-full rounded-2xl object-cover" />
        </div>
      </section>

      <section className="border-y border-[#1E2A22]/10 bg-white">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-14 md:grid-cols-3">
          {[["Gỗ thật", "Sồi hoặc óc chó ghép mộng, không dùng ván ép."], ["Đệm bền form", "Mút D40 và lò xo túi, viền may tay."], ["Bảo hành 5 năm", "Khung và đệm. Vải thay riêng được."]].map(([h, d]) => (
            <div key={h}><h3 className="text-[18px] font-bold">{h}</h3><p className="mt-2 text-[15px] leading-relaxed text-[#3D4A41]">{d}</p></div>))}
        </div>
      </section>

      <section id="lien-he" className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 md:grid-cols-2">
        <div><h2 className="text-[30px] font-bold tracking-[-0.02em]">Hẹn ngồi thử</h2><p className="mt-3 text-[16px] text-[#3D4A41]">Để lại số điện thoại, xưởng gọi lại trong giờ làm việc.</p></div>
        {sent ? <p role="status" className="self-center rounded-xl bg-white p-6 text-[16px] ring-1 ring-[#1E2A22]/10">Đã ghi nhận (bản mẫu: biểu mẫu không gửi dữ liệu đi đâu).</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-4">
            <label className="text-[14px] font-medium">Họ tên<input required className={field} /></label>
            <label className="text-[14px] font-medium">Số điện thoại<input required inputMode="tel" className={field} /></label>
            <label className="text-[14px] font-medium">Lời nhắn<textarea rows={3} className={field} /></label>
            <button className="justify-self-start rounded-lg bg-[#1E2A22] px-6 py-3.5 text-[15px] font-semibold text-white">Gửi</button>
          </form>)}
      </section>
      <footer className="border-t border-[#1E2A22]/10 px-5 py-8 text-center text-[13px] text-[#5A665D]">{NOTE}</footer>
    </div>
  );
}
