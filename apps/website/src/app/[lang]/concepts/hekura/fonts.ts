import { JetBrains_Mono, Space_Grotesk } from "next/font/google";

// Own module: next/font preloads every font declared in an imported module, so each concept declares only its own.
// BF-CORP-001 Hekura: engineered grotesk + mono for measurements only
export const hekSans = Space_Grotesk({ subsets: ["latin", "vietnamese"], variable: "--f-hek-s", display: "swap" });
export const hekMono = JetBrains_Mono({ subsets: ["latin", "vietnamese"], variable: "--f-hek-m", display: "swap" });
