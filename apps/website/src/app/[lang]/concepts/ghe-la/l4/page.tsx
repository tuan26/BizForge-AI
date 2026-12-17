import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { geSans, geSerif } from "../fonts";
import { GheLaL4Page } from "@/components/concepts/ghela/L4Page";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Ghế Lá · Một ngày: phòng khách 3D theo giờ trong ngày (concept by BizForge)" };
export default async function Page() {
  const l = await lang();
  return (
    <div className={`cx ${geSans.variable} ${geSerif.variable}`} style={{ "--cx-bg": "#E9DFD1", "--cx-ink": "#1E2A22", "--cx-accent": "#8A4526" } as React.CSSProperties}>
      <GheLaL4Page lang={l} />
      <ConceptBadge lang={l} home="v6" tone="light" />
    </div>
  );
}
