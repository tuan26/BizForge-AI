import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { langSerif, langSans } from "./fonts";
import { Photo } from "@/components/concepts/Photo";
import { Reveal } from "@/components/concepts/Reveal";
import { SmoothScroll } from "@/components/concepts/SmoothScroll";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";
import { TreatmentPicker } from "@/components/concepts/spa/TreatmentPicker";

export const metadata: Metadata = { title: "Lặng: Spa & Retreat (concept by BizForge)" };

const vars = {
  "--cx-bg": "#F4EEE6", "--cx-ink": "#221E1A", "--cx-muted": "#6A6056", "--cx-accent": "#8A5636",
  "--cx-line": "rgba(34,30,26,.14)", "--cx-serif": "var(--f-lang-serif)", "--cx-sans": "var(--f-lang-sans)",
} as React.CSSProperties;

const principles = [
  ["01", "Chậm lại trước khi bắt đầu", "Mỗi liệu trình mở đầu bằng 10 phút trà ấm và hít thở, để nhịp tim và hơi thở kịp ổn định."],
  ["02", "Ít hơn, nhưng đúng hơn", "Không menu dài vài chục dịch vụ. Chỉ bốn liệu trình, mỗi liệu trình được làm thật kỹ."],
  ["03", "Một phòng, một khách", "Không gian riêng, cách âm, ánh sáng tự nhiên qua mành gỗ. Không ai bước vào giữa chừng."],
];

const visit = [["10", "phút", "Trà gừng mật ong, hít thở chậm"], ["60", "phút", "Liệu trình chính trong phòng riêng"], ["15", "phút", "Nghỉ, uống nước ấm, thay đồ"], ["10", "phút", "Dặn dò chăm sóc tại nhà"]];
const room = [["Nhiệt độ phòng", "26–27 °C, chăn ấm theo yêu cầu"], ["Đá", "Bazan, làm ấm khoảng 52 °C"], ["Âm thanh", "Không nhạc nền, chỉ tiếng nước"], ["Ánh sáng", "Nắng qua mành gỗ, đèn vàng 2700K buổi tối"], ["Khách mỗi phòng", "Một người, hoặc hai người cho liệu trình đôi"]];

export default async function LangSpa() {
  const l = await lang();
  return (
    <div className={`cx ${langSerif.variable} ${langSans.variable} min-h-dvh font-light`} style={vars}>
      <SmoothScroll />
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10">
          <a href="#" className="serif text-[22px] tracking-[0.32em]">LẶNG</a>
          <nav className="hidden gap-9 text-[14px] md:flex" aria-label="Điều hướng">
            <a href="#trieu-ly" className="hover:text-[var(--cx-accent)]">Triết lý</a>
            <a href="#lieu-trinh" className="hover:text-[var(--cx-accent)]">Liệu trình</a>
            <a href="#dat-lich" className="hover:text-[var(--cx-accent)]">Đặt lịch</a>
          </nav>
          <a href="#dat-lich" className="rounded-full border border-[var(--cx-ink)] px-4 py-2 text-[13px] font-normal transition-colors hover:bg-[var(--cx-ink)] hover:text-[var(--cx-bg)]">Đặt lịch</a>
        </div>
      </header>

      <main>
        {/* Hero: headline sits on paper, photograph bleeds below it */}
        <section className="relative pt-28 md:pt-36">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 md:grid-cols-12 md:px-10">
            <Reveal className="md:col-span-8">
              <p className="mb-6 text-[12px] uppercase tracking-[0.24em] text-[var(--cx-muted)]">Spa &amp; Retreat · Đà Lạt</p>
              <h1 className="serif text-[clamp(2.6rem,6.4vw,5.6rem)] font-light leading-[1.02] tracking-[-0.02em]">
                Một giờ để cơ thể<br /><em className="italic text-[var(--cx-accent)]">thật sự</em> được lặng.
              </h1>
            </Reveal>
            <Reveal delay={0.15} className="self-end md:col-span-4 md:pb-3">
              <p className="max-w-sm text-[16px] leading-relaxed text-[var(--cx-muted)]">
                Liệu trình đá nóng, thảo mộc và tĩnh tâm trong không gian chỉ dành cho một người. Không vội, không ồn, không bán thêm.
              </p>
            </Reveal>
          </div>
          <div className="mt-10 overflow-hidden md:mt-14">
            <Photo name="spa-hero" priority alt="Đá bazan xếp chồng trên khăn linen, bát gốm trắng và chai tinh dầu hổ phách dưới vệt nắng qua mành" sizes="100vw"
                   className="h-[62vh] min-h-[340px] w-full object-cover object-[30%_50%] md:h-[78vh]" />
          </div>
          <p className="mx-auto max-w-[1440px] px-5 pt-3 text-[12px] text-[var(--cx-muted)] md:px-10">Hình 01 · Phòng đá nóng, 15:40</p>
        </section>

        <section id="trieu-ly" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
          <div className="grid gap-14 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <Photo name="spa-stones" alt="Cận cảnh đá bazan đã làm ấm, bề mặt mờ, trên khăn trắng" sizes="(min-width: 768px) 40vw, 100vw"
                     className="aspect-[4/5] w-full object-cover" />
              <p className="mt-3 text-[12px] text-[var(--cx-muted)]">Hình 02 · Đá bazan sau khi làm ấm</p>
            </Reveal>
            <div className="md:col-span-6 md:col-start-7 md:pt-10">
              <Reveal><h2 className="serif text-[clamp(2rem,3.6vw,3.25rem)] font-light leading-[1.08]">Chúng tôi làm ít việc hơn, để bạn nghỉ được nhiều hơn.</h2></Reveal>
              <ol className="mt-12 border-t border-[var(--cx-line)]">
                {principles.map(([n, t, d], i) => (
                  <Reveal as="li" delay={i * 0.08} key={n} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[var(--cx-line)] py-7">
                    <span className="serif tnum text-[15px] text-[var(--cx-accent)]">{n}</span>
                    <div><h3 className="text-[17px] font-normal">{t}</h3><p className="mt-2 text-[15px] leading-relaxed text-[var(--cx-muted)]">{d}</p></div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section aria-labelledby="mot-buoi" className="bg-[#2A2420] text-[#F4EEE6]">
          <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
            <div className="grid gap-10 md:grid-cols-12">
              <Reveal className="md:col-span-5">
                <p className="text-[12px] uppercase tracking-[0.24em] text-[#F4EEE6]/65">Một buổi ở Lặng</p>
                <p className="serif mt-6 text-[clamp(5rem,11vw,9rem)] font-light leading-[0.9]">95<span className="ml-3 text-[clamp(1.6rem,2.6vw,2.4rem)] italic">phút</span></p>
                <h2 id="mot-buoi" className="mt-4 max-w-xs text-[16px] text-[#F4EEE6]/75">Cho liệu trình 60 phút, tính cả lúc đến và lúc về.</h2>
              </Reveal>
              <ol className="grid gap-x-8 sm:grid-cols-2 md:col-span-7">
                {visit.map(([n, u, d], i) => (
                  <Reveal as="li" key={d} delay={i * 0.06} className="border-t border-[#F4EEE6]/25 py-6">
                    <span className="serif text-[44px] font-light leading-none tnum">{n}</span><span className="ml-2 text-[13px] text-[#F4EEE6]/65">{u}</span>
                    <p className="mt-3 text-[15px] text-[#F4EEE6]/80">{d}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
            <dl className="mt-16 border-t border-[#F4EEE6]/25 md:mt-24">
              {room.map(([k, v]) => <div key={k} className="grid gap-1 border-b border-[#F4EEE6]/15 py-4 text-[15px] sm:grid-cols-[14rem_1fr]"><dt className="text-[#F4EEE6]/65">{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="relative overflow-hidden">
          <Photo name="spa-stones" alt="" sizes="100vw" className="h-[70vh] min-h-[380px] w-full object-cover object-[50%_40%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#221E1A]/80 via-[#221E1A]/25 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-12 text-[#F4EEE6] md:px-10 md:pb-16">
            <p className="serif max-w-3xl text-[clamp(2rem,4.4vw,3.8rem)] font-light leading-[1.08]">“Không vội, không ồn,<br /><em>không bán thêm.</em>”</p>
            <p className="mt-4 text-[12px] text-[#F4EEE6]/80">Lời hứa của Lặng · Hình 03</p>
          </div>
        </section>

        <TreatmentPicker />
      </main>

      <footer className="border-t border-[var(--cx-line)]">
        <div className="mx-auto max-w-[1440px] overflow-hidden px-5 pt-16 pb-24 md:px-10">
          <p aria-hidden className="serif text-[clamp(5rem,21vw,20rem)] font-light leading-[0.85] tracking-[0.12em] text-[var(--cx-ink)]">LẶNG</p>
          <div className="mt-10 flex flex-col gap-4 border-t border-[var(--cx-line)] pt-6 text-[13px] text-[var(--cx-muted)] md:flex-row md:justify-between">
            <p>Mở cửa 9:00–21:00 mỗi ngày · chỉ nhận khách đặt trước</p>
            <p className="max-w-md md:text-right">Website concept do BizForge thiết kế. “Lặng” là thương hiệu hư cấu: hình ảnh, liệu trình và giá chỉ để minh hoạ.</p>
          </div>
        </div>
      </footer>
      <ConceptBadge lang={l} />
    </div>
  );
}
