"use client";
import { useEffect, useState } from "react";
import { LogoV3 } from "@/components/v3/Logo";
import { brand } from "@/components/v2/content";
import { live, levels } from "@/content/showroom";
import { pricing } from "@/config/pricing";

const links = [
  ["#showroom", "Showroom"],
  ["#smart-match", "Smart Match"],
  ["#vi-sao", "Vì sao BizForge"],
  ["#quy-trinh", "Quy trình"],
  ["#bang-gia", "Bảng giá"],
  ["#hoi-dap", "Hỏi đáp"],
] as const;

/** Sticky V5 header. Mobile gets a real menu (V4 hid navigation below md). `base` = homepage path for detail pages. */
export function V5Header({ l, base = "" }: { l: string; base?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k); document.documentElement.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open]);
  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-white/92 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between gap-6 px-5 md:px-10">
        <a href={`/${l}/v5`} aria-label="BizForge, trang chủ" className="shrink-0"><LogoV3 className="h-8" tail="#FF5B1F" /></a>
        <nav aria-label="Chính" className="hidden items-center gap-7 text-[15px] text-[var(--ink-2)] lg:flex">
          {links.map(([h, t]) => <a key={h} href={`${base}${h}`} className="py-2 transition-colors hover:text-[var(--ink)]">{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`${base}#lien-he`} className="hidden rounded-full bg-[var(--or)] px-5 py-3 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)] sm:inline-flex">Nhận thiết kế mẫu</a>
          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="v5-menu" className="grid size-12 place-items-center rounded-full ring-1 ring-[var(--line-2)] lg:hidden">
            <span className="sr-only">Mở menu</span>
            <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.8]"><path d="M4 8h16M4 16h16" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="v5-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] flex flex-col bg-[var(--ink)] px-5 pb-8 pt-4 text-white">
          <div className="flex h-12 items-center justify-between">
            <LogoV3 className="h-8 text-white [--mark-eye:#0E0E0C]" tail="#FF5B1F" />
            <button type="button" onClick={() => setOpen(false)} autoFocus className="grid size-12 place-items-center rounded-full ring-1 ring-white/25">
              <span className="sr-only">Đóng menu</span>
              <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.8]"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <nav aria-label="Menu di động" className="mt-10 flex flex-col">
            {links.map(([h, t]) => <a key={h} href={`${base}${h}`} onClick={() => setOpen(false)} className="fd border-b border-white/12 py-4 text-[2rem] font-semibold tracking-[-0.03em]">{t}</a>)}
          </nav>
          <a href={`${base}#lien-he`} onClick={() => setOpen(false)} className="mt-auto rounded-full bg-[var(--or)] px-6 py-4 text-center text-[16px] font-semibold text-[var(--ink)]">Nhận thiết kế mẫu miễn phí</a>
        </div>
      )}
    </header>
  );
}

/** Brand closing screen: final CTA, site map, giant wordmark. No contact details until the Founder provides them. */
export function V5Footer({ l, base = "" }: { l: string; base?: string }) {
  const col = "text-[15px] text-white/70 transition-colors hover:text-white";
  return (
    <footer className="overflow-hidden bg-[var(--ink)] text-white [--mark-eye:#0E0E0C]">
      <div className="mx-auto max-w-[1480px] px-5 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-10 border-b border-white/12 pb-16 lg:grid-cols-12 lg:items-end">
          <p className="fd text-[clamp(2.4rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] lg:col-span-8">Website tiếp theo của bạn bắt đầu từ đây.</p>
          <div className="lg:col-span-4 lg:text-right">
            <a href={`${base}#lien-he`} className="inline-flex rounded-full bg-[var(--or)] px-7 py-4 text-[16px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">{brand.ctaPrimary}</a>
          </div>
        </div>
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[14px] text-white/50">Showroom</p>
            <ul className="mt-4 space-y-2.5">{live.slice(0, 8).map((s) => <li key={s.code}><a className={col} href={`/${l}/v5/mau/${s.code}`}>{s.name} <span className="text-white/60">· {s.industry}</span></a></li>)}</ul>
          </div>
          <div>
            <p className="text-[14px] text-white/50">Gói dịch vụ</p>
            <ul className="mt-4 space-y-2.5">{pricing.levels.map((lv) => <li key={lv.id}><a className={col} href={`${base}#bang-gia`}>{levels[lv.id].name}</a></li>)}</ul>
          </div>
          <div>
            <p className="text-[14px] text-white/50">BizForge</p>
            <ul className="mt-4 space-y-2.5">
              {[["#smart-match", "Smart Match"], ["#vi-sao", "Vì sao BizForge"], ["#quy-trinh", "Quy trình"], ["#hoi-dap", "Hỏi đáp"], ["#lien-he", "Liên hệ"]].map(([h, t]) => <li key={h}><a className={col} href={`${base}${h}`}>{t}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="text-[14px] text-white/50">Lưu ý</p>
            <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-white/60">Các mẫu trong showroom là thương hiệu giả định (Concept) do BizForge thiết kế để minh hoạ năng lực, không phải khách hàng thật. Bảng giá đang chờ duyệt. Đây là bản xem trước, chưa phải website chính thức.</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1480px] px-5 md:px-10" aria-hidden>
        <LogoV3 className="h-auto w-full text-white" tail="#FF5B1F" />
      </div>
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-4 px-5 pb-8 pt-6 text-[13px] text-white/50 md:px-10">
        <p className="fd text-[18px] font-semibold tracking-[-0.02em] text-white">{brand.intl}</p>
        <p>Bản xem trước V5 · Không lập chỉ mục</p>
      </div>
    </footer>
  );
}
