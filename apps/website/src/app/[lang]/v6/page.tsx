import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { HomeV6, homeV6Metadata } from "@/components/v6/site/HomeV6";

// V6 homepage, VI and EN. Japanese lives in src/app/ja (own root layout, so only /ja loads the Japanese font).
export async function generateMetadata(): Promise<Metadata> { return homeV6Metadata(await lang()); }
export default async function Page() { return <HomeV6 l={await lang()} />; }
