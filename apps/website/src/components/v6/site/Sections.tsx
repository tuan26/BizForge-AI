import { live } from "@/content/showroom";
import { benefits } from "@/components/v2/content";
import { pricing } from "@/config/pricing";
import { commercialModels, warranty } from "@/config/policies";
import { Curl } from "./Curl";

/* ---------------- Process: four steps side by side (desktop) / compact stack (mobile). No scroll-jacking. ---------------- */
const steps = [
  { t: "Hiểu doanh nghiệp của bạn", d: "Xem website hoặc fanpage hiện tại, đối thủ và khách hàng. Chốt việc chính: đặt lịch, bán hàng hay nhận báo giá." },
  { t: "Dựng bản mẫu chạy thật", d: "Theo ngành và thương hiệu của bạn, trên trình duyệt thật. Miễn phí với khách phù hợp." },
  { t: "Bạn bấm thử, rồi mới quyết định", d: "Mở bản mẫu trên điện thoại của bạn, bấm thử, góp ý. Chưa ưng thì chưa trả tiền.", key: true },
  { t: "Hoàn thiện và vận hành", d: "Nội dung, quản trị, kiểm thử tốc độ và SEO kỹ thuật. Tài khoản đứng tên bạn, hosting và bảo trì theo gói." },
];
const ex = live.find((x) => x.featured) ?? live[0];

function Mini({ i }: { i: number }) {
  if (i === 0) return (
    <div className="h-full w-full bg-white p-4 text-[12.5px] ring-1 ring-[var(--line)]">
      <p className="text-[var(--muted)]">Phiếu phân tích · ví dụ</p>
      {["Khách đến từ: Google Maps", "Việc khách cần: đặt bàn", "Điểm nghẽn: chờ trả lời tin nhắn"].map((x, n) => (
        <p key={x} className="mt-2.5 flex gap-2 border-t border-[var(--line)] pt-2.5"><span className="tabular-nums text-[var(--muted)]">0{n + 1}</span>{x}</p>
      ))}
    </div>
  );
  if (i === 1) return (
    <div className="relative h-full w-full overflow-hidden bg-white ring-1 ring-[var(--line)]">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img src={ex.shots.desktop} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-y-0 left-0 w-1/2 bg-[#F7F7F5] p-3" aria-hidden>
        <div className="h-2 w-1/3 bg-[var(--line-2)]" /><div className="mt-5 h-4 w-4/5 bg-[var(--line-2)]" /><div className="mt-1.5 h-4 w-3/5 bg-[var(--line-2)]" />
        <div className="mt-4 h-1.5 w-full bg-[var(--line)]" /><div className="mt-1.5 h-1.5 w-5/6 bg-[var(--line)]" /><div className="mt-4 h-6 w-16 rounded-full bg-[var(--line-2)]" />
      </div>
      <div className="absolute inset-y-0 left-1/2 w-[2px] bg-[var(--or)]" aria-hidden />
    </div>
  );
  if (i === 2) return (
    <div className="flex h-full w-full items-end justify-center gap-3 bg-[var(--or)] px-4 pt-4">
      <div className="w-[38%] max-w-[120px] overflow-hidden rounded-t-[16px] border-[5px] border-b-0 border-[var(--ink)] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img src={ex.shots.mobile} alt="" loading="lazy" className="aspect-[520/900] w-full object-cover object-top" />
      </div>
      <div className="mb-5 space-y-1.5 text-[12.5px]">
        <p className="rounded-full bg-white px-3 py-1.5">Góp ý: đổi ảnh đầu trang</p>
        <p className="rounded-full bg-[var(--ink)] px-3 py-1.5 font-medium text-white">Duyệt bản mẫu ✓</p>
      </div>
    </div>
  );
  return (
    <div className="h-full w-full bg-[var(--ink)] p-4 text-[12.5px] text-white">
      <p className="text-white/60">Bàn giao</p>
      {["Kiểm thử máy tính, điện thoại", "Đo tốc độ tải trang", "Tài khoản đứng tên bạn"].map((x) => (
        <p key={x} className="mt-2.5 flex items-center gap-2 border-t border-white/15 pt-2.5"><span className="grid size-4 place-items-center rounded-full bg-[var(--or)] text-[var(--ink)]" aria-hidden><svg viewBox="0 0 24 24" className="size-2.5 fill-none stroke-current stroke-[3.5]"><path d="m5 12 5 5 9-10" /></svg></span>{x}</p>
      ))}
    </div>
  );
}

export function ProcessV6() {
  return (
    <ol tabIndex={0} aria-label="Bốn bước làm website. Trên điện thoại, vuốt ngang để xem." className="-mx-5 flex snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 [scrollbar-width:none] md:gap-px md:bg-[var(--line)] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.t} className="flex w-[82%] shrink-0 snap-start flex-col border-r border-[var(--line)] bg-white px-4 pb-8 pt-6 first:pl-0 md:w-auto md:border-0 md:px-6 md:odd:pl-0 lg:odd:pl-6 lg:first:!pl-0 lg:last:pr-0">
          <div className="flex items-baseline justify-between">
            <span className={`num text-[64px] md:text-[80px] ${s.key ? "text-[var(--ink)]" : "text-[#8F8E87]"}`}>0{i + 1}</span>
            {s.key && <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-1 text-[12.5px] font-medium text-white"><Curl className="size-3" />Khác biệt của BizForge</span>}
          </div>
          <h3 className="h-card mt-5">{s.t}</h3>
          <p className="mt-2 text-[15px] text-[var(--ink-2)]">{s.d}</p>
          <div className="mt-6 lg:mt-auto lg:pt-6"><div className="aspect-[16/10] overflow-hidden rounded-[4px]"><Mini i={i} /></div></div>
        </li>
      ))}
    </ol>
  );
}
export const ProcessHint = () => <p className="cap mt-4 md:hidden" aria-hidden>Vuốt ngang để xem 4 bước →</p>;

/* ---------------- Services: what the owner gets (approved V2/V3 copy), Swiss two-column index ---------------- */
const icons = [
  "M8 2v3M16 2v3M3.5 9h17M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 19 20.5H5A1.5 1.5 0 0 1 3.5 19V6A1.5 1.5 0 0 1 5 4.5Z M8 14l2.5 2.5L16 11",
  "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z M20.5 20.5 16 16",
  "M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5Z M11 18.5h2",
  "M4 20h4L19 9l-4-4L4 16v4Z M13.5 6.5l4 4",
  "M12 3a9 9 0 1 0 0 18c1.2 0 1.5-.8 1.5-1.6 0-1.2-1-1.4-1-2.4s.8-1.5 2-1.5h2A3.5 3.5 0 0 0 21 12a9 9 0 0 0-9-9Z M7.5 11.5h.01M10 7.5h.01M15 7.5h.01",
  "M12 2.5 4.5 5.5v6c0 4.5 3.2 8.3 7.5 10 4.3-1.7 7.5-5.5 7.5-10v-6L12 2.5Z M9 12l2 2 4-4",
];
export function ServicesV6() {
  return (
    <ul className="grid border-t border-[var(--ink)] md:grid-cols-2 md:gap-x-10">
      {benefits.map((b, i) => (
        <li key={b.t} className="grid grid-cols-[40px_1fr] gap-x-4 border-b border-[var(--line)] py-6">
          <svg viewBox="0 0 24 24" aria-hidden className="mt-1 size-6 fill-none stroke-[var(--ink)] stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]"><path d={icons[i % icons.length]} /></svg>
          <div><h3 className="h-card !text-[1.2rem]">{b.t}</h3><p className="mt-1.5 max-w-[46ch] text-[15px] text-[var(--ink-2)]">{b.d}</p></div>
        </li>
      ))}
    </ul>
  );
}

/* ---------------- FAQ: answers come from src/config, nothing promised that the config does not say ---------------- */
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
export function FaqV6() {
  return (
    <div className="border-b border-[var(--line-2)]">
      {faqs.map(([q, a]) => (
        <details key={q} className="group border-t border-[var(--line-2)]">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <span className="h-card !text-[clamp(1.1rem,1.6vw,1.3rem)]">{q}</span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full ring-1 ring-[var(--line-2)] transition-transform duration-300 group-open:rotate-45" aria-hidden>
              <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[1.8]"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="max-w-[68ch] pb-7 text-[16px] text-[var(--ink-2)]">{a}</p>
        </details>
      ))}
    </div>
  );
}
