import type { Metadata } from "next";
import { HomeV6, homeV6Metadata } from "@/components/v6/site/HomeV6";
import { vJa } from "@/components/v6/site/fonts-ja";

export async function generateMetadata(): Promise<Metadata> { return homeV6Metadata("ja"); }
export default function Page() { return <HomeV6 l="ja" fontClass={vJa.variable} />; }
