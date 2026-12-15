import { Be_Vietnam_Pro, Bricolage_Grotesque, Fraunces, Manrope } from "next/font/google";
// Direction pages preload only their own faces (each direction is its own route), so text does not reflow after first paint (CLS).
// Same CSS variable names as the lab: the innermost class wins.
export const dManrope = Manrope({ subsets: ["latin", "vietnamese"], display: "swap", variable: "--f-manrope" });
export const dBvp = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], display: "swap", weight: ["400", "500", "600"], variable: "--f-bvp" });
export const dBrico = Bricolage_Grotesque({ subsets: ["latin", "vietnamese"], display: "swap", axes: ["opsz", "wdth"], variable: "--f-brico" });
export const dFraunces = Fraunces({ subsets: ["latin", "vietnamese"], display: "swap", axes: ["opsz", "SOFT"], style: ["normal", "italic"], variable: "--f-fraunces" });
