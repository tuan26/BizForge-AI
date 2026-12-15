import type { Metadata } from "next";
import { lang } from "next/root-params";
import { hekSans, hekMono } from "../fonts";
import { HekuraPage } from "@/components/concepts/hekura/HekuraPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Hekura Precision: gia công CNC (concept by BizForge)" };
export default async function Hekura() {
  const l = await lang();
  return (
    <div className={`cx ${hekSans.variable} ${hekMono.variable}`} style={{ "--cx-bg": "#EEF0F3", "--cx-ink": "#0B1220", "--cx-accent": "#2340FF" } as React.CSSProperties}>
      <HekuraPage lang={l} />
      <ConceptBadge lang={l} home="v4" />
    </div>
  );
}
