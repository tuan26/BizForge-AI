import { LogoV3 } from "@/components/v3/Logo";
import { brand } from "@/components/v2/content";

/** Shared V4 chrome. `base` = homepage path so section links work from detail pages too. */
export function V4Header({ l, base = "" }: { l: string; base?: string }) {
  return (
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-3.5 md:px-10">
          <a href={`/${l}/v4`} aria-label="BizForge, trang chủ"><LogoV3 className="h-8" tail="#FF5B1F" /></a>
          <nav aria-label="Chính" className="hidden items-center gap-8 text-[14px] text-[#3A3A36] md:flex">
            <a href={`${base}#showroom`} className="hover:text-[#0E0E0C]">Mẫu website</a>
            <a href={`${base}#chon-mau`} className="hover:text-[#0E0E0C]">Chọn mẫu</a>
            <a href={`${base}#dich-vu`} className="hover:text-[#0E0E0C]">Dịch vụ</a>
            <a href={`${base}#bang-gia`} className="hover:text-[#0E0E0C]">Bảng giá</a>
          </nav>
          <a href={`${base}#lien-he`} className="rounded-full bg-[#FF5B1F] px-4 py-2.5 text-[14px] font-semibold text-[#0E0E0C] transition-colors hover:bg-[#FF7440]">Nhận thiết kế mẫu</a>
        </div>
      </header>
  );
}

export function V4Footer() {
  return (
      <footer className="bg-[#0E0E0C] text-white [--mark-eye:#0E0E0C]">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-10 px-5 py-14 md:flex-row md:items-end md:px-10">
          <div>
            <div>
            <LogoV3 className="h-14 text-white md:h-20" tail="#FF5B1F" />
            <p className="mt-6 text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">{brand.intl}</p>
            </div>
          </div>
          <p className="max-w-md text-[13px] leading-relaxed text-white/60 md:text-right">Các mẫu trong showroom là thương hiệu giả định do BizForge thiết kế để minh hoạ năng lực, không phải khách hàng thật. Bản xem trước, chưa phải website chính thức.</p>
        </div>
      </footer>
  );
}
