import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { SampleV6, sampleV6Metadata, sampleV6Params } from "@/components/v6/site/SampleV6";

// V6 sample detail, VI and EN (Japanese: src/app/ja/v6/mau/[code]).
export function generateStaticParams() { return sampleV6Params(); }
export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> { return sampleV6Metadata(await lang(), (await params).code); }
export default async function Page({ params }: { params: Promise<{ code: string }> }) { return <SampleV6 l={await lang()} code={(await params).code} />; }
