import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { hmDisplay, hmSans } from "./fonts";
import { HatMayPage } from "@/components/concepts/hatmay/HatMayPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";
import { SmoothScroll } from "@/components/concepts/SmoothScroll";

export const metadata: Metadata = { title: "Hạt Mây: roastery cà phê Cầu Đất (concept by BizForge)" };
export default async function HatMay() {
  const l = await lang();
  return (
    <div className={`cx ${hmDisplay.variable} ${hmSans.variable}`} style={{ "--cx-bg": "#120C09", "--cx-ink": "#F3E2C8", "--cx-accent": "#E9B77A", "--cx-muted": "rgba(243,226,200,.7)", "--cx-line": "rgba(243,226,200,.15)", "--cx-serif": "var(--f-hm-d)", "--cx-sans": "var(--f-hm-m)" } as React.CSSProperties}>
      <SmoothScroll />
      <HatMayPage lang={l} />
      <ConceptBadge lang={l} tone="dark" home="v6" />
    </div>
  );
}
