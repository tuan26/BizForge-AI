import type { Metadata } from "next";
import { lang } from "next/root-params";
import { DirB } from "@/components/v6/direction/DirB";
import { DirNav } from "@/components/v6/direction/DirNav";
import { dBvp,dFraunces } from "@/components/v6/direction/fonts";

export const metadata: Metadata = { title: "V6 · Art Direction B", robots: { index: false, follow: false } };

export default async function DirectionB() {
  const l = await lang();
  return <div className={`${dBvp.variable} ${dFraunces.variable}`}><DirNav l={l} d="b" /><DirB l={l} /></div>;
}
