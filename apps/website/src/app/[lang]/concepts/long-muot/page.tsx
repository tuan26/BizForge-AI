import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { lmtDisplay, lmtSans } from "./fonts";
import { LongMuotPage } from "@/components/concepts/longmuot/LongMuotPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Lông Mượt: spa thú cưng (concept by BizForge)" };
export default async function LongMuot() {
  const l = await lang();
  return (
    <div className={`cx ${lmtDisplay.variable} ${lmtSans.variable}`} style={{ "--cx-bg": "#FFF8EF", "--cx-ink": "#2B2118", "--cx-accent": "#C4502A" } as React.CSSProperties}>
      <LongMuotPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
