import type { Metadata } from "next";
import { aiMetadata } from "@/components/ai/Frame";
import { AboutPage } from "@/components/ai/Pages";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateMetadata(): Metadata { return aiMetadata("ja", "about"); }
export default function Page() { return <AboutPage l="ja" fontClass={vJa.variable} />; }
