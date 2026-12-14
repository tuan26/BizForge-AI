"use client";

import { useState } from "react";
import { BrowserFrame } from "./Frames";
import { SpaDesktop } from "./Concepts";

/** A deliberately generic "before" page — the kind of site many small spas have today. */
function Before() {
  return (
    <div className="absolute inset-0 bg-white font-[Arial,sans-serif] text-[#333]">
      <div className="flex items-center justify-between bg-[#2a7ab8] px-[3cqi] py-[1.6cqi] text-[1.4cqi] text-white">
        <span className="text-[2cqi] font-bold">SPA MÂY</span>
        <span className="flex gap-[2cqi]"><span>TRANG CHỦ</span><span>GIỚI THIỆU</span><span>DỊCH VỤ</span><span>TIN TỨC</span><span>LIÊN HỆ</span></span>
      </div>
      <div className="h-[42%] bg-[linear-gradient(135deg,#cfd8dc,#b0bec5)]" />
      <div className="px-[3cqi] py-[2cqi]">
        <p className="text-[2.2cqi] font-bold text-[#2a7ab8]">Chào mừng đến với Spa Mây</p>
        <p className="mt-[1cqi] text-[1.3cqi] leading-[1.5]">Chúng tôi chuyên cung cấp các dịch vụ spa uy tín chất lượng hàng đầu với đội ngũ chuyên nghiệp, giá cả hợp lý, phục vụ tận tình chu đáo. Liên hệ hotline để được tư vấn và đặt lịch…</p>
        <div className="mt-[1.6cqi] grid grid-cols-4 gap-[1cqi]">{[1, 2, 3, 4].map((i) => <div key={i} className="h-[7cqi] bg-[#eee]" />)}</div>
      </div>
      <span className="absolute bottom-[2cqi] right-[2cqi] rounded-full bg-[#c62828] px-[1.6cqi] py-[1cqi] text-[1.3cqi] text-white">Gọi ngay</span>
    </div>
  );
}

export function BeforeAfter() {
  const [v, setV] = useState(50);
  return (
    <div className="[&:has(input:focus-visible)_figure]:outline-2 [&:has(input:focus-visible)_figure]:outline-offset-4 [&:has(input:focus-visible)_figure]:outline-accent-ink">
      <BrowserFrame url="demo.bizforge.io.vn/may-spa" interactive className="mx-auto max-w-[1040px]">
        <SpaDesktop />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}><Before /></div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-ink" style={{ left: `${v}%` }}>
          <span className="absolute top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink shadow-[var(--shadow-float)] ring-1 ring-line">
            <svg viewBox="0 0 20 20" className="size-4"><path d="M7 5 2 10l5 5M13 5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
        <input type="range" style={{ touchAction: "pan-y" }} min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Kéo để so sánh website cũ và bản mẫu mới"
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0" />
      </BrowserFrame>
      <div className="mx-auto mt-4 flex max-w-[1040px] justify-between text-[13px] text-muted"><span>Kiểu website thường gặp</span><span>Bản mẫu BizForge (Concept)</span></div>
    </div>
  );
}
