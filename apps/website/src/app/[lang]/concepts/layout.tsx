import { viOnly } from "@/lib/vi-only";
import type { Metadata } from "next";

// Portfolio concepts: fictional brands, never indexed regardless of NEXT_PUBLIC_INDEXABLE.
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function ConceptsLayout({ children }: { children: React.ReactNode }) {
  await viOnly();
  return children;
}
