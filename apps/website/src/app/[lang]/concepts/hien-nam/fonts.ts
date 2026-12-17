import { Inter_Tight, Noto_Serif_Display } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-REAL-003 Hiên Nam: high-contrast display serif for the project name, tight grotesque for data and UI
export const hnDisplay = Noto_Serif_Display({ subsets: ["latin", "vietnamese"], weight: ["300", "400"], style: ["normal", "italic"], display: "swap", variable: "--f-hn-d" });
export const hnSans = Inter_Tight({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600"], display: "swap", variable: "--f-hn-s" });
