import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { aiMetadata } from "@/components/ai/Frame";
import { SolutionsPage } from "@/components/ai/Pages";

// AI site (specs/010-ai-chatbot, Phase 1). VI and EN; Japanese lives in src/app/ja/ai-solutions.
export async function generateMetadata(): Promise<Metadata> { return aiMetadata(await lang(), "solutions"); }
export default async function Page() { return <SolutionsPage l={await lang()} />; }
