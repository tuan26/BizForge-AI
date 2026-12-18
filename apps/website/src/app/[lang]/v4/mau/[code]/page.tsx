import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "@/lib/root-lang";
import { interTight } from "@/components/lab/fonts";
import { V4Header, V4Footer } from "@/components/v4/Shell";
import { Frame } from "@/components/v4/Frame";
import { ContactV4 } from "@/components/v4/Contact";
import { IconOpen } from "@/components/v4/icons";
import { byCode, kinds, levels, live } from "@/content/showroom";

export function generateStaticParams() { return live.map((s) => ({ code: s.code })); }
export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const s = byCode((await params).code);
  return { title: s ? `${s.code} ${s.name}: mẫu website ${s.industry.toLowerCase()} | BizForge` : "BizForge", robots: { index: false, follow: false } };
}

/** Sample detail: generated from the catalog, one page per code (e.g. /vi/v4/mau/BF-FOOD-001). */
export default async function SamplePage({ params }: { params: Promise<{ code: string }> }) {
  const l = await lang(); const s = byCode((await params).code); if (!s) notFound();
  const related = live.filter((x) => x.code !== s.code && (x.industry === s.industry || x.level === s.level)).slice(0, 3);
  const rows: [string, string][] = [["Mã mẫu", s.code], ["Loại", kinds[s.kind]], ["Ngành", s.industry], ["Phong cách", s.style], ["Gói gợi ý", levels[s.level].name], ["Kiểu chữ", s.type], ["Công nghệ", s.tech.join(", ")]];
  return (
    <div className={`v4 ${interTight.variable} min-h-dvh overflow-x-clip`}>
      <V4Header l={l} base={`/${l}/v4`} />
      <main>
        <section className="mx-auto max-w-[1400px] px-5 pb-20 pt-10 md:px-10 md:pt-14">
          <p className="text-[14px] text-[#5E5E58]"><a href={`/${l}/v4#showroom`} className="underline underline-offset-4 hover:text-[#0E0E0C]">Showroom</a> / <span className="tnum">{s.code}</span></p>
          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">{s.name}</h1>
              <p className="mt-5 max-w-[36rem] text-[18px] leading-relaxed text-[#3A3A36]">{s.summary}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a href={s.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-[#0E0E0C] px-6 py-3.5 text-[15px] font-medium text-white hover:bg-[#2A2A27]">Mở bản chạy thật<IconOpen /></a>
              <a href="#lien-he" className="rounded-full bg-[#FF5B1F] px-6 py-3.5 text-[15px] font-semibold text-[#0E0E0C] hover:bg-[#FF7440]">Thiết kế tương tự</a>
            </div>
          </div>
          <div className="mt-12"><Frame s={s} priority /></div>
        </section>

        <section className="border-t border-[#E7E6E1] bg-[#F6F6F3]">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:px-10 lg:grid-cols-12">
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-7">
              {rows.map(([k, v]) => <div key={k} className="border-t border-[#CFCEC7] pt-3"><dt className="text-[13px] text-[#5E5E58]">{k}</dt><dd className="mt-1 text-[16px]">{v}</dd></div>)}
              <div className="border-t border-[#CFCEC7] pt-3"><dt className="text-[13px] text-[#5E5E58]">Bảng màu</dt><dd className="mt-2 flex gap-2">{s.palette.map((c) => <span key={c} title={c} className="size-7 rounded-full ring-1 ring-black/10" style={{ background: c }} />)}</dd></div>
            </dl>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em]">Chức năng trong bản mẫu</h2>
              <ul className="mt-4 space-y-2 text-[16px]">{s.functions.map((f) => <li key={f} className="border-b border-[#E7E6E1] pb-2">{f}</li>)}</ul>
              <p className="mt-6 text-[14px] leading-relaxed text-[#5E5E58]">Bản mẫu dùng dữ liệu minh hoạ. Khi bạn chọn mẫu, BizForge thay nội dung, hình ảnh, màu sắc theo thương hiệu của bạn và làm chức năng thật (đặt lịch, giỏ hàng, quản trị) theo gói.</p>
              {s.credit && <p className="mt-4 text-[13px] text-[#5E5E58]">{s.credit}</p>}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10">
            <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-semibold tracking-[-0.03em]">Mẫu liên quan</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((r) => (
                <a key={r.code} href={`/${l}/v4/mau/${r.code}`} className="group block">
                  <Frame s={r} phone={false} />
                  <p className="mt-3 text-[16px] font-medium">{r.name} <span className="font-normal text-[#5E5E58]">· {r.industry}</span></p>
                </a>
              ))}
            </div>
          </section>
        )}

        <section id="lien-he" className="mx-auto grid max-w-[1400px] scroll-mt-16 gap-12 border-t border-[#E7E6E1] px-5 py-20 md:grid-cols-12 md:px-10">
          <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] font-semibold leading-[1] tracking-[-0.04em] md:col-span-5">Muốn website theo phong cách {s.name}?</h2>
          <div className="md:col-span-6 md:col-start-7"><ContactV4 initial={`${s.code} ${s.name}`} /></div>
        </section>
      </main>
      <V4Footer />
    </div>
  );
}
