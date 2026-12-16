import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { hnDisplay, hnSans } from "./fonts";
import { HoaNgoPage } from "@/components/concepts/hoango/HoaNgoPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Hoa Ngõ: tiệm hoa (concept by BizForge)" };
export default async function HoaNgo() {
  const l = await lang();
  return (
    <div className={`cx ${hnDisplay.variable} ${hnSans.variable}`} style={{ "--cx-bg": "#FBF4F1", "--cx-ink": "#2E1F24", "--cx-accent": "#B23A5B" } as React.CSSProperties}>
      <HoaNgoPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
