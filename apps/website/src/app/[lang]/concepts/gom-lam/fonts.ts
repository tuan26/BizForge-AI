import { Spectral, Familjen_Grotesk } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-CRAFT-001 Gốm Lam (layout from HTML5 UP "Story", CC BY 3.0): literary serif + warm grotesk
export const gomSerif = Spectral({ subsets: ["latin", "vietnamese"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--f-gom-r", display: "swap" });
export const gomSans = Familjen_Grotesk({ subsets: ["latin", "vietnamese"], variable: "--f-gom-s", display: "swap" });
