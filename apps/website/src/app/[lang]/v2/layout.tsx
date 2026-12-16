import { viOnly } from "@/lib/vi-only";
import type { Metadata } from "next";

// Design previews: never indexed, regardless of NEXT_PUBLIC_INDEXABLE.
export const metadata: Metadata = {
  title: "BizForge V2: bản xem trước thiết kế",
  robots: { index: false, follow: false },
};

export default async function V2Layout({ children }: { children: React.ReactNode }) {
  await viOnly();
  return children;
}
