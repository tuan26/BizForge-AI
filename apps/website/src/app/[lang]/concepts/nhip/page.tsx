import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { nhDisplay, nhSans } from "./fonts";
import { NhipPage } from "@/components/concepts/nhip/NhipPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Nhịp: studio pilates và yoga (concept by BizForge)" };
export default async function Nhip() {
  const l = await lang();
  return (
    <div className={`cx ${nhDisplay.variable} ${nhSans.variable}`} style={{ "--cx-bg": "#F4F4F0", "--cx-ink": "#111111", "--cx-accent": "#2D6A4F" } as React.CSSProperties}>
      <NhipPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
