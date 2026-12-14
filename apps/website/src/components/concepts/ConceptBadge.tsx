import Link from "next/link";

/** Always-visible honesty label: fictional brand, designed by BizForge as a portfolio concept. */
export function ConceptBadge({ lang, tone = "light" }: { lang: string; tone?: "light" | "dark" }) {
  const c = tone === "light" ? "bg-white/85 text-neutral-900 ring-black/10" : "bg-neutral-900/80 text-white ring-white/15";
  return (
    <div className={`fixed bottom-3 left-3 z-50 flex items-center gap-2 rounded-full px-3 py-1.5 text-[12px] leading-none ring-1 backdrop-blur-md ${c}`}
         style={{ fontFamily: "system-ui, sans-serif" }}>
      <span className="size-1.5 rounded-full bg-[#F97316]" aria-hidden />
      <span>Concept · thương hiệu hư cấu</span>
      <Link href={`/${lang}/v3`} className="font-medium underline underline-offset-2">BizForge</Link>
    </div>
  );
}
