import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { ksDisplay, ksSans } from "./fonts";
import { KhungSangPage } from "@/components/concepts/khungsang/KhungSangPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Khung Sáng: studio ảnh (concept by BizForge)" };
export default async function KhungSang() {
  const l = await lang();
  return (
    <div className={`cx ${ksDisplay.variable} ${ksSans.variable}`} style={{ "--cx-bg": "#0E0E0E", "--cx-ink": "#F4F1EA", "--cx-accent": "#FF5A36" } as React.CSSProperties}>
      <KhungSangPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
