import type { Metadata } from "next";
import { lang } from "next/root-params";
import { display, body } from "@/components/v5/fonts";
import { V5Header, V5Footer } from "@/components/v5/Shell";
import { HeroStage } from "@/components/v5/HeroStage";
import { SmartMatch } from "@/components/v5/SmartMatch";
import { ShowroomV5 } from "@/components/v5/ShowroomV5";
import { WhyV5 } from "@/components/v5/Why";
import { ProcessV5 } from "@/components/v5/Process";
import { FaqV5 } from "@/components/v5/Faq";
import { ContactV5 } from "@/components/v5/ContactV5";
import { PricingV4 } from "@/components/v4/Pricing";
import { brand } from "@/components/v2/content";
import { live } from "@/content/showroom";

// Homepage V5 (Founder review 2026-12-15): hero A+C, Smart Match, gallery showroom. Preview only, never indexed. V4 stays for comparison.
export const metadata: Metadata = { title: "BizForge: Website khác biệt. Kinh doanh bứt phá.", robots: { index: false, follow: false } };

const h2 = "fd text-[clamp(2.4rem,5.2vw,5rem)] font-semibold leading-[0.96] tracking-[-0.045em]";
const wrap = "mx-auto max-w-[1480px] px-5 md:px-10";

export default async function HomeV5() {
  const l = await lang();
  return (
    <div className={`v5 ${display.variable} ${body.variable} min-h-dvh overflow-x-clip`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-3 focus:text-white">Bỏ qua menu</a>
      <V5Header l={l} />
      <main id="main">
        <section aria-labelledby="hero-title" className="pb-24 pt-10 md:pb-32 md:pt-14">
          <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:items-end`}>
            <h1 id="hero-title" className="fd text-[clamp(2.9rem,8.4vw,8rem)] font-semibold leading-[0.9] tracking-[-0.05em] lg:col-span-9">
              <span className="v5-line"><span>{brand.h1Lines[0]}</span></span>
              <span className="v5-line"><span>{brand.h1Lines[1]}</span></span>
            </h1>
            <div className="lg:col-span-3 lg:pb-3">
              <p className="max-w-[34ch] text-[17px] leading-relaxed text-[var(--ink-2)]">Website riêng theo ngành và thương hiệu. Bấm thử {live.length} mẫu chạy thật ngay bên dưới, rồi nhận bản mẫu cho doanh nghiệp của bạn trước khi quyết định.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <a href="#smart-match" className="inline-flex min-h-12 items-center rounded-full bg-[var(--or)] px-6 text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--or-hover)]">Tìm mẫu hợp với bạn</a>
                <a href="#showroom" className="inline-flex min-h-12 items-center rounded-full px-5 text-[15px] font-medium ring-1 ring-[var(--line-2)] transition-colors hover:bg-[var(--paper-2)]">Xem showroom</a>
              </div>
            </div>
          </div>
          <div className="mt-10 md:mt-14"><HeroStage l={l} /></div>
        </section>

        <section id="smart-match" aria-labelledby="sm-title" className="scroll-mt-16 bg-[var(--ink)] text-white">
          <div className={`${wrap} py-24 md:py-32`}>
            <p className="text-[15px] font-medium text-[var(--or)]">BizForge Smart Match</p>
            <h2 id="sm-title" className={`${h2} mt-4 max-w-[13ch]`}>Website nào phù hợp với bạn?</h2>
            <p className="mt-6 max-w-[44ch] text-[18px] leading-relaxed text-white/70">Chọn ngành, cảm giác bạn muốn khách hàng có và việc website cần làm. Mẫu phù hợp nhất hiện ngay, kèm lý do và gói dịch vụ tương ứng.</p>
            <div className="mt-16"><SmartMatch l={l} /></div>
          </div>
        </section>

        <section id="showroom" aria-labelledby="sr-title" className={`${wrap} scroll-mt-16 py-24 md:py-32`}>
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <h2 id="sr-title" className={`${h2} lg:col-span-8`}>Khám phá những website khác biệt.</h2>
            <p className="text-[16px] leading-relaxed text-[var(--ink-2)] lg:col-span-4">Mỗi mẫu là thương hiệu giả định (Concept) do BizForge thiết kế và lập trình, không phải khách hàng thật. Mẫu chỉ lên showroom khi đã chạy được và qua kiểm tra chất lượng.</p>
          </div>
          <ShowroomV5 l={l} />
        </section>

        <section id="vi-sao" aria-labelledby="why-title" className="scroll-mt-16 border-t border-[var(--line)] bg-[var(--paper-2)]">
          <div className={`${wrap} py-24 md:py-32`}>
            <h2 id="why-title" className={`${h2} mb-16 max-w-[16ch]`}>Một website làm việc thay bạn.</h2>
            <WhyV5 />
          </div>
        </section>

        <section id="quy-trinh" aria-labelledby="pr-title" className={`${wrap} scroll-mt-16 pt-24 md:pt-32`}>
          <h2 id="pr-title" className={`${h2} max-w-[15ch]`}>Thấy website của bạn trước khi quyết định.</h2>
          <div className="mt-12"><ProcessV5 /></div>
        </section>

        <section id="bang-gia" aria-labelledby="pg-title" className={`${wrap} scroll-mt-16 border-t border-[var(--line)] py-24 md:py-32`}>
          <h2 id="pg-title" className={`${h2} max-w-[14ch]`}>Chọn quy mô, xem giá ngay.</h2>
          <div className="mt-12"><PricingV4 l={l} home="v5" /></div>
        </section>

        <section id="hoi-dap" aria-labelledby="faq-title" className="scroll-mt-16 bg-[var(--paper-2)]">
          <div className={`${wrap} grid gap-12 py-24 md:py-32 lg:grid-cols-12`}>
            <h2 id="faq-title" className={`${h2} lg:col-span-4`}>Câu hỏi thường gặp</h2>
            <div className="lg:col-span-8"><FaqV5 /></div>
          </div>
        </section>

        <section id="lien-he" aria-labelledby="ct-title" className={`${wrap} scroll-mt-16 py-24 md:py-32`}>
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="ct-title" className={h2}>{brand.ctaPrimary}</h2>
              <ul className="mt-10 space-y-5">
                {[["Bản mẫu chạy thật", "Miễn phí với khách phù hợp, xem được trên điện thoại của bạn."], ["Tư vấn theo ngành", "Gợi ý chức năng và gói dịch vụ theo mục tiêu kinh doanh."], ["Chưa ưng, chưa trả tiền", "Bạn chỉ quyết định sau khi đã thử bản mẫu."]].map(([t, d]) => (
                  <li key={t} className="flex gap-4 border-t border-[var(--line-2)] pt-5">
                    <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-[var(--or)]" aria-hidden><svg viewBox="0 0 24 24" className="size-3.5 fill-none stroke-[var(--ink)] stroke-[3]"><path d="m5 12 5 5 9-10" /></svg></span>
                    <div><p className="text-[18px] font-semibold">{t}</p><p className="mt-1 text-[16px] text-[var(--ink-2)]">{d}</p></div>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-[15px] text-[var(--muted)]">BizForge phản hồi trong giờ làm việc. Không tự động gửi tin nhắn quảng cáo.</p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7"><ContactV5 /></div>
          </div>
        </section>
      </main>
      <V5Footer l={l} />
    </div>
  );
}
