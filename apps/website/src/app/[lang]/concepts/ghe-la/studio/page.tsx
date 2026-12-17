import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { StudioShot } from "@/components/concepts/ghela/StudioShot";

// Internal render stage (BF_STUDIO=1 only): produces the Ghế Lá product stills used by the Starter/L1/L2 pages.
export const metadata: Metadata = { robots: { index: false, follow: false } };
export default function Page() {
  if (process.env.BF_STUDIO !== "1") notFound();
  return <StudioShot />;
}
