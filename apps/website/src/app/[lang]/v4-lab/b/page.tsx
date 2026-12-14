import { LogoV3 } from "@/components/v3/Logo";
import { notoSerif, hanken } from "@/components/lab/fonts";
import { Chooser } from "@/components/lab/Chooser";
import { IndexList } from "@/components/lab/IndexList";

const OR = "#F2551C";

export default function DirectionB() {
  return (
    <div className={`${notoSerif.variable} ${hanken.variable} min-h-dvh overflow-x-clip bg-[#F7F6F2] text-[#161616] [font-family:var(--f-hk)]`}>
      <span aria-hidden className="fixed left-4 top-1/2 hidden -translate-y-1/2 text-[11px] uppercase tracking-[0.3em] text-[#8C877C] [writing-mode:vertical-rl] xl:block">Build Fast. Grow Smart.</span>
      <header className="mx-auto flex max-w-[1320px] items-center justify-between border-b border-[#DCD9D0] px-5 py-5 md:px-10">
        <LogoV3 className="h-7" />
        <nav className="hidden gap-8 text-[13px] tracking-[0.04em] text-[#4A463F] md:flex"><a href="#mau">Mẫu website</a><a href="#">Dịch vụ</a><a href="#">Quy trình</a><a href="#">Bảng giá</a><a href="#">日本語</a></nav>
        <a href="#" className="border-b pb-0.5 text-[14px]" style={{ borderColor: OR, color: OR }}>Nhận thiết kế mẫu</a>
      </header>
      <section className="mx-auto max-w-[1320px] px-5 pb-24 pt-16 md:px-10 md:pt-24">
        <p className="mb-10 text-[12px] uppercase tracking-[0.24em] text-[#8C877C]">Website khác biệt. Kinh doanh bứt phá.</p>
        <Chooser accent={OR} />
      </section>
      <section id="mau" className="mx-auto max-w-[1320px] px-5 pb-28 md:px-10">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-light [font-family:var(--f-nsd)]">Danh mục mẫu</h2>
          <p className="text-[13px] text-[#8C877C]">Trải nghiệm trước. Quyết định sau.</p>
        </div>
        <IndexList accent={OR} />
      </section>
      <p className="pb-28 text-center text-[13px] text-[#8C877C]">Phương án B · chỉ dựng hero và danh mục để duyệt hướng.</p>
    </div>
  );
}
