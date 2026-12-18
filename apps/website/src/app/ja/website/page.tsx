import type { Metadata } from "next";
import { aiMetadata } from "@/components/ai/Frame";
import { WebsitePage } from "@/components/ai/Pages";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateMetadata(): Metadata { return aiMetadata("ja", "website"); }
export default function Page() { return <WebsitePage l="ja" fontClass={vJa.variable} />; }
