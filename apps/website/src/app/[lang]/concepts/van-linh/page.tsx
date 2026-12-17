import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { vlDisplay, vlSans } from "./fonts";
import { VanLinhPage } from "@/components/concepts/vanlinh/VanLinhPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";
import { SmoothScroll } from "@/components/concepts/SmoothScroll";

export const metadata: Metadata = { title: "Vân Lĩnh: khu nghỉ dưỡng đồi thông (concept by BizForge)" };
export default async function VanLinh() {
  const l = await lang();
  return (
    <div className={`cx ${vlDisplay.variable} ${vlSans.variable}`} style={{ "--cx-bg": "#F4EFE6", "--cx-ink": "#1E2A22", "--cx-accent": "#E3A857", "--cx-muted": "#5B5141", "--cx-line": "rgba(30,42,34,.15)", "--cx-serif": "var(--f-vl-d)", "--cx-sans": "var(--f-vl-s)" } as React.CSSProperties}>
      <SmoothScroll />
      <VanLinhPage lang={l} />
      <ConceptBadge lang={l} tone="dark" home="v6" />
    </div>
  );
}
