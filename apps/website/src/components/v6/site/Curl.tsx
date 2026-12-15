import { TAIL } from "@/components/v3/logo-paths";
/** The squirrel's tail on its own: BizForge's graphic motif (link arrows, loaders, section marks). Decorative only. */
export function Curl({ className = "", fill = "#FF5B1F" }: { className?: string; fill?: string }) {
  return <svg viewBox="3 2 32 34" aria-hidden className={className}><path d={TAIL} fill={fill} /></svg>;
}
