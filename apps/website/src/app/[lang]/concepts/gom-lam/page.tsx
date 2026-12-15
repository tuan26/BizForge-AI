import type { Metadata } from "next";
import { lang } from "next/root-params";
import { gomSerif, gomSans } from "./fonts";
import { GomLamPage } from "@/components/concepts/gom/GomLamPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Gốm Lam: xưởng gốm và lớp nặn cuối tuần (concept by BizForge)" };
export default async function GomLam() {
  const l = await lang();
  return (
    <div className={`cx ${gomSerif.variable} ${gomSans.variable}`} style={{ "--cx-bg": "#F4EFE6", "--cx-ink": "#22201C", "--cx-accent": "#2C4A7A" } as React.CSSProperties}>
      <GomLamPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
