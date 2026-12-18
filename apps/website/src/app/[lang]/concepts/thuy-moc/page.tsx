import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { tmSerif, tmSans } from "./fonts";
import { ThuyMocPage } from "@/components/concepts/thuymoc/ThuyMocPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Thuỷ Mộc: nhà tắm thảo mộc ở Huế (concept by BizForge)" };
export default async function ThuyMoc() {
  const l = await lang();
  return (
    <div className={`cx ${tmSerif.variable} ${tmSans.variable}`} style={{ "--cx-bg": "#EFE9DD", "--cx-ink": "#1F2A24", "--cx-accent": "#5E7A5A" } as React.CSSProperties}>
      <ThuyMocPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
