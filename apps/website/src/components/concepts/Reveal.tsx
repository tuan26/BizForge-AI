"use client";
import { useEffect, useRef } from "react";

/**
 * Progressive-enhancement entrance (18px rise + fade, once).
 * Content is VISIBLE by default: server HTML, no-JS, failed JS, print, and full-page screenshot tools
 * that capture without scrolling. The effect only arms on the visitor's first scroll, and only for
 * elements still below the viewport (hiding them is invisible to the visitor). They are revealed by
 * IntersectionObserver or a scroll position check (covers jumps the observer can miss).
 * prefers-reduced-motion: never hidden.
 */
export function Reveal({ children, delay = 0, className, as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" | "section" | "figure" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let io: IntersectionObserver | undefined; let raf = 0;
    const show = () => { el.dataset.reveal = "in"; io?.disconnect(); removeEventListener("scroll", check); cancelAnimationFrame(raf); };
    const check = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => el.getBoundingClientRect().top < innerHeight * 0.95 && show()); };
    const arm = () => {
      if (el.getBoundingClientRect().top < innerHeight * 1.05) return; // on or above screen: leave visible
      el.style.transitionDelay = `${delay}s`; el.dataset.reveal = "out";
      io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && show(), { rootMargin: "0px 0px -8% 0px" });
      io.observe(el); addEventListener("scroll", check, { passive: true });
    };
    addEventListener("scroll", arm, { passive: true, once: true });
    return () => { removeEventListener("scroll", arm); io?.disconnect(); removeEventListener("scroll", check); cancelAnimationFrame(raf); };
  }, [delay]);
  const Tag = as as "div";
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
