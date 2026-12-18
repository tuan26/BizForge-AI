import type { Metadata } from "next";
import { aiMetadata } from "@/components/ai/Frame";
import { PricingPage } from "@/components/ai/Pages";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateMetadata(): Metadata { return aiMetadata("ja", "pricing"); }
export default function Page() { return <PricingPage l="ja" fontClass={vJa.variable} />; }
