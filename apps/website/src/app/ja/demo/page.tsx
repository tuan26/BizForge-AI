import type { Metadata } from "next";
import { aiMetadata } from "@/components/ai/Frame";
import { DemoPage } from "@/components/ai/Pages";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateMetadata(): Metadata { return aiMetadata("ja", "demo"); }
export default function Page() { return <DemoPage l="ja" fontClass={vJa.variable} />; }
