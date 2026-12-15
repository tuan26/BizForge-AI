"use client";
import { useEffect, useRef, useState } from "react";
import { LogoV3 } from "@/components/v3/Logo";
import { brand } from "@/components/v2/content";
import { live, levels } from "@/content/showroom";
import { pricing } from "@/config/pricing";
import { Curl } from "./Curl";

export const nav = [
  ["#showroom", "Showroom"],
  ["#tu-van", "Tư vấn mẫu"],
  ["#dich-vu", "Dịch vụ"],
  ["#quy-trinh", "Quy trình"],
  ["#bang-gia", "Bảng giá"],
  ["#hoi-dap", "Hỏi đáp"],
] as const;

/** Swiss header: hairline, text nav, one orange action. `base` = homepage path (detail pages link back). */
export function V6Header({ l, base = "" }: { l: string; base?: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  // Escape / close button return focus to the menu button; nav links let the anchor jump take focus.
  const close = () => { setOpen(false); requestAnimationFrame(() => trigger.current?.focus()); };
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return; // keep Tab inside the full-screen menu
      const f = [...document.querySelectorAll<HTMLElement>("#v6-menu a, #v6-menu button")];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    };
    addEventListener("keydown", k); document.documentElement.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open]);
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        <a href={`/${l}/v6`} aria-label="BizForge, trang chủ" className="shrink-0"><LogoV3 className="h-7" tail="#FF5B1F" /></a>
        <nav aria-label="Chính" className="hidden items-center gap-8 text-[15px] text-[var(--ink-2)] lg:flex">
          {nav.map(([h, t]) => <a key={h} href={`${base}${h}`} className="py-2 transition-colors hover:text-[var(--ink)]">{t}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href={`${base}#lien-he`} className="group hidden min-h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#26261F] sm:inline-flex">
            Trò chuyện với BizForge<Curl className="curl-turn size-3.5" />
          </a>
          <button ref={trigger} type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="v6-menu" className="grid size-11 place-items-center rounded-full ring-1 ring-[var(--line-2)] lg:hidden">
            <span className="sr-only">Mở menu</span>
            <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M4 9h16M4 15h16" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <div id="v6-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-[60] flex flex-col bg-white px-5 pb-8 pt-3">
          <div className="flex h-12 items-center justify-between">
            <LogoV3 className="h-7" tail="#FF5B1F" />
            <button type="button" onClick={close} autoFocus className="grid size-11 place-items-center rounded-full ring-1 ring-[var(--line-2)]">
              <span className="sr-only">Đóng menu</span>
              <svg viewBox="0 0 24 24" aria-hidden className="size-5 stroke-current stroke-[1.6]"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
          <nav aria-label="Menu di động" className="mt-8 flex flex-col border-t border-[var(--ink)]">
            {nav.map(([h, t], i) => (
              <a key={h} href={`${base}${h}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-[var(--line)] py-4">
                <span className="idx w-6">{String(i + 1).padStart(2, "0")}</span><span className="h-sub">{t}</span>
              </a>
            ))}
          </nav>
          <a href={`${base}#lien-he`} onClick={() => setOpen(false)} className="mt-auto rounded-full bg-[var(--or)] px-6 py-4 text-center text-[16px] font-semibold text-[var(--ink)]">Kể về doanh nghiệp của bạn</a>
        </div>
      )}
    </header>
  );
}

/** Closing screen, kept from V5 (Founder: 92/100), with the V6 type scale and a Swiss site map. */
export function V6Footer({ l, base = "" }: { l: string; base?: string }) {
  const col = "text-[15px] text-white/70 transition-colors hover:text-white";
  return (
    <footer className="overflow-hidden bg-[var(--ink)] text-white [--mark-eye:#0E0E0C]">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 md:px-10 md:pt-28">
        <div className="grid gap-10 border-b border-white/12 pb-16 lg:grid-cols-12 lg:items-end">
          <p className="h-sec lg:col-span-8">Website tiếp theo của bạn <span className="text-[var(--or)]">bắt đầu từ đây.</span></p>
          <div className="lg:col-span-4 lg:text-right">
            <a href={`${base}#lien-he`} className="group inline-flex items-center gap-2 rounded-full bg-[var(--or)] px-7 py-4 text-[16px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">{brand.ctaPrimary}<Curl fill="#0E0E0C" className="curl-turn size-4" /></a>
          </div>
        </div>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="idx !text-white/50">Showroom</p>
            <ul className="mt-4 space-y-2">{live.slice(0, 8).map((s) => <li key={s.code}><a className={col} href={`/${l}/v6/mau/${s.code}`}>{s.name} <span className="text-white/55">· {s.industry}</span></a></li>)}</ul>
          </div>
          <div className="lg:col-span-3">
            <p className="idx !text-white/50">Gói dịch vụ</p>
            <ul className="mt-4 space-y-2">{pricing.levels.map((lv) => <li key={lv.id}><a className={col} href={`${base}#bang-gia`}>{levels[lv.id].name}</a></li>)}</ul>
          </div>
          <div className="lg:col-span-2">
            <p className="idx !text-white/50">BizForge</p>
            <ul className="mt-4 space-y-2">{nav.slice(1).map(([h, t]) => <li key={h}><a className={col} href={`${base}${h}`}>{t}</a></li>)}<li><a className={col} href={`${base}#lien-he`}>Liên hệ</a></li></ul>
          </div>
          <div className="lg:col-span-3">
            <p className="idx !text-white/50">Lưu ý</p>
            <p className="mt-4 text-[14px] leading-relaxed text-white/60">Các mẫu trong showroom là thương hiệu giả định (Concept) do BizForge thiết kế để minh hoạ năng lực, không phải khách hàng thật. Bảng giá đang chờ duyệt. Đây là bản xem trước, chưa phải website chính thức.</p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10" aria-hidden><LogoV3 className="h-auto w-full text-white" tail="#FF5B1F" /></div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 pb-8 pt-6 text-[13px] text-white/55 md:px-10">
        <p className="h-card !text-[18px] text-white">{brand.intl}</p>
        <p>Bản xem trước V6 · Không lập chỉ mục</p>
      </div>
    </footer>
  );
}
