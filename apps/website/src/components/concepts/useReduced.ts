"use client";
import { useSyncExternalStore } from "react";

const Q = "(prefers-reduced-motion: reduce)";
/**
 * prefers-reduced-motion that is hydration-safe: the server and the first client render both say `false`,
 * then React re-renders with the real value. motion's useReducedMotion() reads the media query on the first
 * client render, so a component that renders a different tree for reduced motion fails hydration (React #418).
 */
export function useReduced() {
  return useSyncExternalStore(
    (cb) => { const m = matchMedia(Q); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => matchMedia(Q).matches,
    () => false,
  );
}
