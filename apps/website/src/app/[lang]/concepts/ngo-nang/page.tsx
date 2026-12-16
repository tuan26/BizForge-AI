import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { nnDisplay, nnSans } from "./fonts";
import { NgoNangPage } from "@/components/concepts/ngonang/NgoNangPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Ngõ Nắng: môi giới căn hộ nhỏ ở Sài Gòn (concept by BizForge)" };
export default async function NgoNang() {
  const l = await lang();
  return (
    <div className={`cx ${nnDisplay.variable} ${nnSans.variable}`} style={{ "--cx-bg": "#FFFDF7", "--cx-ink": "#1A1A1A", "--cx-accent": "#7A4F00" } as React.CSSProperties}>
      <NgoNangPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
