import type { Metadata } from "next";
import { lang } from "next/root-params";
import { vDisplay, vBody, vAccent } from "@/components/v6/site/fonts";
import { V6Header, V6Footer } from "@/components/v6/site/Shell";
import { StageV6 } from "@/components/v6/site/Stage";
import { ConsultV6 } from "@/components/v6/site/Consult";
import { ShowroomV6 } from "@/components/v6/site/Showroom";
import { ProcessV6, ProcessHint, ServicesV6, FaqV6 } from "@/components/v6/site/Sections";
import { PricingV6 } from "@/components/v6/site/Pricing";
import { Curl } from "@/components/v6/site/Curl";
import { ContactV5 } from "@/components/v5/ContactV5";
import { Mark } from "@/components/v3/Logo";
import { brand } from "@/components/v2/content";
import { live } from "@/content/showroom";
import { pricing } from "@/config/pricing";

// Homepage V6 (Founder decision 2026-12-15: direction C + A, type option C). Preview only, never indexed. V5 stays for comparison.
export const metadata: Metadata = { title: "BizForge: Website khác biệt. Kinh doanh bứt phá.", robots: { index: false, follow: false } };

const wrap = "mx-auto max-w-[1440px] px-5 md:px-10";
const grid = `${wrap} grid gap-x-6 lg:grid-cols-12`;
/** Swiss section mark: index + name in the left column. The only repeated element between sections. */
const Mark2 = ({ n, t, dark = false }: { n: string; t: string; dark?: boolean }) => (
  <p className={`idx self-start lg:col-span-3 lg:pt-2 ${dark ? "!text-white/55" : ""}`}><span className="tabular-nums">({n})</span> {t}</p>
);

export default async function HomeV6() {
  const l = await lang();
  return (
    <div className={`v5 v6 ${vDisplay.variable} ${vBody.variable} ${vAccent.variable} min-h-dvh overflow-x-clip`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-3 focus:text-white">Bỏ qua menu</a>
      <V6Header l={l} />
      <main id="main">
        {/* Hero: expressive (swash, squirrel lockup, 3D stage) on a Swiss grid */}
        <section aria-labelledby="hero-title" className="pb-20 pt-12 md:pb-28 md:pt-16">
          <div className={`${grid} gap-y-10 lg:items-end`}>
            <div className="lg:col-span-8">
              <p className="flex items-center gap-2.5 text-[14px] font-medium text-[var(--ink-2)]"><Mark className="size-6" tail="#FF5B1F" />BizForge · {brand.intl}</p>
              <h1 id="hero-title" className="h-hero mt-8">
                <span className="rise"><span>{brand.h1Lines[0]}</span></span>
                <span className="rise"><span className="font-[300] text-[var(--ink-2)]">Kinh doanh{" "}
                  <span className="relative inline-block whitespace-nowrap font-[520] text-[var(--ink)]">bứt phá.
                    <svg viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden className="absolute -bottom-[.06em] left-0 h-[.2em] w-[92%]"><path className="swash" d="M3 20 C 60 4, 130 30, 190 14 S 280 8, 297 20" pathLength={1} fill="none" stroke="#FF5B1F" strokeWidth="5" strokeLinecap="round" /></svg>
                  </span></span></span>
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="h-sub">{brand.sales}</p>
              <p className="lede mt-4 max-w-[38ch]">Website riêng theo ngành và thương hiệu của bạn. Bấm thử website trước khi bạn quyết định: {live.length} mẫu chạy thật ngay bên dưới.</p>
              <div className="mt-7 flex flex-wrap gap-2">
                <a href="#tu-van" className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">Tìm mẫu hợp với bạn<Curl fill="#0E0E0C" className="curl-turn size-3.5" /></a>
                <a href="#lien-he" className="inline-flex min-h-12 items-center rounded-full px-5 text-[15px] font-medium ring-1 ring-[var(--line-2)] transition-colors hover:ring-[var(--ink)]">{brand.ctaPrimary}</a>
              </div>
            </div>
          </div>
          <div className="mt-12 md:mt-16"><StageV6 l={l} /></div>
        </section>

        {/* 01 Consultation */}
        <section id="tu-van" aria-labelledby="tv-title" className="scroll-mt-16 bg-[var(--ink)] text-white">
          <div className={`${grid} gap-y-6 py-24 md:py-28`}>
            <Mark2 n="01" t="Tư vấn mẫu" dark />
            <div className="lg:col-span-9">
              <h2 id="tv-title" className="h-sec max-w-[18ch]">Mẫu nào hợp với doanh nghiệp của bạn?</h2>
              <p className="lede mt-5 max-w-[52ch] !text-white/70">Ba câu hỏi ngắn, như một buổi trò chuyện đầu tiên với BizForge. Câu trả lời của bạn chọn ra mẫu gần nhất, kèm lý do và gói tương ứng.</p>
            </div>
            <div className="mt-12 lg:col-span-12"><ConsultV6 l={l} /></div>
          </div>
        </section>

        {/* 02 Showroom: Swiss, the business asset */}
        <section id="showroom" aria-labelledby="sr-title" className="scroll-mt-16 py-24 md:py-28">
          <div className={`${grid} mb-12 gap-y-6 lg:items-end`}>
            <Mark2 n="02" t="Showroom" />
            <h2 id="sr-title" className="h-sec lg:col-span-6">Website chạy thật, <span className="font-[300]">bấm thử được.</span></h2>
            <div className="flex items-end gap-4 lg:col-span-3 lg:justify-end">
              <span className="num text-[88px] md:text-[112px]" aria-hidden>{String(live.length).padStart(2, "0")}</span>
              <p className="cap max-w-[22ch] pb-2">mẫu demo: concept và template có giấy phép, do BizForge làm. Không phải khách hàng thật.</p>
            </div>
          </div>
          <div className={wrap}><ShowroomV6 l={l} /></div>
        </section>

        {/* 03 Why + services: the one editorial moment (Fraunces italic) */}
        <section id="dich-vu" aria-labelledby="why-title" className="scroll-mt-16 border-t border-[var(--ink)]">
          <div className={`${grid} gap-y-6 py-24 md:py-28`}>
            <Mark2 n="03" t="Vì sao BizForge" />
            <h2 id="why-title" className="h-sec lg:col-span-9">
              <span className="block text-[var(--muted)]">Website đẹp là điểm bắt đầu.</span>
              <span className="block"><span className="acc">Website mang lại khách hàng mới</span> là mục tiêu.</span>
            </h2>
            <p className="lede mt-4 max-w-[54ch] lg:col-span-6 lg:col-start-4">Chủ doanh nghiệp nhỏ không cần thêm một trang giới thiệu đẹp mà không ai gọi. BizForge làm website có một việc rõ ràng: để khách đặt lịch, đặt bàn, hỏi giá hay mua hàng.</p>
            <div className="mt-14 lg:col-span-9 lg:col-start-4"><ServicesV6 /></div>
          </div>
        </section>

        {/* 04 Process: compact, the advantage in the middle */}
        <section id="quy-trinh" aria-labelledby="pr-title" className="scroll-mt-16 border-t border-[var(--line)]">
          <div className={`${grid} gap-y-6 pb-20 pt-24 md:pt-28`}>
            <Mark2 n="04" t="Quy trình" />
            <div className="lg:col-span-9">
              <h2 id="pr-title" className="h-sec">{brand.sales}</h2>
              <p className="lede mt-4 max-w-[52ch]">Bốn bước, không bất ngờ. Bạn chỉ quyết định sau khi đã bấm thử bản mẫu của chính doanh nghiệp mình.</p>
            </div>
          </div>
          <div className={`${wrap} pb-24 md:pb-28`}><ProcessV6 /><ProcessHint /></div>
        </section>

        {/* 05 Pricing */}
        <section id="bang-gia" aria-labelledby="pg-title" className="scroll-mt-16 border-t border-[var(--ink)]">
          <div className={`${grid} gap-y-6 py-24 md:py-28`}>
            <Mark2 n="05" t="Bảng giá" />
            <div className="lg:col-span-9">
              <h2 id="pg-title" className="h-sec max-w-[20ch]">Mỗi gói hợp với <span className="font-[300]">một kiểu doanh nghiệp.</span></h2>
              {!pricing.approved && <p role="note" className="mt-5 inline-block rounded-full bg-[var(--or-wash)] px-4 py-2 text-[14px] text-[#8F2C05]">Bảng giá đề xuất, đang chờ duyệt. Chưa phải báo giá chính thức.</p>}
            </div>
            <div className="mt-10 lg:col-span-12"><PricingV6 l={l} /></div>
          </div>
        </section>

        {/* 06 FAQ */}
        <section id="hoi-dap" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-[var(--line)]">
          <div className={`${grid} gap-y-8 py-24 md:py-28`}>
            <div className="lg:col-span-3"><p className="idx">(06) Hỏi đáp</p><h2 id="faq-title" className="h-sub mt-4 max-w-[14ch]">Những điều chủ doanh nghiệp hay hỏi.</h2></div>
            <div className="lg:col-span-9"><FaqV6 /></div>
          </div>
        </section>

        {/* 07 Contact: personal invitation */}
        <section id="lien-he" aria-labelledby="ct-title" className="scroll-mt-16 border-t border-[var(--ink)]">
          <div className={`${grid} gap-y-10 py-24 md:py-28`}>
            <div className="lg:col-span-5">
              <p className="idx">(07) Liên hệ</p>
              <h2 id="ct-title" className="h-sec mt-6">Hãy kể cho chúng tôi về doanh nghiệp của bạn.</h2>
              <p className="lede mt-5 max-w-[42ch]">Bạn bán gì, khách của bạn là ai, website cần làm việc gì. Một cuộc trò chuyện ngắn trước, bản mẫu chạy thật đến sau, miễn phí với khách phù hợp.</p>
              <ul className="mt-8 space-y-2 border-t border-[var(--line)] pt-5 text-[15px] text-[var(--ink-2)]">
                <li>Không cần chuẩn bị gì trước.</li><li>Chưa ưng bản mẫu thì chưa trả tiền.</li>
              </ul>
            </div>
            <div className="lg:col-span-6 lg:col-start-7"><ContactV5 /></div>
          </div>
        </section>
      </main>
      <V6Footer l={l} />
    </div>
  );
}
