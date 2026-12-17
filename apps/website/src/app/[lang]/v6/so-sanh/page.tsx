import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { ComparePageV6, compareV6Metadata } from "@/components/v6/site/ComparePageV6";

// Same brand at five design levels (VI and EN; Japanese: src/app/ja/v6/so-sanh).
export async function generateMetadata(): Promise<Metadata> { return compareV6Metadata(await lang()); }
export default async function Page() { return <ComparePageV6 l={await lang()} />; }
