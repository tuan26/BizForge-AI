import { viOnly } from "@/lib/vi-only";
import type { Metadata } from "next";
import { LabBar } from "@/components/lab/LabBar";

// V4 lab: visual directions for Founder review. Never indexed; V3 stays untouched for rollback.
export const metadata: Metadata = { title: "BizForge V4: phòng thử nghiệm", robots: { index: false, follow: false } };
export default async function LabLayout({ children }: { children: React.ReactNode }) {
  await viOnly();
  return <>{children}<LabBar /></>;
}
