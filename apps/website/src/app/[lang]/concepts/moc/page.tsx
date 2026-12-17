import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { mocSerif, mocSans } from "./fonts";
import { Photo } from "@/components/concepts/Photo";
import { Reveal } from "@/components/concepts/Reveal";
import { SmoothScroll } from "@/components/concepts/SmoothScroll";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";
import { TastingMenu } from "@/components/concepts/moc/TastingMenu";
import { Reservation } from "@/components/concepts/moc/Reservation";

export const metadata: Metadata = { title: "Mộc: Vietnamese Tasting Room (concept by BizForge)" };

const vars = {
  "--cx-bg": "#F5F0E7", "--cx-ink": "#1C1512", "--cx-muted": "#6E6259", "--cx-accent": "#7A1A14",
  "--cx-celadon": "#52705B", "--cx-line": "rgba(28,21,18,.15)", "--cx-serif": "var(--f-moc-serif)", "--cx-sans": "var(--f-moc-sans)",
} as React.CSSProperties;
const label = "text-[11px] font-medium uppercase tracking-[0.18em] [font-stretch:85%]";

const rice = [
  { k: "Gạo mới", d: "Đông · ST, nấu nồi đất", c: "#F3EEE3", g: "#E6DDCB" },
  { k: "Gạo lứt đỏ", d: "Xuân · ngâm 6 giờ", c: "#B77A5E", g: "#8E5540" },
  { k: "Nếp cẩm", d: "Hạ · đồ xôi, ăn cùng chè", c: "#4A2A3A", g: "#2E1825" },
  { k: "Gạo tám", d: "Thu · nấu bằng nồi gang", c: "#ECE6D6", g: "#D6CCB5" },
];
const night = [["17:45", "Đón khách, trà sen nguội"], ["18:00", "Món 1–4, khai vị và canh"], ["18:50", "Món 5–8, món chính theo mùa"], ["19:40", "Món thứ chín: cơm"], ["20:00", "Tráng miệng, trà, tiễn khách"]];
// Deterministic rice grains: a top-down bowl of rotated ellipses with a soft highlight.
const seed = (n: number) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
function Grains({ c, g }: { c: string; g: string }) {
  const id = c.slice(1);
  // One 24×24 tile of tightly packed grains (two offset rows per cell), repeated across the bowl.
  const pts = Array.from({ length: 64 }, (_, k) => [((k % 8) + seed(k) * 0.6) * 3, (Math.floor(k / 8) + seed(k + 50) * 0.6) * 3, seed(k + 77) * 180, 0.9 + seed(k + 5) * 0.3]);
  return (
    <svg viewBox="0 0 100 100" className="size-full rounded-full">
      <defs>
        <pattern id={`gp-${id}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <rect width="24" height="24" fill={g} />
          {pts.flatMap(([x, y, rot, sc], k) => [-24, 0, 24].flatMap((dx) => [-24, 0, 24].map((dy) => [x + dx, y + dy, rot, sc, k, dx, dy]))).filter(([x, y]) => x > -3 && x < 27 && y > -3 && y < 27).map(([x, y, rot, sc, k, dx, dy]) => <ellipse key={`${k}${dx}${dy}`} cx={x} cy={y} rx={2.3 * sc} ry={1.05 * sc} transform={`rotate(${rot} ${x} ${y})`} fill={c} stroke={g} strokeWidth=".2" />)}
        </pattern>
        <radialGradient id={`gl-${id}`} cx="38%" cy="32%" r="70%"><stop offset="0" stopColor="#fff" stopOpacity=".3" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".3" /></radialGradient>
      </defs>
      <circle cx="50" cy="50" r="50" fill={`url(#gp-${id})`} />
      <circle cx="50" cy="50" r="50" fill={`url(#gl-${id})`} />
    </svg>
  );
}

export default async function Moc() {
  const l = await lang();
  return (
    <div className={`cx ${mocSerif.variable} ${mocSans.variable} min-h-dvh`} style={vars}>
      <SmoothScroll />
      <header className="border-b border-[var(--cx-line)]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10">
          <a href="#" className="serif text-[26px] italic leading-none">Mộc</a>
          <nav className={`hidden gap-8 md:flex ${label}`} aria-label="Điều hướng">
            <a href="#thuc-don" className="hover:text-[var(--cx-accent)]">Thực đơn</a>
            <a href="#gao" className="hover:text-[var(--cx-accent)]">Câu chuyện</a>
            <a href="#dat-ban" className="hover:text-[var(--cx-accent)]">Đặt bàn</a>
          </nav>
          <a href="#dat-ban" className={`bg-[var(--cx-accent)] px-4 py-2.5 text-white ${label}`}>Đặt bàn</a>
        </div>
      </header>

      <main>
        {/* Editorial hero: menu-card column + tall photograph */}
        <section className="mx-auto grid max-w-[1440px] md:grid-cols-12">
          <div className="flex flex-col justify-between gap-12 px-5 pb-10 pt-12 md:col-span-5 md:border-r md:border-[var(--cx-line)] md:px-10 md:pb-12 md:pt-16">
            <Reveal>
              <p className={`${label} text-[var(--cx-muted)]`}>Phòng nếm Việt · Sài Gòn · 24 chỗ</p>
              <h1 className="serif mt-6 text-[clamp(2.6rem,5.4vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.015em] [font-stretch:92%]">
                Chín món.<br />Một mùa.<br /><em className="text-[var(--cx-accent)]">Một bát cơm</em> làm trọn.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <dl className="grid grid-cols-3 border-t border-[var(--cx-line)] pt-5">
                {[["Thực đơn", "9 món"], ["Thời lượng", "2 giờ"], ["Mỗi tối", "2 lượt"]].map(([k, v]) => (
                  <div key={k}><dt className={`${label} text-[var(--cx-muted)]`}>{k}</dt><dd className="serif mt-1.5 text-[22px]">{v}</dd></div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div className="relative md:col-span-7">
            <Photo name="res-hero" priority alt="Bát cơm gạo mới trong bát men ngọc, chén trà và chén nước chấm trên khay sơn mài đỏ son" sizes="(min-width: 768px) 58vw, 100vw"
                   className="h-[56vh] min-h-[320px] w-full object-cover object-[35%_50%] md:h-[calc(100dvh-65px)] md:max-h-[860px]" />
            <p className={`absolute bottom-4 right-4 bg-[var(--cx-bg)]/90 px-3 py-2 ${label}`}>Hình 01 · Mùa đông · thực đơn số 04</p>
          </div>
        </section>

        <TastingMenu />

        <section aria-labelledby="bon-mua" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
          <Reveal className="mb-10 flex items-end justify-between gap-6"><h2 id="bon-mua" className="serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05]">Bốn mùa, bốn loại gạo.</h2><p className={`${label} text-[var(--cx-muted)]`}>Hình 02–05</p></Reveal>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {rice.map((r, i) => (
              <Reveal as="figure" key={r.k} delay={i * 0.06}>
                <div aria-hidden className="aspect-square rounded-full bg-[#DCE4D9] p-[5%] shadow-[0_24px_40px_-22px_rgba(28,21,18,.55)]"><Grains c={r.c} g={r.g} /></div>
                <figcaption className="mt-5"><span className="serif text-[22px]">{r.k}</span><span className={`mt-1 block ${label} text-[var(--cx-muted)]`}>{r.d}</span></figcaption>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="gao" className="relative">
          <Photo name="res-bowl" alt="Cận cảnh hạt gạo mới nấu trong bát men ngọc" sizes="100vw" className="h-[70vh] min-h-[360px] w-full object-cover" />
          <div className="mx-auto -mt-28 max-w-[1440px] px-5 md:-mt-40 md:px-10">
            <Reveal className="relative max-w-2xl bg-[var(--cx-bg)] p-7 md:p-12">
              <p className={`${label} text-[var(--cx-celadon)]`}>Món thứ chín</p>
              <p className="serif mt-5 text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.25]">
                “Bữa nếm nào cũng kết thúc bằng cơm. Gạo mỗi mùa một khác, nên chúng tôi đổi nồi, đổi lửa, đổi cả cách vo.”
              </p>
              <p className="mt-6 text-[14px] text-[var(--cx-muted)]">Bếp trưởng (nhân vật minh hoạ)</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="mot-toi" className="mt-24 bg-[var(--cx-accent)] text-[var(--cx-bg)] md:mt-32">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
            <Reveal className="md:col-span-5">
              <p className={`${label} opacity-75`}>Một tối ở Mộc</p>
              <p className="serif mt-6 text-[clamp(5rem,11vw,9rem)] leading-[0.9]">24<span className="ml-3 text-[clamp(1.6rem,2.6vw,2.4rem)] italic">chỗ</span></p>
              <h2 id="mot-toi" className="mt-4 max-w-xs text-[16px] opacity-80">Một quầy bếp mở và ba bàn riêng. Mọi khách bắt đầu cùng lúc.</h2>
            </Reveal>
            <ol className="self-end md:col-span-6 md:col-start-7">
              {night.map(([h, d]) => <li key={h} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-[var(--cx-bg)]/25 py-4 text-[16px]"><span className="serif tnum text-[22px]">{h}</span><span className="self-center opacity-85">{d}</span></li>)}
            </ol>
          </div>
        </section>

        <Reservation />
      </main>

      <footer className="border-t border-[var(--cx-line)] bg-[var(--cx-ink)] text-[var(--cx-bg)]">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 md:grid-cols-12 md:px-10">
          <p aria-hidden className="serif text-[clamp(6rem,24vw,22rem)] italic leading-[0.85] md:col-span-12">Mộc</p>
          <p className="text-[14px] leading-relaxed opacity-75 md:col-span-4">Thứ Ba đến Chủ Nhật · Lượt 18:00 và 20:30</p>
          <p className="text-[13px] leading-relaxed opacity-60 md:col-span-3">Website concept do BizForge thiết kế. “Mộc” là nhà hàng hư cấu: món ăn, hình ảnh và giá chỉ để minh hoạ.</p>
        </div>
      </footer>
      <ConceptBadge lang={l} />
    </div>
  );
}
