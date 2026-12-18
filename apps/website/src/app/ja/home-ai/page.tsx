import type { Metadata } from "next";
import { aiMetadata } from "@/components/ai/Frame";
import { HomeAi } from "@/components/ai/Pages";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateMetadata(): Metadata { return aiMetadata("ja", "home"); }
export default function Page() { return <HomeAi l="ja" fontClass={vJa.variable} />; }
