import { Grandstander, Be_Vietnam_Pro } from "next/font/google";

// Own module so this page preloads only its own fonts.
// BF-CREATOR-001 Chảo Nhỏ: bouncy rounded display + clean Vietnamese-first text face
export const cnDisplay = Grandstander({ subsets: ["latin", "vietnamese"], weight: ["600", "800"], variable: "--f-cn-d", display: "swap" });
export const cnSans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-cn-s", display: "swap" });
