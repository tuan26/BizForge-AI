import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { geSans, geSerif } from "./fonts";
import { GheLaPage } from "@/components/concepts/ghela/GheLaPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Ghế Lá N°1: ghế thư giãn, xem và tuỳ chọn 3D (concept by BizForge)" };
export default async function GheLa() {
  const l = await lang();
  return (
    <div className={`cx ${geSans.variable} ${geSerif.variable}`} style={{ "--cx-bg": "#E3DCD0", "--cx-ink": "#1E2A22", "--cx-accent": "#1E2A22" } as React.CSSProperties}>
      <GheLaPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
