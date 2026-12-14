import { LogoV3 } from "@/components/v3/Logo";
import { interTight, fraunces } from "@/components/lab/fonts";
import { all } from "@/components/lab/data";
import { Shot } from "@/components/lab/Shot";
import { Peek } from "@/components/lab/Peek";
import { Showroom } from "@/components/lab/Showroom";

const OR = "#FF5B1F"; // proposed brighter orange (V3 used #C2410C on buttons, read as brown)
const tilt = [-2.5, 1.5, -1, 2.5, -2, 1, -1.5, 2];

export default function DirectionA() {
  const strip = [...all, ...all];
  return (
    <div className={`${interTight.variable} ${fraunces.variable} min-h-dvh overflow-x-clip bg-white text-neutral-950 [font-family:var(--f-it)]`}>
      <header className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10">
        <LogoV3 className="h-8" />
        <nav className="hidden gap-9 text-[14px] text-neutral-600 md:flex"><a href="#showroom">Mẫu website</a><a href="#">Dịch vụ</a><a href="#">Quy trình</a><a href="#">Bảng giá</a></nav>
        <a href="#" className="rounded-full px-5 py-2.5 text-[14px] font-medium text-white" style={{ background: OR }}>Nhận thiết kế mẫu →</a>
      </header>

      <section className="mx-auto max-w-[1440px] px-5 pt-10 md:px-10 md:pt-16">
        <div className="flex items-center justify-between text-[12px] uppercase tracking-[0.18em] text-neutral-500">
          <span>Studio thiết kế website</span><span className="hidden sm:inline">Build Fast. Grow Smart.</span>
        </div>
        <h1 className="mt-6 text-[clamp(2.4rem,10.4vw,10.8rem)] font-medium leading-[0.9] tracking-[-0.055em]">
          Website khác biệt.<br />Kinh doanh <em className="pr-2 font-normal tracking-[-0.03em] [font-family:var(--f-fr)] [font-variation-settings:'SOFT'_100,'WONK'_1]" style={{ color: OR }}>bứt phá.</em>
        </h1>
        <div className="mt-10 grid gap-8 border-t border-neutral-200 pt-8 md:grid-cols-12">
          <p className="text-[17px] leading-relaxed text-neutral-600 md:col-span-5">Mỗi website có art direction riêng theo ngành và thương hiệu của bạn. Bạn bấm thử bản mẫu chạy thật trên điện thoại trước khi trả tiền.</p>
          <div className="flex items-center gap-4 md:col-span-4 md:col-start-9 md:justify-end">
            <Peek />
            <p className="text-[15px] leading-snug"><b className="font-semibold">Trải nghiệm trước.</b><br /><span className="text-neutral-500">Quyết định sau.</span></p>
          </div>
        </div>
      </section>

      <section aria-label="Các mẫu website" className="mt-14 overflow-hidden py-10 md:mt-20">
        <ul className="lab-marquee flex w-max gap-8 px-4">
          {strip.map((it, i) => (
            <li key={i} className="w-[300px] shrink-0 md:w-[440px]" style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}>
              <a href={it.href ?? "#showroom"} className="block">
                <Shot it={it} className="aspect-[16/10] rounded-xl shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)] ring-1 ring-black/5" />
                <p className="mt-3 text-[13px] text-neutral-500"><span className="text-neutral-900">{it.name}</span> · {it.industry} · {it.style}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="showroom" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="text-[clamp(2.4rem,5vw,4.6rem)] font-medium leading-[0.95] tracking-[-0.045em]">Showroom <em className="font-normal [font-family:var(--f-fr)]" style={{ color: OR }}>mẫu website</em></h2>
          <p className="max-w-sm text-[15px] text-neutral-500">3 mẫu chạy thật, 5 hướng đang thực hiện. Mọi mẫu là thương hiệu giả định do BizForge thiết kế.</p>
        </div>
        <Showroom accent={OR} />
      </section>
      <p className="pb-28 text-center text-[13px] text-neutral-400">Phương án A · chỉ dựng hero và showroom để duyệt hướng. Dịch vụ, quy trình, bảng giá dựng sau khi chọn.</p>
    </div>
  );
}
