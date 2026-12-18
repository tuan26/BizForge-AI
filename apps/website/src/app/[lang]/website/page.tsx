import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { aiMetadata } from "@/components/ai/Frame";
import { WebsitePage } from "@/components/ai/Pages";

// AI site (specs/010-ai-chatbot, Phase 1). VI and EN; Japanese lives in src/app/ja/website.
export async function generateMetadata(): Promise<Metadata> { return aiMetadata(await lang(), "website"); }
export default async function Page() { return <WebsitePage l={await lang()} />; }
