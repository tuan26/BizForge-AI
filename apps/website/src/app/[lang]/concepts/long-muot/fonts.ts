import { Baloo_2, Mali } from "next/font/google";

// Own module so this page preloads only its own fonts. rounded heavy display + handwritten-friendly body
export const lmtDisplay = Baloo_2({ subsets: ["latin", "vietnamese"], weight: ["600", "800"], variable: "--f-lmt-d", display: "swap" });
export const lmtSans = Mali({ subsets: ["latin", "vietnamese"], weight: ["400", "600"], variable: "--f-lmt-s", display: "swap" });
