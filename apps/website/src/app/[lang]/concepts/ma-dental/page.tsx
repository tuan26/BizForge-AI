import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { maSans, maSerif } from "./fonts";
import { MaPage } from "@/components/concepts/ma/MaPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Mạ Dental: phòng khám nha khoa gia đình (concept by BizForge)" };
export default async function Ma() {
  const l = await lang();
  return (
    <div className={`cx ${maSans.variable} ${maSerif.variable}`} style={{ "--cx-bg": "#F3F7F5", "--cx-ink": "#0F2E2F", "--cx-accent": "#0F5C5A" } as React.CSSProperties}>
      <MaPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
