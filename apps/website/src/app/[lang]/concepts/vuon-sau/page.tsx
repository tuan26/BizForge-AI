import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { vsDisplay, vsSans } from "./fonts";
import { VuonSauPage } from "@/components/concepts/vuonsau/VuonSauPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Vườn Sáu: rau sạch giao hằng tuần (concept by BizForge)" };
export default async function VuonSau() {
  const l = await lang();
  return (
    <div className={`cx ${vsDisplay.variable} ${vsSans.variable}`} style={{ "--cx-bg": "#F3F1E4", "--cx-ink": "#1F2A1C", "--cx-accent": "#3E7B27" } as React.CSSProperties}>
      <VuonSauPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
