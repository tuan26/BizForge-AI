import { EB_Garamond, Source_Sans_3 } from "next/font/google";

// Own module so this page preloads only its own fonts. classic book serif + legible sans
export const llDisplay = EB_Garamond({ subsets: ["latin", "vietnamese"], weight: ["500", "600"], variable: "--f-ll-d", display: "swap" });
export const llSans = Source_Sans_3({ subsets: ["latin", "vietnamese"], weight: ["400", "600"], variable: "--f-ll-s", display: "swap" });
