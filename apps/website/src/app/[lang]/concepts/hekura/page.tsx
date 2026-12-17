import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { hekSans, hekMono } from "./fonts";
import { HekuraPage } from "@/components/concepts/hekura/HekuraPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Hekura Precision: gia công CNC, bích nối 3D (concept by BizForge)" };
export default async function Hekura() {
  const l = await lang();
  return (
    <div className={`cx ${hekSans.variable} ${hekMono.variable}`} style={{ "--cx-bg": "#0D1015", "--cx-ink": "#FFFFFF", "--cx-accent": "#2340FF" } as React.CSSProperties}>
      <HekuraPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
