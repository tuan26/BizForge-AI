import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { vtDisplay, vtSans } from "./fonts";
import { VaiThoPage } from "@/components/concepts/vaitho/VaiThoPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Vải Thô: thời trang linen may tại Việt Nam (concept by BizForge)" };
export default async function VaiTho() {
  const l = await lang();
  return (
    <div className={`cx ${vtDisplay.variable} ${vtSans.variable}`} style={{ "--cx-bg": "#EDE8DF", "--cx-ink": "#1B1A17", "--cx-accent": "#A3360A" } as React.CSSProperties}>
      <VaiThoPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
