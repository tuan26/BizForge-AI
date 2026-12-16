import { Manrope, Fraunces } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-DENTAL-001 Mạ Dental: calm clinical grotesk + soft serif for reassurance lines
export const maSans = Manrope({ subsets: ["latin", "vietnamese"], variable: "--f-ma-s", display: "swap" });
export const maSerif = Fraunces({ subsets: ["latin", "vietnamese"], weight: ["400"], style: ["normal", "italic"], variable: "--f-ma-r", display: "swap" });
