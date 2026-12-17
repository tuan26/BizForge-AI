import type { Metadata } from "next";
import { lang } from "@/lib/root-lang";
import { suongSerif, suongSans } from "./fonts";
import { Photo } from "@/components/concepts/Photo";
import { Reveal } from "@/components/concepts/Reveal";
import { SmoothScroll } from "@/components/concepts/SmoothScroll";
import { ConceptBadge } from "@/components/concepts/ConceptBadge";
import { CartProvider, CartButton, ProductGrid } from "@/components/concepts/suong/Store";
import { Ingredients } from "@/components/concepts/suong/Ingredients";

export const metadata: Metadata = { title: "Sương: Skincare (concept by BizForge)" };

const vars = {
  "--cx-bg": "#FFFFFF", "--cx-mist": "#EEEDE8", "--cx-ink": "#1A1A18", "--cx-muted": "#67655F", "--cx-accent": "#1A1A18",
  "--cx-brass": "#8C6B3F", "--cx-line": "rgba(26,26,24,.12)", "--cx-serif": "var(--f-suong-serif)", "--cx-sans": "var(--f-suong-sans)",
} as React.CSSProperties;

const spec = [
  ["Dung tích", "Xịt khoáng 100 ml · Serum 30 ml · Kem 50 ml"],
  ["Kết cấu", "Nước trong · gel lỏng · kem mỏng, thấm nhanh"],
  ["Mùi", "Không thêm hương liệu"],
  ["Dùng sau mở nắp", "12 tháng"],
  ["Bao bì", "Thuỷ tinh, nắp kim loại, hộp giấy không cán màng"],
];
const textures = [
  { k: "Xịt khoáng", d: "Hạt sương mịn, khô trong 30 giây.", n: "01" },
  { k: "Serum", d: "Gel lỏng màu hổ phách nhạt.", n: "02" },
  { k: "Kem dưỡng", d: "Kem mỏng, không bóng dầu.", n: "03" },
];
function Texture({ i }: { i: number }) {
  if (i === 0) return <div className="absolute inset-0" style={{ background: "linear-gradient(160deg,#E9ECEB,#D5DAD8)", backgroundImage: Array.from({ length: 26 }, (_, k) => `radial-gradient(circle at ${(k * 37) % 100}% ${(k * 61) % 100}%, rgba(255,255,255,.95) 0 ${2 + (k % 4)}px, rgba(120,130,128,.25) ${3 + (k % 4)}px, transparent ${5 + (k % 4)}px)`).join(",") + ",linear-gradient(160deg,#E9ECEB,#CDD3D1)" }} />;
  if (i === 1) return <div className="absolute inset-0 grid place-items-center" style={{ background: "linear-gradient(160deg,#EFE7DA,#DCCDB6)" }}><span className="block aspect-square w-[38%] rotate-45 rounded-[50%_50%_50%_6%] shadow-[0_30px_40px_-20px_rgba(90,60,20,.55)]" style={{ background: "radial-gradient(circle at 34% 30%, rgba(255,255,255,.9) 0 6%, transparent 14%), radial-gradient(circle at 60% 60%, #C89A55, #9B6E2F 70%)" }} /></div>;
  return <div className="absolute inset-0 grid place-items-center" style={{ background: "linear-gradient(160deg,#F1EEE8,#DDD6CB)" }}><span className="block aspect-square w-[58%] rounded-full shadow-[inset_0_-10px_30px_rgba(150,135,115,.35),0_30px_40px_-24px_rgba(60,50,40,.5)]" style={{ background: "conic-gradient(from 40deg, #FBF8F3, #EDE6DB, #FFFFFF, #E7DFD2, #FBF8F3, #EFE8DD, #FBF8F3)" }} /></div>;
}

const ritual = [
  ["Sáng", "Xịt khoáng", "Hai lần xịt cách mặt 20 cm, để khô tự nhiên."],
  ["Sáng & tối", "Serum", "Ba giọt, ấn nhẹ bằng lòng bàn tay, không chà xát."],
  ["Tối", "Kem dưỡng", "Một lượng bằng hạt đậu, khoá ẩm trước khi ngủ."],
];

export default async function Suong() {
  const l = await lang();
  return (
    <div className={`cx ${suongSerif.variable} ${suongSans.variable} min-h-dvh`} style={vars}>
      <SmoothScroll />
      <CartProvider>
        <header className="sticky top-0 z-30 border-b border-[var(--cx-line)] bg-white/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 md:px-10">
            <nav className="hidden gap-8 text-[14px] md:flex" aria-label="Điều hướng">
              <a href="#san-pham" className="hover:opacity-60">Sản phẩm</a><a href="#thanh-phan" className="hover:opacity-60">Thành phần</a><a href="#nghi-thuc" className="hover:opacity-60">Nghi thức</a>
            </nav>
            <a href="#" className="serif text-[26px] tracking-[0.34em] md:absolute md:left-1/2 md:-translate-x-1/2">SƯƠNG</a>
            <CartButton />
          </div>
        </header>

        <main>
          <section className="relative">
            <Photo name="cos-hero" priority alt="Chai serum, hũ kem và chai xịt khoáng Sương trên các khối đá travertine, bóng lá in trên tường" sizes="100vw"
                   className="h-[78vh] min-h-[420px] w-full object-cover object-[62%_50%] md:h-[calc(100dvh-65px)] md:max-h-[900px]" />
            <div className="absolute inset-0 mx-auto flex max-w-[1440px] items-end px-5 pb-10 md:items-center md:px-10 md:pb-0">
              <Reveal className="max-w-[30rem] bg-white/70 p-6 backdrop-blur-sm md:bg-transparent md:p-0 md:backdrop-blur-none">
                <p className="text-[12px] uppercase tracking-[0.24em] text-[var(--cx-muted)]">Bộ dưỡng ẩm · 3 bước</p>
                <h1 className="serif mt-4 text-[clamp(2.6rem,5.2vw,4.6rem)] font-light leading-[1.02]">Làn da cũng cần<br /><em>một buổi sáng</em> yên.</h1>
                <p className="mt-5 max-w-sm text-[16px] leading-relaxed text-[var(--cx-muted)]">Ba sản phẩm, công thức ngắn, thành phần quen thuộc với khí hậu nóng ẩm.</p>
                <a href="#san-pham" className="mt-8 inline-block rounded-full bg-[var(--cx-ink)] px-6 py-3.5 text-[14px] text-white">Xem bộ sản phẩm</a>
              </Reveal>
            </div>
            <p className="absolute bottom-4 right-5 hidden text-[12px] text-[var(--cx-muted)] md:block md:right-10">Hình 01 · Bộ ba Sương trên đá travertine</p>
          </section>

          <section id="san-pham" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
            <Reveal className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.05]">Ba bước. Không hơn.</h2>
              <p className="max-w-sm text-[15px] text-[var(--cx-muted)]">Miễn phí giao hàng cho đơn từ 1.000.000đ. Đổi trả trong 14 ngày nếu chưa mở nắp.</p>
            </Reveal>
            <ProductGrid />
          </section>

          <section aria-labelledby="ket-cau" className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10 md:pb-32">
            <Reveal className="mb-10 flex items-end justify-between gap-6 border-t border-[var(--cx-line)] pt-8"><h2 id="ket-cau" className="serif text-[clamp(1.8rem,3vw,2.6rem)] font-light">Kết cấu, nhìn gần.</h2><p className="text-[12px] text-[var(--cx-muted)]">Hình 02–04 · minh hoạ</p></Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {textures.map((t, i) => (
                <Reveal as="figure" key={t.k} delay={i * 0.08}>
                  <div aria-hidden className="relative aspect-[4/5] overflow-hidden"><Texture i={i} /></div>
                  <figcaption className="mt-4 grid grid-cols-[2.5rem_1fr] text-[14px]"><span className="text-[var(--cx-muted)] tnum">{t.n}</span><span><span className="serif text-[22px]">{t.k}</span><span className="mt-1 block text-[var(--cx-muted)]">{t.d}</span></span></figcaption>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="thanh-phan" className="bg-[var(--cx-mist)]">
            <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
              <Reveal><p className="text-[12px] uppercase tracking-[0.24em] text-[var(--cx-muted)]">Thành phần chính</p>
                <h2 className="serif mt-4 mb-14 max-w-2xl text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.05]">Bạn đọc được nhãn. Chúng tôi ghi rõ nồng độ.</h2></Reveal>
              <Ingredients />
            </div>
          </section>

          <section aria-labelledby="thong-so" className="bg-[#22201C] text-[#F1EEE8]">
            <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-32">
              <Reveal className="md:col-span-5">
                <p id="thong-so" className="text-[12px] uppercase tracking-[0.24em] text-[#F1EEE8]/65">Thông số</p>
                <p className="serif mt-6 text-[clamp(5rem,10vw,8.5rem)] font-light leading-[0.9]">2<span className="ml-3 text-[clamp(1.6rem,2.6vw,2.4rem)] italic">phút</span></p>
                <p className="mt-4 max-w-xs text-[15px] text-[#F1EEE8]/70">Toàn bộ nghi thức sáng, từ xịt khoáng tới kem dưỡng.</p>
              </Reveal>
              <dl className="self-end md:col-span-6 md:col-start-7">
                {spec.map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-[#F1EEE8]/20 py-4 text-[15px]"><dt className="text-[#F1EEE8]/65">{k}</dt><dd>{v}</dd></div>)}
              </dl>
            </div>
          </section>

          <section id="nghi-thuc" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
            <div className="grid gap-12 md:grid-cols-12">
              <Reveal className="md:col-span-5"><Photo name="cos-serum" alt="Cận cảnh chai serum Sương" sizes="(min-width: 768px) 40vw, 100vw" className="aspect-[4/5] w-full object-cover" /><p className="mt-3 text-[12px] text-[var(--cx-muted)]">Hình 05 · Serum Phục hồi, 30 ml</p></Reveal>
              <div className="md:col-span-6 md:col-start-7 md:self-center">
                <h2 className="serif text-[clamp(2.2rem,4vw,3.5rem)] font-light leading-[1.05]">Nghi thức hai phút.</h2>
                <ol className="mt-10">
                  {ritual.map(([when, what, how], i) => (
                    <Reveal as="li" key={what} delay={i * 0.08} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-[var(--cx-line)] py-6">
                      <span className="text-[12px] uppercase tracking-[0.2em] text-[var(--cx-muted)]">{when}</span>
                      <div><p className="serif text-[24px]">{what}</p><p className="mt-1 text-[15px] text-[var(--cx-muted)]">{how}</p></div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        </main>
      </CartProvider>

      <footer className="border-t border-[var(--cx-line)]">
        <div className="mx-auto max-w-[1440px] overflow-hidden px-5 pt-16 pb-24 md:px-10">
          <p aria-hidden className="serif text-center text-[clamp(4rem,17vw,16rem)] font-light leading-[0.9] tracking-[0.18em] text-[var(--cx-ink)]">SƯƠNG</p>
          <div className="mt-10 flex flex-col gap-4 border-t border-[var(--cx-line)] pt-6 text-[13px] text-[var(--cx-muted)] md:flex-row md:justify-between"><p>Sản phẩm · Thành phần · Nghi thức</p>
          <p className="max-w-md md:text-right">Website concept do BizForge thiết kế. “Sương” là thương hiệu hư cấu: sản phẩm, công thức và giá chỉ để minh hoạ, không phải sản phẩm đang bán.</p></div>
        </div>
      </footer>
      <ConceptBadge lang={l} />
    </div>
  );
}
