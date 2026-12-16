import { Yeseva_One, Raleway } from "next/font/google";

// Own module so this page preloads only its own fonts. elegant display + light geometric sans
export const pgDisplay = Yeseva_One({ subsets: ["latin", "vietnamese"], weight: "400", variable: "--f-pg-d", display: "swap" });
export const pgSans = Raleway({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-pg-s", display: "swap" });
