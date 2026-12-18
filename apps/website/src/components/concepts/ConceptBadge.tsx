"use client";
import { useEffect, useState } from "react";

const BACK: Record<string, string> = { vi: "Về trang chủ BizForge", en: "Back to BizForge", ja: "BizForgeに戻る" };
const LABEL: Record<string, string> = { vi: "Concept · thương hiệu hư cấu", en: "Concept · fictional brand", ja: "コンセプト・架空のブランド" };

/**
 * Always-visible honesty label (fictional brand, designed by BizForge) with a clear button back to the BizForge home.
 * Samples open in a new tab from the showroom, so the button goes to the BizForge home the visitor came from
 * (same-origin referrer under /<lang>/v4, v5 or v6), else to `home`. target=_top so it also works from a preview iframe.
 */
export function ConceptBadge({ lang, tone = "light", home = "v6" }: { lang: string; tone?: "light" | "dark"; home?: string }) {
  const [href, setHref] = useState(`/${lang}/${home}`);
  useEffect(() => {
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      const m = r && r.origin === location.origin ? r.pathname.match(/^\/(vi|en|ja)\/(v[456])(?:\/|$)/) : null;
      if (m) setHref(`/${m[1]}/${m[2]}`);
    } catch {}
  }, []);
  const c = tone === "light" ? "bg-white/90 text-neutral-900 ring-black/10" : "bg-neutral-900/85 text-white ring-white/15";
  const b = tone === "light" ? "bg-neutral-900 text-white hover:bg-neutral-700" : "bg-white text-neutral-900 hover:bg-neutral-200";
  return (
    <div className={`fixed bottom-3 left-3 z-50 flex items-center gap-2.5 rounded-full py-1 pl-3 pr-1 text-[12px] leading-none shadow-lg ring-1 backdrop-blur-md ${c}`}
         style={{ fontFamily: "system-ui, sans-serif" }}>
      <span className="size-1.5 shrink-0 rounded-full bg-[#F97316]" aria-hidden />
      <span className="max-[420px]:hidden">{LABEL[lang] ?? LABEL.vi}</span><span className="min-[421px]:hidden">Concept</span>
      <a href={href} target="_top" className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors ${b}`}>
        <span aria-hidden>←</span>{BACK[lang] ?? BACK.vi}
      </a>
    </div>
  );
}
