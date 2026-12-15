import { benefits } from "@/components/v2/content";

/** Why BizForge: only claims BizForge can keep (approved V2/V3 wording). No numbers, clients or rankings. */
export function WhyV5() {
  return (
    <div className="grid gap-x-12 gap-y-16 lg:grid-cols-12">
      <div className="bg-[var(--or)] p-8 text-[var(--ink)] md:p-12 lg:col-span-5 lg:row-span-2 lg:self-start">
        <p className="text-[15px] font-medium">Điểm khác biệt chính</p>
        <p className="fd mt-6 text-[clamp(2.2rem,4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.04em]">Bạn bấm thử website trước khi trả tiền.</p>
        <p className="mt-6 max-w-[38ch] text-[17px] leading-relaxed">BizForge làm bản mẫu chạy thật trên trình duyệt, miễn phí với khách phù hợp. Bạn mở trên điện thoại của mình, góp ý, và chỉ quyết định khi đã ưng.</p>
      </div>
      <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-7">
        {benefits.map((b) => (
          <li key={b.t} className="border-t border-[var(--line-2)] py-8">
            <h3 className="fd text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.03em]">{b.t}</h3>
            <p className="mt-3 max-w-[40ch] text-[16px] leading-relaxed text-[var(--ink-2)]">{b.d}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
