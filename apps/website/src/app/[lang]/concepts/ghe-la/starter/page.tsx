import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { geSans, geSerif } from "../fonts";
import { StarterPage } from "@/components/concepts/ghela/StarterPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Ghế Lá · Starter: trang giới thiệu ghế thư giãn (concept by BizForge)" };
export default async function Page() {
  const l = await lang();
  return (
    <div className={`cx ${geSans.variable} ${geSerif.variable}`} style={{ "--cx-bg": "#FAF8F4", "--cx-ink": "#1E2A22", "--cx-accent": "#8A4526" } as React.CSSProperties}>
      <StarterPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
