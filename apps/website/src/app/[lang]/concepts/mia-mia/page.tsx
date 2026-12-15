import type { Metadata } from "next";
import { lang } from "next/root-params";
import { miaDisplay, miaSans } from "../fonts";
import { MiaPage } from "@/components/concepts/mia/MiaPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Mía Mía: nước mía ép lạnh (concept by BizForge)" };
export default async function Mia() {
  const l = await lang();
  return (
    <div className={`cx ${miaDisplay.variable} ${miaSans.variable}`} style={{ "--cx-bg": "#C6F04F", "--cx-ink": "#0E2A12", "--cx-accent": "#0E2A12" } as React.CSSProperties}>
      <MiaPage lang={l} />
      <ConceptBadge lang={l} home="v4" />
    </div>
  );
}
