import { Onest, Roboto_Slab } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-PRO-001 Sổ Gọn: neutral modern sans + ledger-like slab for figures
export const sgSans = Onest({ subsets: ["latin", "vietnamese"], variable: "--f-sg-s", display: "swap" });
export const sgSlab = Roboto_Slab({ subsets: ["latin", "vietnamese"], weight: ["400", "600"], variable: "--f-sg-r", display: "swap" });
