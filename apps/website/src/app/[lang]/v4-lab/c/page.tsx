import { LogoV3 } from "@/components/v3/Logo";
import { geologica } from "@/components/lab/fonts";
import { Stickers } from "@/components/lab/Stickers";
import { HorizontalGallery } from "@/components/lab/HorizontalGallery";
import { Peek } from "@/components/lab/Peek";

const OR = "#FF5B1F";

export default function DirectionC() {
  return (
    <div className={`${geologica.variable} min-h-dvh overflow-x-clip bg-white text-[#0E0E0E] [font-family:var(--f-geo)] [font-variation-settings:'SHRP'_60]`}>
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10">
        <LogoV3 className="h-8" />
        <nav className="hidden gap-2 text-[14px] md:flex">{["Mẫu website", "Dịch vụ", "Quy trình", "Bảng giá"].map((n) => <a key={n} href="#" className="rounded-full bg-neutral-100 px-4 py-2 hover:bg-neutral-200">{n}</a>)}</nav>
        <a href="#" className="rounded-full bg-[#0E0E0E] px-5 py-2.5 text-[14px] text-white">Nhận thiết kế mẫu</a>
      </header>
      <Stickers>
        <div className="pointer-events-auto max-w-[760px] text-center">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-1.5 text-[13px] backdrop-blur"><Peek className="size-6" /> Kéo thử các mẫu ✦</p>
          <h1 className="text-[clamp(2.6rem,5.4vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.045em]">
            Website <span className="whitespace-nowrap rounded-[0.2em] px-[0.12em]" style={{ background: OR, color: "#fff" }}>khác biệt.</span><br />Kinh doanh bứt phá.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-[17px] text-neutral-600">Mỗi mẫu một cá tính riêng. Bấm thử bản chạy thật trước, quyết định sau.</p>
        </div>
      </Stickers>
      <section className="mx-auto max-w-[1440px] px-5 pb-6 pt-16 md:px-10">
        <h2 className="text-[clamp(2rem,4vw,3.6rem)] font-medium tracking-[-0.04em]">Cuộn để xem từng mẫu →</h2>
      </section>
      <HorizontalGallery />
      <p className="py-28 text-center text-[13px] text-neutral-400">Phương án C · hero kéo thả và gallery ngang (GSAP). Chỉ để duyệt hướng.</p>
    </div>
  );
}
