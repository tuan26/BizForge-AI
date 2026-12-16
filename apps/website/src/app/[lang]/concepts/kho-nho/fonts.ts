import { Montserrat, JetBrains_Mono } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-TECH-001 Kho Nhỏ: product-UI sans + mono for SKUs and numbers
export const knSans = Montserrat({ subsets: ["latin", "vietnamese"], variable: "--f-kn-s", display: "swap" });
export const knMono = JetBrains_Mono({ subsets: ["latin", "vietnamese"], weight: ["400", "500"], variable: "--f-kn-m", display: "swap" });
