import { Playfair_Display, Josefin_Sans } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-STAY-001 Nhà Mây: romantic high-contrast serif + geometric small caps
export const nmSerif = Playfair_Display({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--f-nm-r", display: "swap" });
export const nmSans = Josefin_Sans({ subsets: ["latin", "vietnamese"], variable: "--f-nm-s", display: "swap" });
