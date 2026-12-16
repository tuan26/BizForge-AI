import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { mtDisplay, mtSans } from "./fonts";
import { MucTuoiPage } from "@/components/concepts/muctuoi/MucTuoiPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Mực Tươi: xưởng in (concept by BizForge)" };
export default async function MucTuoi() {
  const l = await lang();
  return (
    <div className={`cx ${mtDisplay.variable} ${mtSans.variable}`} style={{ "--cx-bg": "#FFFFFF", "--cx-ink": "#111111", "--cx-accent": "#D1006F" } as React.CSSProperties}>
      <MucTuoiPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
