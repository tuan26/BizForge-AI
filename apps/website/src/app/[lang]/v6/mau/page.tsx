import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { ShowroomPageV6, showroomV6Metadata } from "@/components/v6/site/ShowroomPageV6";

// V6 showroom with URL filters, VI and EN (Japanese: src/app/ja/v6/mau).
export async function generateMetadata(): Promise<Metadata> { return showroomV6Metadata(await lang()); }
export default async function Page() { return <ShowroomPageV6 l={await lang()} />; }
