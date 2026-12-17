import { Be_Vietnam_Pro, Fraunces } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-BEAUTY-002 Mạch Trầm: soft variable serif (wght/SOFT/opsz drive the live wordmark) + quiet sans
export const tramDisplay = Fraunces({ subsets: ["latin", "vietnamese"], display: "swap", axes: ["opsz", "SOFT"], style: ["normal", "italic"], variable: "--f-tram-d" });
export const tramSans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["300", "400", "500"], display: "swap", variable: "--f-tram-s" });
