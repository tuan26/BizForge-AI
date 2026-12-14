/* eslint-disable @next/next/no-img-element -- static full-page screenshot */
/** Full-page screenshot in a fixed window; hover/focus glides through the page (pure CSS, no JS). */
export function ScrollShot({ src, alt, href }: { src: string; alt: string; href: string }) {
  return (
    <a href={href} className="group block overflow-hidden rounded-[14px] bg-white shadow-[0_30px_60px_-34px_rgba(17,24,39,.4)] ring-1 ring-black/[.07]" aria-label={`${alt}: mở bản chạy thật`}>
      <div className="relative h-[clamp(320px,42vw,620px)] overflow-hidden bg-cloud">
        <img src={src} alt={alt} loading="lazy" decoding="async"
          className="absolute inset-x-0 top-0 w-full translate-y-0 transition-transform duration-[7s] ease-in-out group-hover:translate-y-[calc(-100%+clamp(320px,42vw,620px))] group-focus-visible:translate-y-[calc(-100%+clamp(320px,42vw,620px))] motion-reduce:transition-none" />
        <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-medium text-ink ring-1 ring-black/10 transition-opacity group-hover:opacity-0">Rê chuột để cuộn trang ↓</span>
      </div>
    </a>
  );
}
