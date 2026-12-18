"use client";
import { useEffect, useRef, useState } from "react";
import type { Sample } from "@/content/showroom";
import { IconClose, IconDesktop, IconOpen, IconPhone } from "@/components/v4/icons";
import { previewVi } from "@/i18n/v6/vi-ui";
import { fmt } from "@/i18n/v6/util";

export type PreviewT = typeof previewVi;

/** Live preview: the running concept site in an iframe, at desktop or phone width. Same origin, no third-party content. */
export function LiveFrame({ s, view, t = previewVi }: { s: Sample; view: "desktop" | "mobile"; t?: PreviewT }) {
  return (
    <div className={`mx-auto h-full overflow-hidden bg-white transition-[width] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${view === "mobile" ? "w-[390px] max-w-full rounded-[28px] border-[8px] border-[#0E0E0C]" : "w-full rounded-[10px] ring-1 ring-black/10"}`}>
      <iframe src={s.href} title={fmt(t.frame, { name: s.name })} className="h-full w-full" loading="lazy" />
    </div>
  );
}

export function ViewToggle({ view, setView, dark = false, t = previewVi, label = "Xem trên" }: { view: "desktop" | "mobile"; setView: (v: "desktop" | "mobile") => void; dark?: boolean; t?: PreviewT; label?: string }) {
  return (
    <div role="group" aria-label={label} className={`flex h-12 w-max rounded-full p-1 ring-1 ${dark ? "ring-white/25" : "ring-[var(--line-2)]"}`}>
      {(["desktop", "mobile"] as const).map((v) => (
        <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}
          className={`flex items-center gap-2 rounded-full px-4 text-[14px] transition-colors ${view === v ? (dark ? "bg-white text-[var(--ink)]" : "bg-[var(--ink)] text-white") : dark ? "text-white/70 hover:text-white" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>
          {v === "desktop" ? <IconDesktop /> : <IconPhone />}{v === "desktop" ? t.desktop : t.mobile}
        </button>
      ))}
    </div>
  );
}

export function LivePreviewDialog({ s, onClose, l, home = "v5", t = previewVi }: { s: Sample; onClose: () => void; l: string; home?: string; t?: PreviewT }) {
  const [view, setView] = useState<"desktop" | "mobile">(typeof window !== "undefined" && innerWidth < 768 ? "mobile" : "desktop");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k); document.documentElement.style.overflow = "hidden";
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; prev?.focus(); };
  }, [onClose]);
  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label={fmt(t.dialog, { name: s.name })} className="fixed inset-0 z-[70] flex flex-col bg-[var(--ink)]/95 p-3 text-white backdrop-blur-sm md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <div className="flex items-center gap-3">
          <button type="button" onClick={onClose} className="grid size-12 place-items-center rounded-full ring-1 ring-white/25 hover:bg-white/10"><span className="sr-only">{t.close}</span><IconClose className="size-5" /></button>
          <p className="text-[15px]"><b className="font-semibold">{s.name}</b> <span className="text-white/55">· {s.code} · Concept</span></p>
        </div>
        <div className="flex items-center gap-2">
          <ViewToggle view={view} setView={setView} dark t={t} />
          <a href={`/${l}/${home}/mau/${s.code}`} className="hidden min-h-12 items-center rounded-full px-4 text-[14px] ring-1 ring-white/25 hover:bg-white/10 sm:inline-flex">{t.detail}</a>
          <a href={s.href} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-[var(--or)] px-4 text-[14px] font-semibold text-[var(--ink)]">{t.tab}<IconOpen /></a>
        </div>
      </div>
      <div className="min-h-0 flex-1"><LiveFrame s={s} view={view} t={t} /></div>
    </div>
  );
}
