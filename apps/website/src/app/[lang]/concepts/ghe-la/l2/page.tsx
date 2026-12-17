import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { geSans, geSerif } from "../fonts";
import { L2Page } from "@/components/concepts/ghela/L2Page";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Ghế Lá · L2 Creative Motion: câu chuyện theo cuộn (concept by BizForge)" };
export default async function Page() {
  const l = await lang();
  return (
    <div className={`cx ${geSans.variable} ${geSerif.variable}`} style={{ "--cx-bg": "#F1ECE3", "--cx-ink": "#1E2A22", "--cx-accent": "#8A4526" } as React.CSSProperties}>
      <L2Page lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
