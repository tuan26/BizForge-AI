import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { ngDisplay, ngSans } from "./fonts";
import { NhaGonPage } from "@/components/concepts/nhagon/NhaGonPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Nhà Gọn: dọn nhà theo giờ (concept by BizForge)" };
export default async function NhaGon() {
  const l = await lang();
  return (
    <div className={`cx ${ngDisplay.variable} ${ngSans.variable}`} style={{ "--cx-bg": "#F1F7F6", "--cx-ink": "#13302D", "--cx-accent": "#0F7C6E" } as React.CSSProperties}>
      <NhaGonPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
