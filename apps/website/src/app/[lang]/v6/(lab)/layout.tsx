import { viOnly } from "@/lib/vi-only";
import { v6FontVars } from "@/components/v6/fonts";
// V6 experiments (Phase 1): Typography Lab and three Art Direction concepts. Uses V5 tokens (.v5) so only type and layout change.
export default async function V6Layout({ children }: { children: React.ReactNode }) {
  await viOnly();
  return <div className={`v5 ${v6FontVars} min-h-dvh overflow-x-clip`}>{children}</div>;
}
