import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { CalculatorPageV6, calculatorV6Metadata } from "@/components/v6/site/CalculatorPageV6";

// Customer Cost Calculator, VI and EN (Japanese: src/app/ja/v6/tinh-gia).
export async function generateMetadata(): Promise<Metadata> { return calculatorV6Metadata(await lang()); }
export default async function Page() { return <CalculatorPageV6 l={await lang()} />; }
