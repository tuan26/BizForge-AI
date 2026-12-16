import { Big_Shoulders, Saira } from "next/font/google";

// Own module so this page preloads only its own fonts. tall poster display + technical sans
export const mtDisplay = Big_Shoulders({ subsets: ["latin", "vietnamese"], weight: ["700", "900"], variable: "--f-mt-d", display: "swap" });
export const mtSans = Saira({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-mt-s", display: "swap" });
