import Link from "next/link";

const dirs = [
  { href: "a", t: "A. Minimal Premium", d: "Sáng, tối giản, tinh tế. Geist, logo B." },
  { href: "b", t: "B. Creative Editorial", d: "Sáng, giàu hình ảnh, kiểu tạp chí. Bricolage Grotesque, logo C." },
  { href: "c", t: "C. Interactive Studio", d: "Sáng, tương tác: đổi mẫu, kéo so sánh trước/sau. Mona Sans, logo A." },
];

export default async function V2Index({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return (
    <main className="v2 min-h-screen px-6 py-20">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">BizForge V2: ba phương án homepage</h1>
        <p className="mt-3 text-muted">Bản xem trước để Founder chọn hướng. Không index. Các website mẫu là Concept minh họa.</p>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {dirs.map((d) => (
            <li key={d.href}><Link href={`/${lang}/v2/${d.href}`} className="block py-5 hover:text-accent-ink"><span className="text-lg font-semibold">{d.t}</span><span className="mt-1 block text-sm text-muted">{d.d}</span></Link></li>
          ))}
        </ul>
      </div>
    </main>
  );
}
