import type { Metadata } from "next";
import { CalculatorPageV6, calculatorV6Metadata } from "@/components/v6/site/CalculatorPageV6";
import { vJa } from "@/components/v6/site/fonts-ja";

export async function generateMetadata(): Promise<Metadata> { return calculatorV6Metadata("ja"); }
export default function Page() { return <CalculatorPageV6 l="ja" fontClass={vJa.variable} />; }
