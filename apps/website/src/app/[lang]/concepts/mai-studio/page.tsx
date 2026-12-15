import type { Metadata } from "next";
import { lang } from "next/root-params";
import { maiSans, maiMono } from "./fonts";
import { MaiPage } from "@/components/concepts/mai/MaiPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Mái Studio: kiến trúc nhà ở và quán nhỏ (concept by BizForge)" };
export default async function MaiStudio() {
  const l = await lang();
  return (
    <div className={`cx ${maiSans.variable} ${maiMono.variable}`} style={{ "--cx-bg": "#FFFFFF", "--cx-ink": "#1A1A18", "--cx-accent": "#2F6B5A" } as React.CSSProperties}>
      <MaiPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
