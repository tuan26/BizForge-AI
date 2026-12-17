import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { tramDisplay, tramSans } from "./fonts";
import { TramPage } from "@/components/concepts/tram/TramPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";
import { SmoothScroll } from "@/components/concepts/SmoothScroll";

export const metadata: Metadata = { title: "Mạch Trầm: tinh dầu trầm hương (concept by BizForge)" };
export default async function MachTram() {
  const l = await lang();
  return (
    <div className={`cx ${tramDisplay.variable} ${tramSans.variable}`} style={{ "--cx-bg": "#16110D", "--cx-ink": "#F3E9DC", "--cx-accent": "#C9A266", "--cx-muted": "rgba(243,233,220,.65)", "--cx-line": "rgba(243,233,220,.15)", "--cx-serif": "var(--f-tram-d)", "--cx-sans": "var(--f-tram-s)" } as React.CSSProperties}>
      <SmoothScroll />
      <TramPage lang={l} />
      <ConceptBadge lang={l} tone="dark" home="v6" />
    </div>
  );
}
