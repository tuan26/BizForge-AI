"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { Axo, projects } from "./Axo";

// Layout adapted from "Paradigm Shift" by HTML5 UP (html5up.net, CC BY 3.0): a vertical timeline, labels on the left, content on the right.
const C = { ink: "#1A1A18", mute: "#5B5A55", line: "#2F6B5A", wash: "#E3F0EA" };
const work = [
  { k: "nhaong", n: "Nhà ống Hàng Bè", t: "Nhà ở", m: "4 × 18 m · 4 tầng", y: "2025", d: "Giếng trời giữa nhà, cầu thang thép nhẹ. Tầng trệt cho thuê." },
  { k: "cafe", n: "Quán cà phê Dốc Mây", t: "Thương mại", m: "160 m² · 1 tầng", y: "2025", d: "Mái dốc một phía hứng gió núi, quầy pha chế nhìn ra thung lũng." },
  { k: "homestay", n: "Homestay Ba Mái", t: "Lưu trú", m: "3 khối · 9 phòng", y: "2024", d: "Ba khối nhỏ quanh sân trong, đi bộ giữa các phòng qua hành lang gỗ." },
  { k: "vanphong", n: "Văn phòng Lõi Xanh", t: "Thương mại", m: "1.200 m² · 12 tầng", y: "2024", d: "Lõi thang ở giữa, bốn mặt kính có lam che nắng hướng Tây." },
];
const kinds = ["Tất cả", "Nhà ở", "Thương mại", "Lưu trú"];
const services = [["Kiến trúc", "Từ ý tưởng đến hồ sơ xin phép"], ["Nội thất", "Bố trí, vật liệu, đồ đặt riêng"], ["Cải tạo", "Nhà cũ, giữ kết cấu, đổi công năng"], ["Giám sát", "Có mặt ở công trường mỗi tuần"]];

function Row({ label, children, id }: { label: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="relative grid gap-6 pb-20 pl-8 md:grid-cols-[1fr_1fr] md:gap-20 md:pb-28 md:pl-0">
      <h2 className="relative text-[13px] font-medium uppercase tracking-[.16em] [font-family:var(--f-mai-m)] md:pr-14 md:text-right">
        {label}
        <span aria-hidden className="absolute -left-8 top-1 size-[9px] rounded-full border-2 bg-white md:-right-[45px] md:left-auto" style={{ borderColor: C.line }} />
      </h2>
      <div className="min-w-0 md:pr-6">{children}</div>
    </section>
  );
}

export function MaiPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [kind, setKind] = useState("Tất cả"); const [open, setOpen] = useState(work[0].k);
  const [type, setType] = useState("Nhà ở"); const [area, setArea] = useState(180); const [sent, setSent] = useState(false);
  const weeks = Math.round(4 + area / 60 + (type === "Thương mại" ? 3 : 0));
  const shown = work.filter((w) => kind === "Tất cả" || w.t === kind);
  const cur = work.find((w) => w.k === open) ?? shown[0];
  return (
    <div className="min-h-dvh bg-white [font-family:var(--f-mai-s)]" style={{ color: C.ink }}>
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <header className="flex items-center justify-between py-6">
          <a href={`/${lang}/concepts/mai-studio`} className="text-[18px] font-semibold tracking-[-0.02em]">Mái<span style={{ color: C.line }}>/</span>studio</a>
          <nav className="flex gap-6 text-[14px] [font-family:var(--f-mai-m)]" aria-label="Mái Studio"><a href="#du-an" className="hover:underline">Dự án</a><a href="#lien-he" className="hover:underline">Liên hệ</a></nav>
        </header>

        <main>
        {/* Intro: title against the line, drawing on the right */}
        <section className="relative grid items-center gap-10 pb-20 pt-10 md:grid-cols-[1fr_1fr] md:gap-20 md:pb-28">
          <div className="pl-8 md:pl-0 md:pr-14 md:text-right">
            <h1 className="text-[clamp(2.8rem,6.4vw,5.6rem)] font-semibold leading-[1] tracking-[-0.03em]">Nhà vừa với <br className="hidden md:block" />người ở.</h1>
            <p className="ml-auto mt-6 max-w-[30rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Studio kiến trúc 6 người ở Đà Lạt. Nhà ở, quán nhỏ, homestay: thiết kế để sống tốt trong khí hậu thật, không để chụp ảnh đẹp một lần.</p>
            <a href="#lien-he" className="mt-8 inline-flex min-h-11 items-center rounded-full px-6 text-[15px] font-medium text-white" style={{ background: C.line }}>Gửi mô tả công trình</a>
          </div>
          <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="rounded-[2px] p-6" style={{ background: C.wash }}>
            <Axo p={projects.homestay} label="Bản vẽ trục đo Homestay Ba Mái" className="mx-auto aspect-[4/3] w-full max-w-[520px]" />
            <p className="mt-2 text-[12px] [font-family:var(--f-mai-m)]" style={{ color: C.mute }}>Homestay Ba Mái · trục đo 1:200</p>
          </motion.div>
        </section>

        <div className="relative">
          <span aria-hidden className="absolute bottom-0 left-[4px] top-0 w-px md:left-1/2" style={{ background: C.line }} />

          <Row label="Cách chúng tôi làm">
            <p className="text-[17px] leading-relaxed"><b className="font-semibold">Đi xem đất trước khi vẽ.</b> Đo nắng, hướng gió, nghe hàng xóm. Bản vẽ đầu tiên luôn là mặt cắt, không phải phối cảnh.</p>
            <p className="mt-4 text-[17px] leading-relaxed" style={{ color: C.mute }}>Mỗi tuần gửi một bản cập nhật ngắn: đã làm gì, cần anh chị quyết định gì.</p>
          </Row>

          <Row label="Dịch vụ">
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {services.map(([n, d], i) => (
                <li key={n} className="flex gap-4"><span className="mt-0.5 text-[13px] [font-family:var(--f-mai-m)]" style={{ color: C.line }}>0{i + 1}</span><span><b className="block text-[17px] font-semibold">{n}</b><span className="text-[15px]" style={{ color: C.mute }}>{d}</span></span></li>
              ))}
            </ul>
          </Row>

          <Row label="Dự án" id="du-an">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc dự án">
              {kinds.map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); const f = work.find((w) => k === "Tất cả" || w.t === k); if (f) setOpen(f.k); }}
                className={`min-h-11 rounded-full px-4 text-[14px] ring-1 ${kind === k ? "text-white ring-transparent" : "ring-black/15 hover:bg-black/5"}`} style={kind === k ? { background: C.ink } : undefined}>{k}</button>)}
            </div>
            <div className="mt-6 rounded-[2px] p-4" style={{ background: "#F4F4F1" }}>
              <Axo key={cur.k} p={projects[cur.k]} label={`Bản vẽ trục đo ${cur.n}`} className="mx-auto aspect-[4/3] w-full max-w-[480px]" />
            </div>
            <ul className="mt-2 border-t" style={{ borderColor: "#D8D7D0" }}>
              {shown.map((w) => (
                <li key={w.k} className="border-b" style={{ borderColor: "#D8D7D0" }}>
                  <button type="button" aria-expanded={open === w.k} onClick={() => setOpen(w.k)} className="grid w-full grid-cols-[1fr_auto] items-baseline gap-x-4 py-4 text-left">
                    <span className="text-[18px] font-semibold tracking-[-0.01em]">{w.n}</span>
                    <span className="text-[12px] [font-family:var(--f-mai-m)]" style={{ color: C.mute }}>{w.t} · {w.y}</span>
                    {open === w.k && <span className="col-span-2 mt-2 text-[15px] leading-relaxed" style={{ color: C.mute }}>{w.d} <span className="mt-1 block text-[12px] [font-family:var(--f-mai-m)]">{w.m}</span></span>}
                  </button>
                </li>
              ))}
            </ul>
          </Row>

          <Row label="Liên hệ" id="lien-he">
            {sent ? <p role="status" className="rounded-[2px] p-6 text-[17px]" style={{ background: C.wash }}>Đã nhận mô tả (bản mẫu: chưa gửi đi đâu). Studio hẹn lịch đi xem đất trong 3 ngày.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-6">
                <fieldset><legend className="text-[13px] font-medium [font-family:var(--f-mai-m)]">Loại công trình</legend>
                  <div className="mt-2 flex flex-wrap gap-2">{kinds.slice(1).map((k) => <button type="button" key={k} aria-pressed={type === k} onClick={() => setType(k)} className={`min-h-11 rounded-full px-4 text-[14px] ring-1 ${type === k ? "text-white ring-transparent" : "ring-black/15"}`} style={type === k ? { background: C.line } : undefined}>{k}</button>)}</div>
                </fieldset>
                <label className="block text-[13px] font-medium [font-family:var(--f-mai-m)]">Diện tích sàn: <output className="text-[15px]">{area} m²</output>
                  <input type="range" min={40} max={1200} step={20} value={area} onChange={(e) => setArea(+e.target.value)} className="mt-3 block w-full accent-[#2F6B5A]" />
                </label>
                <p className="text-[15px]" style={{ color: C.mute }}>Thời gian thiết kế dự kiến: <b className="font-semibold" style={{ color: C.ink }}>khoảng {weeks} tuần</b> (tham khảo, chưa phải báo giá).</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-[13px] font-medium [font-family:var(--f-mai-m)]">Tên<input required className="mt-2 block h-11 w-full rounded-[2px] px-3 text-[16px] ring-1 ring-black/20 [font-family:var(--f-mai-s)] focus:outline-none focus:ring-2 focus:ring-[#2F6B5A]" /></label>
                  <label className="text-[13px] font-medium [font-family:var(--f-mai-m)]">Số điện thoại<input required inputMode="tel" className="mt-2 block h-11 w-full rounded-[2px] px-3 text-[16px] ring-1 ring-black/20 [font-family:var(--f-mai-s)] focus:outline-none focus:ring-2 focus:ring-[#2F6B5A]" /></label>
                </div>
                <button className="inline-flex min-h-11 items-center rounded-full px-6 text-[15px] font-medium text-white" style={{ background: C.line }}>Gửi mô tả</button>
              </form>
            )}
          </Row>
        </div>
        </main>
      </div>
      <footer className="mt-4 px-5 py-12 text-center text-[13px] md:px-10" style={{ background: C.wash, color: C.mute }}>
        <p>Mái Studio là studio giả định trong bản mẫu của BizForge.</p>
        <p className="mt-1">Bố cục dựa trên <a className="underline" href="https://html5up.net/paradigm-shift" rel="noopener">Paradigm Shift</a> của HTML5 UP (CC BY 3.0). Bản vẽ dựng bằng code.</p>
      </footer>
    </div>
  );
}
