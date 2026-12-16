import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { llDisplay, llSans } from "./fonts";
import { LeLuatPage } from "@/components/concepts/leluat/LeLuatPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Lề Luật: văn phòng luật (concept by BizForge)" };
export default async function LeLuat() {
  const l = await lang();
  return (
    <div className={`cx ${llDisplay.variable} ${llSans.variable}`} style={{ "--cx-bg": "#F5F3EE", "--cx-ink": "#1C2430", "--cx-accent": "#1F4E79" } as React.CSSProperties}>
      <LeLuatPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
