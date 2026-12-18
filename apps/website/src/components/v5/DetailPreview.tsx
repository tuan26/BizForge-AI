"use client";
import { useState } from "react";
import type { Sample } from "@/content/showroom";
import { LiveFrame, ViewToggle, type PreviewT } from "./LivePreview";
import { previewVi } from "@/i18n/v6/vi-ui";
import { IconOpen } from "@/components/v4/icons";

/** Detail page live preview: the real running site, switchable between desktop and phone width. */
export function DetailPreview({ s, t = previewVi, viewLabel, note }: { s: Sample; t?: PreviewT; viewLabel?: string; note?: string }) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <ViewToggle view={view} setView={setView} t={t} label={viewLabel} />
        <a href={s.href} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 text-[15px] font-medium text-white">{t.full}<IconOpen /></a>
      </div>
      <div className="h-[min(78vh,820px)] bg-[var(--stage)] p-2 md:p-4"><LiveFrame s={s} view={view} t={t} /></div>
      <p className="mt-3 text-[14px] text-[var(--muted)]">{t.note}{note && <> {note}</>}</p>
    </div>
  );
}
