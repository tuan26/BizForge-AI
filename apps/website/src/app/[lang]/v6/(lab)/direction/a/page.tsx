import type { Metadata } from "next";
import { lang } from "next/root-params";
import { DirA } from "@/components/v6/direction/DirA";
import { DirNav } from "@/components/v6/direction/DirNav";
import { dManrope,dBvp } from "@/components/v6/direction/fonts";

export const metadata: Metadata = { title: "V6 · Art Direction A", robots: { index: false, follow: false } };

export default async function DirectionA() {
  const l = await lang();
  return <div className={`${dManrope.variable} ${dBvp.variable}`}><DirNav l={l} d="a" /><DirA l={l} /></div>;
}
