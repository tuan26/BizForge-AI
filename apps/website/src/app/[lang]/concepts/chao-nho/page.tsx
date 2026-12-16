import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { cnDisplay, cnSans } from "./fonts";
import { ChaoPage } from "@/components/concepts/chao/ChaoPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Chảo Nhỏ: kênh nấu ăn và media kit cho nhãn hàng (concept by BizForge)" };
export default async function ChaoNho() {
  const l = await lang();
  return (
    <div className={`cx ${cnDisplay.variable} ${cnSans.variable}`} style={{ "--cx-bg": "#FFF6E9", "--cx-ink": "#2B1B12", "--cx-accent": "#C23C14" } as React.CSSProperties}>
      <ChaoPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
