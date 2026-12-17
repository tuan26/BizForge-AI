import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { hnDisplay, hnSans } from "./fonts";
import { HienNamPage } from "@/components/concepts/hiennam/HienNamPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";
import { SmoothScroll } from "@/components/concepts/SmoothScroll";

export const metadata: Metadata = { title: "Hiên Nam: căn hộ ven sông (concept by BizForge)" };
export default async function HienNam() {
  const l = await lang();
  return (
    <div className={`cx ${hnDisplay.variable} ${hnSans.variable}`} style={{ "--cx-bg": "#EFE9DF", "--cx-ink": "#10161B", "--cx-accent": "#B4874E", "--cx-muted": "#5D564C", "--cx-line": "rgba(16,22,27,.14)", "--cx-serif": "var(--f-hn-d)", "--cx-sans": "var(--f-hn-s)" } as React.CSSProperties}>
      <SmoothScroll />
      <HienNamPage lang={l} />
      <ConceptBadge lang={l} tone="dark" home="v6" />
    </div>
  );
}
