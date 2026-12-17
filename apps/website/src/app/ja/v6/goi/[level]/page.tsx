import type { Metadata } from "next";
import { PackageV6, packageV6Metadata, packageV6Params } from "@/components/v6/site/PackageV6";
import { vJa } from "@/components/v6/site/fonts-ja";

export function generateStaticParams() { return packageV6Params(); }
export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> { return packageV6Metadata("ja", (await params).level); }
export default async function Page({ params }: { params: Promise<{ level: string }> }) { return <PackageV6 l="ja" level={(await params).level} fontClass={vJa.variable} />; }
