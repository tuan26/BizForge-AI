/* eslint-disable @next/next/no-img-element -- static-first: pre-sized WebP renditions, no image server needed */
import { photos, type PhotoName } from "./photos";

type Props = { name: PhotoName; alt: string; sizes: string; className?: string; priority?: boolean; style?: React.CSSProperties };

/** Responsive WebP from tools/render/export.py. Background = average colour so the frame never flashes white. */
export function Photo({ name, alt, sizes, className, priority, style }: Props) {
  const p = photos[name];
  return (
    <img
      src={`/concepts/${name}-${p.widths[Math.min(1, p.widths.length - 1)]}.webp`}
      srcSet={p.widths.map((w) => `/concepts/${name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={{ backgroundColor: p.color, ...style }}
    />
  );
}
