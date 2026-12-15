import type { Metadata } from "next";
import { lang } from "next/root-params";
import { hatSans, hatHand } from "../fonts";
import { HatChuPage } from "@/components/concepts/hatchu/HatChuPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Hạt Chữ: tiếng Anh cho trẻ (concept by BizForge)" };
export default async function HatChu() {
  const l = await lang();
  return (
    <div className={`cx ${hatSans.variable} ${hatHand.variable}`} style={{ "--cx-bg": "#FFFFFF", "--cx-ink": "#1B1035", "--cx-accent": "#6C3BFF" } as React.CSSProperties}>
      <HatChuPage lang={l} />
      <ConceptBadge lang={l} home="v4" />
    </div>
  );
}
