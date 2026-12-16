import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { bbSerif, bbHand } from "./fonts";
import { BotBoPage } from "@/components/concepts/botbo/BotBoPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Bột & Bơ: tiệm bánh kem đặt trước (concept by BizForge)" };
export default async function BotBo() {
  const l = await lang();
  return (
    <div className={`cx ${bbSerif.variable} ${bbHand.variable}`} style={{ "--cx-bg": "#FBF3EA", "--cx-ink": "#3A2418", "--cx-accent": "#B4475A" } as React.CSSProperties}>
      <BotBoPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
