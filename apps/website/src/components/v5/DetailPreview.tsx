"use client";
import { useState } from "react";
import type { Sample } from "@/content/showroom";
import { LiveFrame, ViewToggle } from "./LivePreview";
import { IconOpen } from "@/components/v4/icons";

/** Detail page live preview: the real running site, switchable between desktop and phone width. */
export function DetailPreview({ s }: { s: Sample }) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop");
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <ViewToggle view={view} setView={setView} />
        <a href={s.href} className="inline-flex min-h-12 items-center gap-1.5 rounded-full bg-[var(--ink)] px-5 text-[15px] font-medium text-white">Mở toàn màn hình<IconOpen /></a>
      </div>
      <div className="h-[min(78vh,820px)] bg-[var(--stage)] p-2 md:p-4"><LiveFrame s={s} view={view} /></div>
      <p className="mt-3 text-[14px] text-[var(--muted)]">Bản chạy thật, bấm và cuộn được ngay trong khung. Thương hiệu giả định (Concept), dữ liệu mẫu.</p>
    </div>
  );
}
