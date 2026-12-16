import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { hsDisplay, hsSans } from "./fonts";
import { HySuPage } from "@/components/concepts/hysu/HySuPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Hỷ Sự: tổ chức tiệc cưới (concept by BizForge)" };
export default async function HySu() {
  const l = await lang();
  return (
    <div className={`cx ${hsDisplay.variable} ${hsSans.variable}`} style={{ "--cx-bg": "#F7F2EA", "--cx-ink": "#2A1E1A", "--cx-accent": "#9E2B25" } as React.CSSProperties}>
      <HySuPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
