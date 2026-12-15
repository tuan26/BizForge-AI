import type { Metadata } from "next";
import { lang } from "next/root-params";
import { tsuMincho, tsuGothic, langSans } from "../fonts";
import { TsuguPage } from "@/components/concepts/tsugu/TsuguPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "TSUGU 継: ベトナム進出支援 (concept by BizForge)" };
export default async function Tsugu() {
  const l = await lang();
  return (
    <div className={`cx ${tsuMincho.variable} ${tsuGothic.variable} ${langSans.variable}`} style={{ "--cx-bg": "#FFFFFF", "--cx-ink": "#141414", "--cx-accent": "#D7261E", "--f-tsu-vi": "var(--f-lang-sans)" } as React.CSSProperties}>
      <TsuguPage lang={l} />
      <ConceptBadge lang={l} home="v4" />
    </div>
  );
}
