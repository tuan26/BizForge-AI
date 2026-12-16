import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { sgSans, sgSlab } from "./fonts";
import { SoGonPage } from "@/components/concepts/sogon/SoGonPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Sổ Gọn: kế toán độc lập cho hộ kinh doanh và công ty nhỏ (concept by BizForge)" };
export default async function SoGon() {
  const l = await lang();
  return (
    <div className={`cx ${sgSans.variable} ${sgSlab.variable}`} style={{ "--cx-bg": "#FBFAF6", "--cx-ink": "#14213D", "--cx-accent": "#1D4ED8" } as React.CSSProperties}>
      <SoGonPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
