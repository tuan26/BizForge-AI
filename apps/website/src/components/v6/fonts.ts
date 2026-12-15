import { Be_Vietnam_Pro, Bricolage_Grotesque, Fraunces, Inter, Manrope } from "next/font/google";
// V6 Typography Lab: every face is OFL 1.1 (Google Fonts), self-hosted by next/font at build time, with the Vietnamese subset.
// preload: false so a visitor downloads only the faces of the option on screen (the lab must not distort payload numbers).
// next/font needs literal options (no spreads).
export const beVietnam = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700"], variable: "--f-bvp" });
export const inter = Inter({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, axes: ["opsz"], variable: "--f-inter" });
export const manrope = Manrope({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, variable: "--f-manrope" });
export const bricolage = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, axes: ["opsz", "wdth"], variable: "--f-brico" });
export const fraunces = Fraunces({ subsets: ["latin", "vietnamese"], display: "swap", preload: false, axes: ["opsz", "SOFT"], style: ["normal", "italic"], variable: "--f-fraunces" });
export const v6FontVars = [beVietnam, inter, manrope, bricolage, fraunces].map((f) => f.variable).join(" ");
