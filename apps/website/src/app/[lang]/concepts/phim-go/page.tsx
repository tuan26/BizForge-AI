import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { pgDisplay, pgSans } from "./fonts";
import { PhimGoPage } from "@/components/concepts/phimgo/PhimGoPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Phím Gỗ: trường nhạc (concept by BizForge)" };
export default async function PhimGo() {
  const l = await lang();
  return (
    <div className={`cx ${pgDisplay.variable} ${pgSans.variable}`} style={{ "--cx-bg": "#FAF6EF", "--cx-ink": "#22180F", "--cx-accent": "#7A3E1D" } as React.CSSProperties}>
      <PhimGoPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
