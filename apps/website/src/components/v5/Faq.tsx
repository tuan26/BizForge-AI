import { pricing } from "@/config/pricing";
import { commercialModels, warranty } from "@/config/policies";

/** Answers come from src/config (pricing, policies): nothing promised here that the config does not say. */
const delivery = pricing.levels.map((l) => `${l.code}: ${l.delivery}`).join("; ");
const faqs: [string, string][] = [
  ["Bản thiết kế mẫu có mất phí không?", "Bản mẫu chạy thật được làm miễn phí với khách phù hợp. Bạn xem trên điện thoại của mình, góp ý, và chưa ưng thì chưa trả tiền."],
  ["Mất bao lâu để có website?", `Tuỳ gói: ${delivery}. Thời gian tính từ khi bạn duyệt bản mẫu và gửi đủ nội dung.`],
  ["Tôi có sở hữu website không?", commercialModels.map((m) => `${m.name}: ${m.own}`).join(" ")],
  ["Sau khi bàn giao, ai lo kỹ thuật?", `${commercialModels[0].infra} ${warranty.notes[0]} ${warranty.notes[1]}`],
  ["Tôi có tự sửa nội dung được không?", "Từ gói L1 có CMS để bạn tự đổi giá, ảnh, dịch vụ. Ngoài ra có giờ hỗ trợ chỉnh nội dung hằng tháng theo gói."],
  ["Website có lên top Google không?", "BizForge không hứa thứ hạng. Website được dựng đúng chuẩn SEO kỹ thuật để công cụ tìm kiếm và trợ lý AI hiểu bạn bán gì, ở đâu. Thứ hạng còn phụ thuộc nội dung, đánh giá và đối thủ."],
  ["Các mẫu trong showroom có phải khách hàng thật không?", "Không. Các mẫu hiện tại là thương hiệu giả định (Concept) do BizForge thiết kế và lập trình để minh hoạ năng lực. Khi có dự án khách hàng thật, showroom sẽ ghi rõ."],
  ["Giá đã gồm VAT chưa?", "Giá chưa gồm VAT (nếu có), tên miền và dịch vụ bên thứ ba. Bảng giá hiện là đề xuất, đang chờ duyệt, chưa phải báo giá chính thức."],
];

export function FaqV5() {
  return (
    <div className="border-b border-[var(--line-2)]">
      {faqs.map(([q, a]) => (
        <details key={q} className="group border-t border-[var(--line-2)]">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="fd text-[clamp(1.25rem,2vw,1.6rem)] font-semibold tracking-[-0.025em]">{q}</span>
            <span className="grid size-10 shrink-0 place-items-center rounded-full ring-1 ring-[var(--line-2)] transition-transform duration-300 group-open:rotate-45" aria-hidden>
              <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-2"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="max-w-[68ch] pb-8 text-[17px] leading-relaxed text-[var(--ink-2)]">{a}</p>
        </details>
      ))}
    </div>
  );
}
