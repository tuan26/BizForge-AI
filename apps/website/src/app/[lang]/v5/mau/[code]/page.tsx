import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { display, body } from "@/components/v5/fonts";
import { V5Header, V5Footer } from "@/components/v5/Shell";
import { DetailPreview } from "@/components/v5/DetailPreview";
import { ContactV5 } from "@/components/v5/ContactV5";
import { byCode, kinds, levels, live } from "@/content/showroom";

export function generateStaticParams() { return live.map((s) => ({ code: s.code })); }
export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const s = byCode((await params).code);
  return { title: s ? `${s.code} ${s.name}: mẫu website ${s.industry.toLowerCase()} | BizForge` : "BizForge", robots: { index: false, follow: false } };
}

/** V5 sample detail: live preview (iframe of the running concept), facts, palette, related samples, request form. */
export default async function SampleV5({ params }: { params: Promise<{ code: string }> }) {
  const l = await lang(); const s = byCode((await params).code); if (!s) notFound();
  const base = `/${l}/v5`;
  const related = live.filter((x) => x.code !== s.code).sort((a, b) => Number(b.industry === s.industry) - Number(a.industry === s.industry) || Number(b.level === s.level) - Number(a.level === s.level)).slice(0, 3);
  const rows: [string, string][] = [["Mã mẫu", s.code], ["Loại", kinds[s.kind]], ["Ngành", s.industry], ["Phong cách", s.style], ["Gói gợi ý", levels[s.level].name], ["Kiểu chữ", s.type], ["Công nghệ", s.tech.join(", ")]];
  return (
    <div className={`v5 ${display.variable} ${body.variable} min-h-dvh overflow-x-clip`}>
      <V5Header l={l} base={base} />
      <main id="main">
        <section className="mx-auto max-w-[1480px] px-5 pb-20 pt-10 md:px-10 md:pt-14">
          <p className="text-[15px] text-[var(--muted)]"><a href={`${base}#showroom`} className="underline underline-offset-4 hover:text-[var(--ink)]">Showroom</a> / <span className="tnum">{s.code}</span></p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="fd text-[clamp(2.8rem,7vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.05em] lg:col-span-7">{s.name}</h1>
            <p className="text-[18px] leading-relaxed text-[var(--ink-2)] lg:col-span-5">{s.summary}</p>
          </div>
          <div className="mt-12"><DetailPreview s={s} /></div>
          <div className="mt-16 grid gap-12 lg:grid-cols-12">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 lg:col-span-7">
              {rows.map(([k, v]) => <div key={k} className="border-t border-[var(--line-2)] pt-4"><dt className="text-[14px] text-[var(--muted)]">{k}</dt><dd className="mt-1 text-[16px]">{v}</dd></div>)}
            </dl>
            <div className="lg:col-span-5">
              <p className="text-[14px] text-[var(--muted)]">Chức năng</p>
              <ul className="mt-3 flex flex-wrap gap-2">{s.functions.map((f) => <li key={f} className="rounded-full bg-[var(--paper-2)] px-4 py-2 text-[15px]">{f}</li>)}</ul>
              <p className="mt-8 text-[14px] text-[var(--muted)]">Bảng màu</p>
              <div className="mt-3 flex gap-2">{s.palette.map((p) => <span key={p} className="size-10 rounded-full ring-1 ring-black/10" style={{ background: p }} title={p} />)}</div>
              {s.credit && <p className="mt-8 text-[14px] text-[var(--muted)]">{s.credit}</p>}
            </div>
          </div>
        </section>
        <section className="border-t border-[var(--line)] bg-[var(--paper-2)]">
          <div className="mx-auto max-w-[1480px] px-5 py-20 md:px-10">
            <h2 className="fd text-[clamp(2rem,3.6vw,3.2rem)] font-semibold tracking-[-0.04em]">Mẫu liên quan</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((x) => (
                <a key={x.code} href={`${base}/mau/${x.code}`} className="group block">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img src={x.shots.desktop} alt={`Website concept ${x.name}`} loading="lazy" className="aspect-[16/10.5] w-full rounded-[6px] object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" />
                  <p className="fd mt-4 text-[1.4rem] font-semibold tracking-[-0.03em]">{x.name}</p>
                  <p className="text-[15px] text-[var(--ink-2)]">{x.industry} · {x.style}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="lien-he" className="mx-auto grid max-w-[1480px] scroll-mt-16 gap-12 px-5 py-24 md:px-10 lg:grid-cols-12">
          <h2 className="fd text-[clamp(2.2rem,4.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.045em] lg:col-span-5">Muốn website giống {s.name}?</h2>
          <div className="lg:col-span-6 lg:col-start-7"><ContactV5 initial={`Mẫu tương tự ${s.name}`} /></div>
        </section>
      </main>
      <V5Footer l={l} base={base} />
    </div>
  );
}
