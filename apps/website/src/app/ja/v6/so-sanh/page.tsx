import type { Metadata } from "next";
import { ComparePageV6, compareV6Metadata } from "@/components/v6/site/ComparePageV6";
import { vJa } from "@/components/v6/site/fonts-ja";

export async function generateMetadata(): Promise<Metadata> { return compareV6Metadata("ja"); }
export default function Page() { return <ComparePageV6 l="ja" fontClass={vJa.variable} />; }
