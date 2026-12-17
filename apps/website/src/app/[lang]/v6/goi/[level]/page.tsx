import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { PackageV6, packageV6Metadata, packageV6Params } from "@/components/v6/site/PackageV6";

// V6 package detail, VI and EN (Japanese: src/app/ja/v6/goi/[level]).
export function generateStaticParams() { return packageV6Params(); }
export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> { return packageV6Metadata(await lang(), (await params).level); }
export default async function Page({ params }: { params: Promise<{ level: string }> }) { return <PackageV6 l={await lang()} level={(await params).level} />; }
