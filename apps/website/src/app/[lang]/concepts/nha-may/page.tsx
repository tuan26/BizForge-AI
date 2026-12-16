import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { nmSerif, nmSans } from "./fonts";
import { NhaMayPage } from "@/components/concepts/nhamay/NhaMayPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Nhà Mây: homestay trên đồi ở Đà Lạt (concept by BizForge)" };
export default async function NhaMay() {
  const l = await lang();
  return (
    <div className={`cx ${nmSerif.variable} ${nmSans.variable}`} style={{ "--cx-bg": "#F2EEE8", "--cx-ink": "#20262E", "--cx-accent": "#3F5A4A" } as React.CSSProperties}>
      <NhaMayPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
