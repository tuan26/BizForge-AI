import type { Metadata } from "next";
import { lang } from "next/root-params";
import { OPTS } from "@/components/v6/opts";

export const metadata: Metadata = { title: "V6 · So sánh nhanh typography", robots: { index: false, follow: false } };

/** All five options side by side: same three lines each. Loads every face, so it is not used for payload numbers. */
export default async function Compare() {
  const l = await lang();
  return (
    <main className="mx-auto max-w-[1480px] px-5 py-10 md:px-10">
      <p className="text-[13px] font-medium text-[var(--or-ink)]">V6 · Typography Lab · <a className="underline underline-offset-4" href={`/${l}/v6/typography`}>quay lại lab</a></p>
      <h1 className="mt-2 text-[15px] text-[var(--ink-2)]">So sánh nhanh 5 phương án trên cùng ba dòng</h1>
      <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
        {OPTS.map((o) => (
          <section key={o.id} aria-label={o.name} className="v6t grid gap-6 py-10 lg:grid-cols-12" data-o={o.id}>
            <p className="text-[13px] lg:col-span-2"><b className="font-semibold">{o.name}</b><span className="block text-[var(--muted)]">{o.pair}</span></p>
            <div className="lg:col-span-10">
              <p className="t-hero !text-[clamp(2.2rem,5.4vw,76px)]">Bấm thử website <span className="t-acc">trước khi bạn quyết định.</span></p>
              <p className="t-sec mt-5 !text-[clamp(1.5rem,2.8vw,40px)]"><span className="text-[var(--muted)]">Website đẹp là điểm bắt đầu.</span> <span className="t-acc !text-[var(--ink)]">Website mang lại khách hàng mới</span> là mục tiêu.</p>
              <div className="mt-5 flex flex-wrap items-end gap-8"><span className="t-num text-[88px]">01 02 03</span><p className="t-body max-w-[56ch] text-[var(--ink-2)]">Ưu đãi tháng Mười Một cho Ẩm thực, Mỹ phẩm, Nội thất: Ầ Ẩ Ẫ Ậ Ặ Ễ Ổ Ỡ Ữ Ự Đ.</p></div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
