import { viOnly } from "@/lib/vi-only";
// Kept in Vietnamese only, for comparison and rollback.
export default async function Layout({ children }: { children: React.ReactNode }) { await viOnly(); return children; }
