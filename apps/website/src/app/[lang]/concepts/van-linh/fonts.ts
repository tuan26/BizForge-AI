import { Be_Vietnam_Pro, Bricolage_Grotesque } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-REAL-002 Vân Lĩnh: condensed-to-wide grotesque (wdth/wght follow scroll) + quiet sans
export const vlDisplay = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], display: "swap", axes: ["opsz", "wdth"], variable: "--f-vl-d" });
export const vlSans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500"], display: "swap", variable: "--f-vl-s" });
