import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { display, displayX, body } from "@/components/v5/fonts";
import { V5Header } from "@/components/v5/Shell";
import { HeroA } from "@/components/v5/hero/HeroA";
import { HeroB } from "@/components/v5/hero/HeroB";
import { HeroC } from "@/components/v5/hero/HeroC";

const concepts = {
  a: { name: "A · Immersive 3D", note: "WebGL: các mẫu là màn hình cong bao quanh người xem. Kéo để xoay, bấm để mở. Ưu tiên hiệu ứng WOW." },
  b: { name: "B · Editorial Premium", note: "Chữ cực lớn, bố cục bất đối xứng, danh mục mẫu như mục lục tạp chí. Ưu tiên bản sắc và sang trọng." },
  c: { name: "C · Interactive Showroom", note: "Bức tường mẫu website trôi liên tục, chọn ngành để làm nổi mẫu phù hợp. Ưu tiên trình diễn số lượng." },
} as const;
type V = keyof typeof concepts;

export function generateStaticParams() { return (Object.keys(concepts) as V[]).map((variant) => ({ variant })); }
export const metadata: Metadata = { title: "BizForge V5: Hero concept", robots: { index: false, follow: false } };

/** Three hero concepts the Founder can try side by side. The V5 homepage uses A+C (CSS 3D wall you drive). */
export default async function HeroConcept({ params }: { params: Promise<{ variant: string }> }) {
  const l = await lang(); const v = (await params).variant as V; if (!concepts[v]) notFound();
  return (
    <div className={`v5 ${display.variable} ${displayX.variable} ${body.variable} min-h-dvh overflow-x-clip`}>
      <V5Header l={l} base={`/${l}/v5`} />
      <main id="main">
        {v === "a" && <HeroA l={l} />}{v === "b" && <HeroB l={l} />}{v === "c" && <HeroC l={l} />}
        <nav aria-label="Các concept Hero" className="border-t border-[var(--line)] bg-white">
          <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-3 px-5 py-6 md:px-10">
            <p className="mr-4 max-w-[60ch] text-[15px] text-[var(--ink-2)]"><b className="font-semibold">{concepts[v].name}.</b> {concepts[v].note}</p>
            {(Object.keys(concepts) as V[]).map((k) => <a key={k} href={`/${l}/v5/hero/${k}`} aria-current={k === v ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full px-4 text-[14px] ${k === v ? "bg-[var(--ink)] text-white" : "ring-1 ring-[var(--line-2)] hover:bg-[var(--paper-2)]"}`}>{concepts[k].name}</a>)}
            <a href={`/${l}/v5`} className="inline-flex min-h-11 items-center rounded-full bg-[var(--or)] px-4 text-[14px] font-semibold">V5 đầy đủ (A+C)</a>
          </div>
        </nav>
      </main>
    </div>
  );
}
