import type { Metadata } from "next";
import { lang } from "next/root-params";
import { DirC } from "@/components/v6/direction/DirC";
import { DirNav } from "@/components/v6/direction/DirNav";
import { dBrico,dBvp } from "@/components/v6/direction/fonts";

export const metadata: Metadata = { title: "V6 · Art Direction C", robots: { index: false, follow: false } };

export default async function DirectionC() {
  const l = await lang();
  return <div className={`${dBrico.variable} ${dBvp.variable}`}><DirNav l={l} d="c" /><DirC l={l} /></div>;
}
