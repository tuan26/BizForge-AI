import { Prata, Work_Sans } from "next/font/google";

// Own module so this page preloads only its own fonts. high-contrast serif + neutral grotesk
export const hsDisplay = Prata({ subsets: ["latin", "vietnamese"], weight: "400", variable: "--f-hs-d", display: "swap" });
export const hsSans = Work_Sans({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-hs-s", display: "swap" });
