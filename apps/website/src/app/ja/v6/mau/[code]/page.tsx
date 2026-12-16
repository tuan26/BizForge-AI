import type { Metadata } from "next";
import { SampleV6, sampleV6Metadata, sampleV6Params } from "@/components/v6/site/SampleV6";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateStaticParams() { return sampleV6Params(); }
export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> { return sampleV6Metadata("ja", (await params).code); }
export default async function Page({ params }: { params: Promise<{ code: string }> }) { return <SampleV6 l="ja" code={(await params).code} fontClass={vJa.variable} />; }
