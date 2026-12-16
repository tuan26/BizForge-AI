import { Comfortaa, Be_Vietnam_Pro } from "next/font/google";

// Own module so this page preloads only its own fonts. round geometric display + Vietnamese-first sans
export const ngDisplay = Comfortaa({ subsets: ["latin", "vietnamese"], weight: ["600", "700"], variable: "--f-ng-d", display: "swap" });
export const ngSans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], variable: "--f-ng-s", display: "swap" });
