import type { Metadata } from "next";
import { aiMetadata } from "@/components/ai/Frame";
import { ChatbotPage } from "@/components/ai/Pages";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateMetadata(): Metadata { return aiMetadata("ja", "chatbot"); }
export default function Page() { return <ChatbotPage l="ja" fontClass={vJa.variable} />; }
