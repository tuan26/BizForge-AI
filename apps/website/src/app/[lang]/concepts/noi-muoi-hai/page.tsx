import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { nmhDisplay, nmhSans } from "./fonts";
import { NoiMuoiHaiPage } from "@/components/concepts/noimuoihai/NoiMuoiHaiPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Nồi Mười Hai: phở ninh mười hai giờ (concept by BizForge)" };
export default async function NoiMuoiHai() {
  const l = await lang();
  return (
    <div className={`cx ${nmhDisplay.variable} ${nmhSans.variable}`} style={{ "--cx-bg": "#F4ECDD", "--cx-ink": "#24170F", "--cx-accent": "#C8382A" } as React.CSSProperties}>
      <NoiMuoiHaiPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
