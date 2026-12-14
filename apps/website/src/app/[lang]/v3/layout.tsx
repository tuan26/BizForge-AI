import type { Metadata } from "next";

// Design preview: never indexed until the Founder approves V3.
export const metadata: Metadata = { title: "BizForge V3: bản xem trước", robots: { index: false, follow: false } };
export default function V3Layout({ children }: { children: React.ReactNode }) { return children; }
