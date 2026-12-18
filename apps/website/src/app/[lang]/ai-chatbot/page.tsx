import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { aiMetadata } from "@/components/ai/Frame";
import { ChatbotPage } from "@/components/ai/Pages";

// AI site (specs/010-ai-chatbot, Phase 1). VI and EN; Japanese lives in src/app/ja/ai-chatbot.
export async function generateMetadata(): Promise<Metadata> { return aiMetadata(await lang(), "chatbot"); }
export default async function Page() { return <ChatbotPage l={await lang()} />; }
