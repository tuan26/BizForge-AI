import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { aiMetadata } from "@/components/ai/Frame";
import { AboutPage } from "@/components/ai/Pages";

// AI site (specs/010-ai-chatbot, Phase 1). VI and EN; Japanese lives in src/app/ja/about.
export async function generateMetadata(): Promise<Metadata> { return aiMetadata(await lang(), "about"); }
export default async function Page() { return <AboutPage l={await lang()} />; }
