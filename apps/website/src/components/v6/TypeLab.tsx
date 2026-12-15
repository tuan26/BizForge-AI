"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { LogoV3 } from "@/components/v3/Logo";
import { pricing, formatMoney } from "@/config/pricing";
import { featured } from "@/content/showroom";
import { OPTS, type OptId } from "./opts";


const sample = featured[0];
const levels = pricing.levels.filter((l) => l.id !== "starter" && l.id !== "l4");
const steps = ["Hiểu doanh nghiệp", "Bản mẫu chạy thật", "Bạn góp ý, chỉnh sửa", "Bàn giao, đồng hành"];

/** Same content, image and layout for every option; only the type system (data-o) changes. */
export function TypeLab({ l }: { l: string }) {
  const [o, setO] = useState<OptId>("c");
  useEffect(() => {
    const h = location.hash.slice(1) as OptId;
    if (OPTS.some((x) => x.id === h)) setO(h); // eslint-disable-line react-hooks/set-state-in-effect -- read hash once after hydration
  }, []);
  const pick = (id: OptId) => { setO(id); history.replaceState(null, "", `#${id}`); };
  const cur = OPTS.find((x) => x.id === o)!;
  return (
    <>
      <div className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3 md:px-10">
          <a href={`/${l}/v6/typography/compare`} className="text-[13px] font-medium underline underline-offset-4">So sánh nhanh 5 phương án</a>
          <div role="radiogroup" aria-label="Phương án typography" className="flex flex-wrap gap-1.5">
            {OPTS.map((x) => (
              <button key={x.id} role="radio" aria-checked={o === x.id} onClick={() => pick(x.id)}
                className={`min-h-10 rounded-full px-4 text-[14px] font-medium transition-colors ${o === x.id ? "bg-[var(--ink)] text-white" : "ring-1 ring-[var(--line-2)] hover:bg-[var(--paper-2)]"}`}>
                {x.id.toUpperCase()}<span className="sr-only">: {x.pair}</span>
              </button>
            ))}
          </div>
          <p className="text-[13px] text-[var(--muted)]" aria-live="polite"><b className="font-semibold text-[var(--ink)]">{cur.name}</b> · {cur.pair}</p>
        </div>
      </div>

      <div className="v6t" data-o={o}>
        {/* 1 Hero */}
        <section className="mx-auto grid max-w-[1480px] gap-10 px-5 pb-20 pt-14 md:px-10 lg:grid-cols-12 lg:pt-20">
          <div className="lg:col-span-7">
            <p className="t-label text-[var(--or-ink)]">Hero heading · 80–112px</p>
            <h1 className="t-hero mt-6">Bấm thử website <span className="t-acc">trước khi bạn quyết định.</span></h1>
            <p className="t-body mt-8 max-w-[46ch] text-[var(--ink-2)]">BizForge làm website riêng cho từng doanh nghiệp nhỏ: quán ăn, spa, xưởng sản xuất, cửa hàng. Bạn xem bản mẫu chạy thật trên điện thoại của mình, góp ý, rồi mới trả tiền.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href="#lab-contact" className="t-btn inline-flex min-h-12 items-center rounded-full bg-[var(--or)] px-6 text-[var(--ink)]">Kể về doanh nghiệp của bạn</a>
              <a href="#lab-pricing" className="t-btn inline-flex min-h-12 items-center rounded-full px-5 ring-1 ring-[var(--line-2)]">Xem bảng giá</a>
            </div>
          </div>
          <figure className="lg:col-span-5 lg:pt-10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[var(--stage)] ring-1 ring-black/5">
              <Image src={sample.shots.desktop} alt={`Ảnh chụp mẫu ${sample.name}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-top" priority />
            </div>
            <figcaption className="t-cap mt-3 flex justify-between text-[var(--muted)]"><span>{sample.name} · {sample.industry}</span><span>{sample.code} · Concept</span></figcaption>
          </figure>
        </section>

        {/* 2 Philosophy: contrast through weight and colour, not size */}
        <section className="border-y border-[var(--line)] bg-[var(--paper-2)]">
          <div className="mx-auto grid max-w-[1480px] gap-8 px-5 py-20 md:px-10 lg:grid-cols-12">
            <p className="t-label text-[var(--muted)] lg:col-span-3">Section heading · 48–72px</p>
            <h2 className="t-sec lg:col-span-9"><span className="block text-[var(--muted)]">Website đẹp là điểm bắt đầu.</span><span className="block"><span className="t-acc !text-[var(--ink)]">Website mang lại khách hàng mới</span> là mục tiêu.</span></h2>
          </div>
        </section>

        {/* 3 Process with large numbers */}
        <section className="mx-auto max-w-[1480px] px-5 py-20 md:px-10">
          <div className="grid gap-6 lg:grid-cols-12">
            <h2 className="t-sub lg:col-span-4">Bốn bước, <span className="t-acc">không bất ngờ</span>.</h2>
            <p className="t-body text-[var(--ink-2)] lg:col-span-5 lg:col-start-7">Subheading 24–32px, body 16–18px. Số trang trí 80–120px, weight 300–500: số đứng một mình nên nhẹ, để chữ bên cạnh dẫn ý.</p>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[6px] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s} className="bg-white p-6 pb-8">
                <span className={`t-num block text-[clamp(4.5rem,8vw,112px)] ${i === 1 ? "text-[var(--or-ink)]" : "text-[#8F8E87]"}`}>0{i + 1}</span>
                <span className="t-sub mt-6 block !text-[22px]">{s}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 4 Pricing row from config (unchanged prices) */}
        <section id="lab-pricing" className="mx-auto max-w-[1480px] px-5 pb-20 md:px-10">
          <p className="t-label text-[var(--muted)]">Pricing · số liệu lấy từ cấu hình, chưa duyệt</p>
          <div className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {levels.map((lv) => (
              <div key={lv.id} className="grid items-baseline gap-3 py-7 md:grid-cols-12">
                <span className="t-cap font-medium text-[var(--muted)] md:col-span-1">{lv.code}</span>
                <div className="md:col-span-5"><h3 className="t-sub !text-[26px]">{lv.name}</h3><p className="t-cap mt-1 text-[var(--ink-2)]">Hợp với: {lv.bestFor}</p></div>
                <p className="t-num text-[clamp(2rem,3.4vw,48px)] md:col-span-4 md:text-right" style={{ lineHeight: 1 }}>{formatMoney(lv.designFee)}</p>
                <span className="t-cap text-[var(--muted)] md:col-span-2 md:text-right">{lv.pages} · {lv.delivery}</span>
              </div>
            ))}
          </div>
          <p className="t-cap mt-3 text-[var(--muted)]">Giá chưa gồm VAT. Bảng giá là đề xuất đang chờ duyệt; lab chỉ thử cách trình bày, không đổi số.</p>
        </section>

        {/* 5 FAQ */}
        <section className="mx-auto max-w-[1480px] px-5 pb-20 md:px-10">
          <details open className="border-y border-[var(--line-2)]">
            <summary className="t-sub flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-6 !text-[clamp(1.2rem,1.8vw,24px)] [&::-webkit-details-marker]:hidden">Các mẫu trong showroom có phải khách hàng thật không?<span aria-hidden className="text-[var(--muted)]">−</span></summary>
            <p className="t-body max-w-[68ch] pb-8 text-[var(--ink-2)]">Không. Các mẫu hiện tại là thương hiệu giả định (Concept) do BizForge thiết kế và lập trình để minh hoạ năng lực. Khi có dự án khách hàng thật, showroom sẽ ghi rõ.</p>
          </details>
        </section>

        {/* 6 Vietnamese stress test */}
        <section className="mx-auto max-w-[1480px] px-5 pb-20 md:px-10">
          <p className="t-label text-[var(--muted)]">Kiểm tra dấu tiếng Việt</p>
          <p className="t-hero mt-6 !text-[clamp(2.2rem,5.6vw,80px)] uppercase">Đặt lịch • Ưu đãi • Nội thất Ở Huế</p>
          <p className="t-sec mt-6 !text-[clamp(1.8rem,3.6vw,52px)]">Quý khách hỏi: ưu đãi tháng Mười Một có áp dụng cho Ẩm thực, Mỹ phẩm, Nội thất không?</p>
          <p className="t-sub mt-6 break-words">Ầ Ẩ Ẫ Ậ Ắ Ằ Ẳ Ẵ Ặ Ế Ề Ể Ễ Ệ Ố Ồ Ổ Ỗ Ộ Ớ Ờ Ở Ỡ Ợ Ứ Ừ Ử Ữ Ự Ỳ Ỷ Ỹ Ỵ Đ</p>
          <p className="t-sub mt-2 break-words"><span className="t-acc">ầ ẩ ẫ ậ ắ ằ ẳ ẵ ặ ế ề ể ễ ệ ố ồ ổ ỗ ộ ớ ờ ở ỡ ợ ứ ừ ử ữ ự ỳ ỷ ỹ ỵ đ</span></p>
          <p className="t-body mt-6 max-w-[70ch] text-[var(--ink-2)]">Người Việt đọc dấu trước khi đọc chữ: nếu dấu hỏi, dấu ngã chồng lên mũ của dòng trên, cả tiêu đề trông lỗi. Vì vậy line-height tiêu đề trong lab không thấp hơn 1.0, và mỗi phương án được xem ở dòng chữ hoa phía trên.</p>
        </section>

        {/* 7 Footer lockup */}
        <section id="lab-contact" aria-label="Footer lockup" className="bg-[var(--ink)] text-white [--mark-eye:#0E0E0C]">
          <div className="mx-auto max-w-[1480px] px-5 pb-10 pt-20 md:px-10">
            <p className="t-sec max-w-[18ch]">Hãy kể cho chúng tôi về <span className="t-acc !text-white">doanh nghiệp của bạn.</span></p>
            <p className="t-body mt-6 max-w-[48ch] text-white/70">Một cuộc trò chuyện ngắn về khách hàng của bạn, bạn đang bán gì và website cần làm việc gì. Bản mẫu đến sau.</p>
            <LogoV3 className="mt-20 h-auto w-full" tail="#FF5B1F" />
            <div className="t-cap mt-6 flex flex-wrap justify-between gap-3 text-white/60"><span>Build Fast. Grow Smart.</span><span>Trang thử nghiệm typography · không index</span></div>
          </div>
        </section>
      </div>
    </>
  );
}
