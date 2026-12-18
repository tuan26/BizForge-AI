import { Anton, Chivo } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-FOOD-002 Nồi Mười Hai: tall poster condensed + sturdy grotesk
export const nmhDisplay = Anton({ subsets: ["latin", "vietnamese"], weight: "400", variable: "--f-nmh-d", display: "swap" });
export const nmhSans = Chivo({ subsets: ["latin", "vietnamese"], variable: "--f-nmh-s", display: "swap" });
