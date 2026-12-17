"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Short muted preview of a Motion/3D sample. Nothing is downloaded until the card is on screen (preload="none", src set late);
 * it pauses when it leaves the screen, and stays a still poster for people who prefer reduced motion or save data.
 */
export function PreviewVideo({ src, poster, alt, className = "" }: { src: string; poster: string; alt: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null), [on, setOn] = useState(false);
  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const v = ref.current;
    if (!v || saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return; // poster only
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); v.play().catch(() => {}); } else v.pause(); }, { threshold: 0.4 });
    io.observe(v); return () => io.disconnect();
  }, []);
  return <video ref={ref} className={className} poster={poster} src={on ? src : undefined} muted loop playsInline autoPlay preload="none" aria-label={alt} />;
}
