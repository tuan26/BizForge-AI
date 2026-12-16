import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { lmDisplay, lmSerif } from "./fonts";
import { LoiMonPage } from "@/components/concepts/loimon/LoiMonPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Lối Mòn: tour đi bộ đường dài ở Hà Giang (concept by BizForge)" };
export default async function LoiMon() {
  const l = await lang();
  return (
    <div className={`cx ${lmDisplay.variable} ${lmSerif.variable}`} style={{ "--cx-bg": "#F1EDE4", "--cx-ink": "#1E2620", "--cx-accent": "#B23A1E" } as React.CSSProperties}>
      <LoiMonPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
