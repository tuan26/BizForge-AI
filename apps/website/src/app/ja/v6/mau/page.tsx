import type { Metadata } from "next";
import { ShowroomPageV6, showroomV6Metadata } from "@/components/v6/site/ShowroomPageV6";
import { vJa } from "@/components/v6/site/fonts-ja";

export async function generateMetadata(): Promise<Metadata> { return showroomV6Metadata("ja"); }
export default function Page() { return <ShowroomPageV6 l="ja" fontClass={vJa.variable} />; }
