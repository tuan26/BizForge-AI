import { notFound } from "next/navigation";
import { lang } from "@/lib/root-lang";
/** Older previews (V2–V5, labs) and demo concepts exist in Vietnamese only: /en and /ja versions return 404. */
export async function viOnly() { if ((await lang()) !== "vi") notFound(); }
