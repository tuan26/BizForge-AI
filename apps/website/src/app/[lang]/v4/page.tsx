import type { Metadata } from "next";
import { lang } from "next/root-params";
import { interTight } from "@/components/lab/fonts";
import { LogoV3 } from "@/components/v3/Logo";
import { Peek } from "@/components/lab/Peek";
import { brand, steps } from "@/components/v2/content";
import { live } from "@/content/showroom";
import { HeroReel } from "@/components/v4/HeroReel";
import { Selector } from "@/components/v4/Selector";
import { Showroom } from "@/components/v4/Showroom";
import { ContactV4 } from "@/components/v4/Contact";

// Homepage V4 (direction A+B) for Founder review. Preview only: never indexed. V3 stays at /[lang]/v3 for rollback.
export const metadata: Metadata = { title: "BizForge: Website khác biệt. Kinh doanh bứt phá.", robots: { index: false, follow: false } };

const h2 = "text-[clamp(2.2rem,4.4vw,4.25rem)] font-semibold leading-[1] tracking-[-0.04em]";
const cta = "rounded-full bg-[#FF5B1F] px-6 py-3.5 text-[15px] font-semibold text-[#0E0E0C] transition-[transform,background] hover:-translate-y-0.5 hover:bg-[#FF7440]";

export default async function HomeV4() {
  const l = await lang();
  return (
    <div className={`v4 ${interTight.variable} min-h-dvh overflow-x-clip`}>
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-3.5 md:px-10">
          <a href={`/${l}/v4`} aria-label="BizForge, trang chủ"><LogoV3 className="h-8" /></a>
          <nav aria-label="Chính" className="hidden items-center gap-8 text-[14px] text-[#3A3A36] md:flex">
            <a href="#showroom" className="hover:text-[#0E0E0C]">Mẫu website</a>
            <a href="#chon-mau" className="hover:text-[#0E0E0C]">Chọn mẫu</a>
            <a href="#quy-trinh" className="hover:text-[#0E0E0C]">Quy trình</a>
            <a href={`/${l}/v3#bang-gia`} className="hover:text-[#0E0E0C]">Bảng giá</a>
          </nav>
          <a href="#lien-he" className="rounded-full bg-[#FF5B1F] px-4 py-2.5 text-[14px] font-semibold text-[#0E0E0C] transition-colors hover:bg-[#FF7440]">Nhận thiết kế mẫu</a>
        </div>
      </header>

      <main>
        {/* Hero: the showroom is the hero. Words left, running samples right. */}
        <section className="mx-auto max-w-[1400px] px-5 pb-24 pt-10 md:px-10 md:pt-16 lg:pb-32">
          <h1 className="text-[clamp(2.25rem,7.4vw,6rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
            <span className="v4-line"><span>{brand.h1Lines[0]}</span></span>
            <span className="v4-line"><span>{brand.h1Lines[1]}</span></span>
          </h1>
          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8 lg:order-2"><HeroReel /></div>
            <div className="lg:col-span-4 lg:order-1">
              <p className="max-w-[30rem] text-[18px] leading-relaxed text-[#3A3A36]">Mỗi website có art direction riêng theo ngành và thương hiệu của bạn. Bạn bấm thử bản mẫu chạy thật trên điện thoại trước khi quyết định.</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#chon-mau" className={cta}>Tìm mẫu hợp với bạn</a>
                <a href="#showroom" className="rounded-full px-5 py-3.5 text-[15px] font-medium ring-1 ring-[#CFCEC7] transition-colors hover:bg-[#F6F6F3]">Xem {live.length} mẫu chạy thật</a>
              </div>
              <div className="mt-10 flex items-center gap-4 border-t border-[#E7E6E1] pt-6">
                <Peek className="size-12 shrink-0" />
                <p className="text-[15px] leading-snug"><b className="font-semibold">{brand.sales}</b><br /><span className="text-[#5E5E58]">Chưa ưng bản mẫu thì chưa trả tiền.</span></p>
              </div>
            </div>
          </div>
        </section>

        {/* Selector (direction B): the one bold, dark moment of the page */}
        <section id="chon-mau" className="scroll-mt-16 bg-[#0E0E0C] text-white">
          <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
            <h2 className={`${h2} max-w-[14ch]`}>Chọn nhanh mẫu hợp với bạn.</h2>
            <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-white/70">Đổi ba lựa chọn trong câu bên dưới. BizForge gợi ý mẫu chạy thật gần nhất và gói dịch vụ tương ứng.</p>
            <div className="mt-16"><Selector /></div>
          </div>
        </section>

        <section id="showroom" className="mx-auto max-w-[1400px] scroll-mt-16 px-5 py-24 md:px-10 md:py-32">
          <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className={`${h2} md:col-span-6`}>Showroom</h2>
            <p className="text-[16px] leading-relaxed text-[#3A3A36] md:col-span-5 md:col-start-8">Mỗi mẫu là một thương hiệu giả định (Concept) do BizForge thiết kế và lập trình, không phải khách hàng thật. Showroom chỉ đăng mẫu đã chạy được và đạt kiểm tra chất lượng.</p>
          </div>
          <Showroom />
        </section>

        <section id="quy-trinh" className="scroll-mt-16 border-t border-[#E7E6E1] bg-[#F6F6F3]">
          <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
            <h2 className={`${h2} max-w-[16ch]`}>Xem bản mẫu trước, quyết định sau.</h2>
            <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.t} className="border-t border-[#CFCEC7] pt-5">
                  <p className="tnum text-[14px] text-[#5E5E58]">Bước {i + 1}</p>
                  <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em]">{s.t}</h3>
                  <p className="mt-2 max-w-[30ch] text-[15px] leading-relaxed text-[#3A3A36]">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="lien-he" className="mx-auto grid max-w-[1400px] scroll-mt-16 gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
          <div className="md:col-span-5">
            <h2 className={h2}>{brand.ctaPrimary}</h2>
            <p className="mt-6 max-w-[30rem] text-[17px] leading-relaxed text-[#3A3A36]">Để lại vài dòng về doanh nghiệp của bạn. BizForge xem website hoặc fanpage hiện tại rồi hẹn buổi trao đổi ngắn.</p>
          </div>
          <div className="md:col-span-6 md:col-start-7"><ContactV4 /></div>
        </section>
      </main>

      <footer className="bg-[#0E0E0C] text-white">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 px-5 py-14 md:flex-row md:items-end md:px-10">
          <div>
            <LogoV3 className="h-9 text-white" />
            <p className="mt-6 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">{brand.intl}</p>
          </div>
          <p className="max-w-md text-[13px] leading-relaxed text-white/60 md:text-right">Các mẫu trong showroom là thương hiệu giả định do BizForge thiết kế để minh hoạ năng lực, không phải khách hàng thật. Bản xem trước, chưa phải website chính thức.</p>
        </div>
      </footer>
    </div>
  );
}
