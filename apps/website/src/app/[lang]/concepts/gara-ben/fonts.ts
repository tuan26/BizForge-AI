import { Chakra_Petch, Barlow } from "next/font/google";

// Own module so this page preloads only its own fonts. industrial display + plain sans for prices
export const gbDisplay = Chakra_Petch({ subsets: ["latin", "vietnamese"], weight: ["500", "700"], variable: "--f-gb-d", display: "swap" });
export const gbSans = Barlow({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-gb-s", display: "swap" });
