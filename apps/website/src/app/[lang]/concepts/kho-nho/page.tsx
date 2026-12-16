import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { knSans, knMono } from "./fonts";
import { KhoNhoPage } from "@/components/concepts/khonho/KhoNhoPage";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";

export const metadata: Metadata = { title: "Kho Nhỏ: phần mềm quản lý kho cho cửa hàng nhỏ (concept by BizForge)" };
export default async function KhoNho() {
  const l = await lang();
  return (
    <div className={`cx ${knSans.variable} ${knMono.variable}`} style={{ "--cx-bg": "#FFFFFF", "--cx-ink": "#0B1220", "--cx-accent": "#4F46E5" } as React.CSSProperties}>
      <KhoNhoPage lang={l} />
      <ConceptBadge lang={l} home="v6" />
    </div>
  );
}
