import type { Metadata } from "next";
import { aiMetadata } from "@/components/ai/Frame";
import { SolutionsPage } from "@/components/ai/Pages";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateMetadata(): Metadata { return aiMetadata("ja", "solutions"); }
export default function Page() { return <SolutionsPage l="ja" fontClass={vJa.variable} />; }
