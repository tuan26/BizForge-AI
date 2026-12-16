import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { gbDisplay, gbSans } from "./fonts";
import { GaraBenPage } from "@/components/concepts/garaben/GaraBenPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Gara Bền: xưởng bảo dưỡng ô tô (concept by BizForge)" };
export default async function GaraBen() {
  const l = await lang();
  return (
    <div className={`cx ${gbDisplay.variable} ${gbSans.variable}`} style={{ "--cx-bg": "#14161A", "--cx-ink": "#F2F2EE", "--cx-accent": "#F5C518" } as React.CSSProperties}>
      <GaraBenPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
