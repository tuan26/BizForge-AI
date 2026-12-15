"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
const Chair3D = dynamic(() => import("./Chair3D"), { ssr: false, loading: () => <div className="grid h-full place-items-center text-[14px] text-[#5A665D]">Đang dựng ghế 3D…</div> });

const fabrics = [{ n: "Lá non", c: "#8FA57A" }, { n: "Đất nung", c: "#C46A45" }, { n: "Kem bông", c: "#E9E1D3" }, { n: "Than chì", c: "#3A3D40" }];
const woods = [{ n: "Sồi", c: "#C9A06A", add: 0 }, { n: "Óc chó", c: "#5C3B26", add: 1800000 }];
const legs = [{ n: "Thấp", v: 0.42, add: 0 }, { n: "Cao", v: 0.62, add: 400000 }];
const base = 12900000; const vnd = (n: number) => n.toLocaleString("vi-VN") + "đ";
const sw = "flex items-center gap-2 rounded-full px-3 py-2 text-[14px] ring-1 transition-colors";

export function GheLaPage({ lang }: { lang: string }) {
  const [f, setF] = useState(fabrics[0]); const [w, setW] = useState(woods[0]); const [l, setL] = useState(legs[0]);
  const price = base + w.add + l.add;
  return (
    <div className="min-h-dvh bg-[#E8ECE5] text-[#1E2A22] [font-family:var(--f-ge-s)]">
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10">
        <a href={`/${lang}/concepts/ghe-la`} className="text-[24px] italic [font-family:var(--f-ge-r)]">Ghế Lá</a>
        <nav className="hidden gap-8 text-[14px] md:flex"><a href="#cau-hinh">Tuỳ chọn</a><a href="#chat-lieu">Chất liệu</a><a href="#showroom">Showroom</a></nav>
        <span className="text-[14px]">Giỏ (0)</span>
      </header>

      <section id="cau-hinh" className="mx-auto grid max-w-[1440px] gap-8 px-5 pb-16 md:px-10 lg:grid-cols-12">
        <div className="relative aspect-square overflow-hidden rounded-[28px] bg-[radial-gradient(circle_at_50%_35%,#F7F8F5,#DCE2D8_75%)] lg:col-span-8 lg:aspect-auto lg:min-h-[640px]">
          <Chair3D fabric={f.c} wood={w.c} leg={l.v} />
          <p className="pointer-events-none absolute bottom-4 left-5 text-[13px] text-[#5A665D]">Kéo để xoay ghế · mô hình minh hoạ</p>
        </div>
        <div className="flex flex-col lg:col-span-4">
          <p className="text-[14px] text-[#5A665D]">Ghế thư giãn một chỗ</p>
          <h1 className="mt-1 text-[clamp(2.6rem,4.4vw,4.2rem)] leading-[1] tracking-[-0.03em] [font-family:var(--f-ge-r)]">Ngồi lâu, <i>vẫn nhẹ</i>.</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-[#3D4A41]">Khung gỗ ghép mộng, đệm mút lò xo túi, vải bọc tháo giặt được. Chọn màu và chiều cao chân, xem ghế đổi ngay.</p>
          <fieldset className="mt-8"><legend className="text-[13px] font-semibold">Vải bọc: {f.n}</legend>
            <div className="mt-2 flex flex-wrap gap-2">{fabrics.map((x) => <button key={x.n} aria-pressed={x.n === f.n} onClick={() => setF(x)} className={`${sw} ${x.n === f.n ? "bg-[#1E2A22] text-white ring-[#1E2A22]" : "ring-[#1E2A22]/25 hover:ring-[#1E2A22]"}`}><span className="size-4 rounded-full ring-1 ring-black/15" style={{ background: x.c }} />{x.n}</button>)}</div></fieldset>
          <fieldset className="mt-6"><legend className="text-[13px] font-semibold">Gỗ: {w.n}</legend>
            <div className="mt-2 flex flex-wrap gap-2">{woods.map((x) => <button key={x.n} aria-pressed={x.n === w.n} onClick={() => setW(x)} className={`${sw} ${x.n === w.n ? "bg-[#1E2A22] text-white ring-[#1E2A22]" : "ring-[#1E2A22]/25 hover:ring-[#1E2A22]"}`}><span className="size-4 rounded-full" style={{ background: x.c }} />{x.n}{x.add ? ` +${vnd(x.add)}` : ""}</button>)}</div></fieldset>
          <fieldset className="mt-6"><legend className="text-[13px] font-semibold">Chân ghế</legend>
            <div className="mt-2 flex gap-2">{legs.map((x) => <button key={x.n} aria-pressed={x.n === l.n} onClick={() => setL(x)} className={`${sw} ${x.n === l.n ? "bg-[#1E2A22] text-white ring-[#1E2A22]" : "ring-[#1E2A22]/25 hover:ring-[#1E2A22]"}`}>{x.n}{x.add ? ` +${vnd(x.add)}` : ""}</button>)}</div></fieldset>
          <div className="mt-auto border-t border-[#1E2A22]/15 pt-6 lg:mt-10">
            <p className="flex items-baseline justify-between"><span className="text-[14px]">Giá minh hoạ</span><span className="text-[28px] tabular-nums [font-family:var(--f-ge-r)]">{vnd(price)}</span></p>
            <button className="mt-4 w-full rounded-full bg-[#1E2A22] py-4 text-[16px] font-semibold text-white hover:bg-[#2F4236]">Đặt ghế này (bản mẫu)</button>
            <p className="mt-3 text-[13px] text-[#5A665D]">Đóng trong 21 ngày. Xem ghế thật tại showroom trước khi trả tiền.</p>
          </div>
        </div>
      </section>

      <section id="chat-lieu" className="bg-[#1E2A22] text-[#E8ECE5]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:grid-cols-3 md:px-10 md:py-28">
          <h2 className="text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] tracking-[-0.02em] [font-family:var(--f-ge-r)] md:col-span-1">Ba lớp, <i>không lớp nào giấu</i>.</h2>
          {[["Khung", "Gỗ sồi hoặc óc chó ghép mộng, không dùng ván ép."], ["Đệm", "Mút D40 kết hợp lò xo túi, giữ form sau nhiều năm."], ["Vải", "Bố dệt dày, khoá kéo ẩn để tháo giặt."]].map(([h, d]) => <div key={h} className="border-t border-[#E8ECE5]/25 pt-5"><h3 className="text-[20px] font-semibold">{h}</h3><p className="mt-2 text-[15px] leading-relaxed text-[#E8ECE5]/75">{d}</p></div>)}
        </div>
      </section>
      <section id="showroom" className="mx-auto max-w-[1440px] px-5 py-20 text-center md:px-10">
        <h2 className="text-[clamp(2rem,3.6vw,3.2rem)] [font-family:var(--f-ge-r)]">Ghé showroom, ngồi thử trước.</h2>
        <p className="mx-auto mt-4 max-w-[34rem] text-[16px] text-[#3D4A41]">Địa chỉ và giờ mở cửa trong bản mẫu là minh hoạ.</p>
      </section>
      <footer className="px-5 pb-16 text-center text-[13px] text-[#5A665D]">Ghế Lá là thương hiệu giả định trong bản mẫu của BizForge.</footer>
    </div>
  );
}
