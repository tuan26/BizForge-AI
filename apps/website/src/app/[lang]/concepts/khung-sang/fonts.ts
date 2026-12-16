import { Anton, Inter } from "next/font/google";

// Own module so this page preloads only its own fonts. poster display + neutral body
export const ksDisplay = Anton({ subsets: ["latin", "vietnamese"], weight: "400", variable: "--f-ks-d", display: "swap" });
export const ksSans = Inter({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-ks-s", display: "swap" });
