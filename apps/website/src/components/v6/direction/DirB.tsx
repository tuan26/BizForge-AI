import Image from "next/image";
import { HeroStage } from "@/components/v5/HeroStage";
import { LogoV3 } from "@/components/v3/Logo";
import { featured } from "@/content/showroom";
import { copy, count } from "./Common";

/** Direction B · Human Editorial: warm paper, centred masthead, serif phrases (whole phrases, not single words), figures with captions, a colophon. */
const paper = "bg-[#F7F4EE]";
const s2 = featured[1] ?? featured[0];

export function DirB({ l }: { l: string }) {
  return (
    <div className={`v6t ${paper} [--or-ink:#B03507]`} data-o="d">
      <header className="mx-auto max-w-[1280px] px-5 pt-6 md:px-10">
        <div className="t-cap flex items-center justify-between border-b border-[var(--ink)] pb-3">
          <a href={`/${l}/v6/direction/b`} aria-label="BizForge"><LogoV3 className="h-6" tail="#FF5B1F" /></a>
          <nav aria-label="Chính" className="flex gap-5 whitespace-nowrap"><a href="#b-showroom" className="hidden sm:inline">Showroom</a><a href="#b-thu" className="hidden sm:inline">Cách chúng tôi làm</a><a href="#b-lien-he">Trò chuyện</a></nav>
        </div>
        <p className="t-label flex justify-between border-b border-[var(--line-2)] py-2 text-[var(--muted)]"><span>Ghi chép về website làm ra khách hàng</span><span className="hidden sm:inline">{count} mẫu Concept</span></p>
      </header>
      <main>

      <section aria-labelledby="b-h1" className="mx-auto max-w-[1280px] px-5 pb-10 pt-16 text-center md:px-10 md:pt-24">
        <h1 id="b-h1" className="t-hero mx-auto max-w-[14ch]">{copy.h1a} <span className="t-acc">{copy.h1b}</span></h1>
        <p className="t-body mx-auto mt-10 max-w-[56ch] text-left text-[var(--ink-2)] first-letter:float-left first-letter:mr-2 first-letter:font-[family-name:var(--f-fraunces)] first-letter:text-[64px] first-letter:leading-[.85] first-letter:text-[var(--ink)]">{copy.lede}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row">
          <a href="#b-lien-he" className="t-btn inline-flex min-h-12 items-center rounded-full bg-[var(--ink)] px-6 text-white hover:bg-[var(--or-ink)]">Kể về doanh nghiệp của bạn</a>
          <a href={`/${l}/v5#showroom`} className="t-btn inline-flex min-h-12 items-center rounded-full px-5 ring-1 ring-[var(--line-2)] hover:bg-white">Xem showroom</a>
        </div>
      </section>
      <figure id="b-showroom" className="pb-6">
        <HeroStage l={l} />
        <figcaption className="t-cap mx-auto max-w-[1280px] px-5 text-center text-[var(--muted)] md:px-10"><span className="t-acc">Hình 1.</span> Các mẫu Concept chạy thật. Kéo hoặc chọn ngành để lật trang.</figcaption>
      </figure>

      <section id="b-thu" aria-labelledby="b-q" className="mx-auto mt-16 grid max-w-[1280px] gap-12 border-t border-[var(--ink)] px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <blockquote className="md:col-span-7">
          <span aria-hidden className="block font-[family-name:var(--f-fraunces)] text-[120px] leading-[.6] text-[var(--or)]">“</span>
          <h2 id="b-q" className="t-sec mt-4"><span className="t-acc">{copy.p1}</span><br />{copy.p2}</h2>
          <p className="t-cap mt-6 text-[var(--muted)]">Điều BizForge tin, viết ra để tự nhắc mình.</p>
        </blockquote>
        <div className="md:col-span-4 md:col-start-9 md:pt-8">
          {copy.principles.map(([t, d], i) => (
            <div key={t} className={i ? "mt-8 border-t border-[var(--line-2)] pt-8" : ""}>
              <p className="t-sub !text-[22px]"><span className="t-num mr-2 text-[var(--or-ink)]">{i + 1}.</span>{t}</p>
              <p className="t-body mt-3 text-[var(--ink-2)]">{d}</p>
            </div>
          ))}
        </div>
        <figure className="md:col-span-5 md:col-start-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] bg-[var(--stage)]"><Image src={s2.shots.desktop} alt={`Ảnh chụp mẫu ${s2.name}`} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover object-top" /></div>
          <figcaption className="t-cap mt-3 text-[var(--muted)]"><span className="t-acc">Hình 2.</span> {s2.name}, mẫu Concept ngành {s2.industry.toLowerCase()}. {s2.summary}</figcaption>
        </figure>
        <p className="t-body self-end text-[var(--ink-2)] md:col-span-4 md:col-start-8">Chúng tôi viết trang web như viết một lá thư cho khách hàng của bạn: ngắn, rõ, có lời mời cụ thể ở cuối. Ảnh và khoảng trắng làm phần việc còn lại.</p>
      </section>

      </main>
      <footer id="b-lien-he" className="border-t border-[var(--ink)] [--mark-eye:#F7F4EE]">
        <div className="mx-auto max-w-[1280px] px-5 py-20 text-center md:px-10 md:py-28">
          <p className="t-sec mx-auto max-w-[20ch]">Hãy kể cho chúng tôi về <span className="t-acc">doanh nghiệp của bạn.</span></p>
          <p className="t-body mx-auto mt-6 max-w-[48ch] text-[var(--ink-2)]">{copy.contactSub}</p>
          <a href={`/${l}/v5#lien-he`} className="t-btn mt-8 inline-flex min-h-12 items-center rounded-full bg-[var(--or)] px-6 text-[var(--ink)]">Bắt đầu trò chuyện</a>
          <LogoV3 className="mx-auto mt-20 h-14 md:h-20" tail="#FF5B1F" />
          <p className="t-cap mx-auto mt-8 max-w-[60ch] text-[var(--muted)]">Colophon: chữ Be Vietnam Pro và Fraunces. Ảnh là các mẫu Concept do BizForge thiết kế, không phải khách hàng thật. Build Fast. Grow Smart.</p>
        </div>
      </footer>
    </div>
  );
}
