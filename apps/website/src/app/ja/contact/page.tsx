import type { Metadata } from "next";
import { aiMetadata } from "@/components/ai/Frame";
import { ContactPage } from "@/components/ai/Pages";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateMetadata(): Metadata { return aiMetadata("ja", "contact"); }
export default function Page() { return <ContactPage l="ja" fontClass={vJa.variable} />; }
