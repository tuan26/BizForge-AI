/**
 * Concept websites (fictional brands, clearly labelled "Concept" wherever shown).
 * Pure HTML/CSS/SVG — no stock photos, no AI images. Every size is in cqi so the
 * same markup scales inside any BrowserFrame / PhoneFrame.
 */
export type ConceptId = "spa" | "restaurant" | "cosmetics";

export const concepts: { id: ConceptId; name: string; url: string; industry: string; goal: string; problem: string }[] = [
  { id: "spa", name: "Mây Spa", url: "demo.bizforge.io.vn/may-spa", industry: "Spa & chăm sóc sắc đẹp", goal: "Khách chọn giờ trống và đặt lịch ngay trên website, không cần nhắn tin hỏi.", problem: "Khách nhắn hỏi giờ trống rồi bỏ đi khi chờ trả lời lâu." },
  { id: "restaurant", name: "Gạo Bếp Việt", url: "demo.bizforge.io.vn/gao", industry: "Nhà hàng", goal: "Thực đơn rõ ràng, đặt bàn trong 3 chạm, hiển thị tốt trên Google Maps.", problem: "Thực đơn chỉ là ảnh chụp trên fanpage, khó đọc trên điện thoại, Google không hiểu." },
  { id: "cosmetics", name: "Sương Skincare", url: "demo.bizforge.io.vn/suong", industry: "Mỹ phẩm", goal: "Kể câu chuyện thành phần, dẫn khách tới sản phẩm phù hợp và giỏ hàng.", problem: "Sản phẩm tốt nhưng trông giống hàng trôi nổi trên sàn, khó thuyết phục khách mới." },
];

const serif = { fontFamily: "var(--font-fraunces), Georgia, serif" } as const;

/* ───────────────────────── Mây Spa ───────────────────────── */
function SpaArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 240" className={className} aria-hidden>
      <path d="M20 240V100a80 80 0 0 1 160 0v140z" fill="#C9D3C0" />
      <path d="M48 240V110a52 52 0 0 1 104 0v130z" fill="#A7B79C" />
      <circle cx="132" cy="84" r="22" fill="#F2E3CC" />
      <ellipse cx="100" cy="226" rx="56" ry="12" fill="#8E9F84" />
      <ellipse cx="100" cy="206" rx="40" ry="11" fill="#D8CDBD" />
      <ellipse cx="100" cy="188" rx="27" ry="9" fill="#BFB2A0" />
      <ellipse cx="100" cy="174" rx="16" ry="7" fill="#E8E0D3" />
      <path d="M100 168c-6-18 2-34 14-42-2 14 0 28-14 42z" fill="#5F7356" />
    </svg>
  );
}

export function SpaDesktop() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#F6F3EE] text-[#2F3A2E]">
      <div className="flex items-center justify-between px-[5cqi] py-[2.4cqi] text-[1.3cqi]">
        <span style={serif} className="text-[2.2cqi] tracking-tight">mây spa</span>
        <span className="flex gap-[3cqi] opacity-80"><span>Liệu trình</span><span>Không gian</span><span>Bảng giá</span></span>
        <span className="rounded-full bg-[#2F3A2E] px-[1.8cqi] py-[0.8cqi] text-[#F6F3EE]">Đặt lịch</span>
      </div>
      <div className="grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-[4cqi] px-[5cqi]">
        <div>
          <p className="text-[1.25cqi] text-[#5F7356]">Hà Nội · mở cửa 9:00–21:00</p>
          <p style={serif} className="mt-[1.4cqi] text-[5.4cqi] leading-[1.02] tracking-[-0.02em]">Thư thái giữa<br />lòng phố.</p>
          <p className="mt-[1.6cqi] max-w-[34cqi] text-[1.4cqi] leading-relaxed opacity-75">Liệu trình thảo mộc 90 phút, phòng riêng, trà gừng sau buổi chăm sóc.</p>
          <div className="mt-[2.8cqi] rounded-[1.2cqi] bg-white p-[1.6cqi] shadow-[0_1cqi_3cqi_-1cqi_rgba(47,58,46,.18)]">
            <p className="text-[1.15cqi] opacity-70">Giờ còn trống hôm nay</p>
            <div className="mt-[1cqi] flex gap-[0.9cqi] text-[1.3cqi]">
              {["10:30", "13:00", "15:30", "19:00"].map((t, i) => (
                <span key={t} className={`rounded-[0.8cqi] px-[1.4cqi] py-[0.7cqi] ${i === 1 ? "bg-[#2F3A2E] text-white" : "bg-[#EEF1EA]"}`}>{t}</span>
              ))}
              <span className="ml-auto rounded-[0.8cqi] bg-[#5F7356] px-[1.6cqi] py-[0.7cqi] text-white">Giữ chỗ</span>
            </div>
          </div>
        </div>
        <SpaArt className="h-[88%] justify-self-center" />
      </div>
    </div>
  );
}

export function SpaMobile() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#F6F3EE] px-[7cqi] pt-[14cqi] text-[#2F3A2E]">
      <div className="flex items-center justify-between text-[4cqi]">
        <span style={serif} className="text-[6cqi]">mây spa</span>
        <span className="rounded-full bg-[#2F3A2E] px-[4cqi] py-[1.8cqi] text-[3.6cqi] text-white">Đặt lịch</span>
      </div>
      <SpaArt className="mx-auto mt-[6cqi] h-[52cqi]" />
      <p style={serif} className="mt-[5cqi] text-[10cqi] leading-[1.02]">Thư thái giữa lòng phố.</p>
      <p className="mt-[3cqi] text-[3.8cqi] opacity-75">Liệu trình thảo mộc 90 phút, phòng riêng.</p>
      <div className="mt-[5cqi] grid grid-cols-3 gap-[2cqi] text-center text-[3.6cqi]">
        {["10:30", "13:00", "15:30"].map((t, i) => (
          <span key={t} className={`rounded-[2cqi] py-[2.4cqi] ${i === 1 ? "bg-[#2F3A2E] text-white" : "bg-white"}`}>{t}</span>
        ))}
      </div>
      <span className="mt-[3cqi] rounded-[2cqi] bg-[#5F7356] py-[3cqi] text-center text-[4cqi] text-white">Giữ chỗ 13:00</span>
    </div>
  );
}

/* ───────────────────────── Gạo Bếp Việt ───────────────────────── */
function Bowl({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <circle cx="100" cy="100" r="92" fill="#F4EDE1" />
      <circle cx="100" cy="100" r="74" fill="#E9DFCF" />
      <circle cx="100" cy="100" r="62" fill="#C98B4E" />
      <path d="M58 92c14-12 30-12 44-2s30 10 42-2" stroke="#F1D9A8" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M60 112c14-10 30-10 44 0s28 10 40 0" stroke="#F1D9A8" strokeWidth="7" fill="none" strokeLinecap="round" />
      <ellipse cx="80" cy="72" rx="11" ry="6" fill="#4F7A3A" transform="rotate(-30 80 72)" />
      <ellipse cx="96" cy="66" rx="10" ry="5" fill="#6C9A4E" transform="rotate(20 96 66)" />
      <ellipse cx="128" cy="128" rx="12" ry="6" fill="#4F7A3A" transform="rotate(35 128 128)" />
      <circle cx="118" cy="78" r="5" fill="#B83A2E" /><circle cx="70" cy="128" r="4" fill="#B83A2E" />
      <circle cx="104" cy="134" r="9" fill="#F7F0E2" /><circle cx="104" cy="134" r="4" fill="#E7B43C" />
    </svg>
  );
}

export function RestaurantDesktop() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#1E3A2B] text-[#F4EDE1]">
      <div className="flex items-center justify-between px-[5cqi] py-[2.4cqi] text-[1.3cqi]">
        <span className="text-[2cqi] font-semibold tracking-[0.02em]">GẠO<span className="ml-[0.6cqi] font-normal opacity-70">bếp việt</span></span>
        <span className="flex gap-[3cqi] opacity-80"><span>Thực đơn</span><span>Câu chuyện</span><span>Địa chỉ</span></span>
        <span className="rounded-[0.6cqi] bg-[#E7B43C] px-[1.8cqi] py-[0.8cqi] font-medium text-[#1E3A2B]">Đặt bàn</span>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_1fr] items-center px-[5cqi]">
        <div>
          <p style={serif} className="text-[5.6cqi] leading-[1] tracking-[-0.02em]">Cơm nhà,<br />nấu chậm.</p>
          <div className="mt-[3cqi] max-w-[36cqi] space-y-[1.1cqi] text-[1.35cqi]">
            {[["Bún chả than hoa", "95k"], ["Cá kho tộ niêu đất", "145k"], ["Canh chua cá lóc", "120k"]].map(([n, p]) => (
              <p key={n} className="flex items-baseline gap-[1cqi] border-b border-[#F4EDE1]/15 pb-[1cqi]"><span>{n}</span><span className="ml-auto tabular-nums opacity-80">{p}</span></p>
            ))}
          </div>
          <div className="mt-[2.6cqi] inline-flex gap-[1cqi] rounded-[0.8cqi] bg-[#F4EDE1] p-[0.7cqi] text-[1.2cqi] text-[#1E3A2B]">
            <span className="px-[1cqi] py-[0.5cqi]">Tối nay</span><span className="px-[1cqi] py-[0.5cqi]">4 người</span><span className="rounded-[0.5cqi] bg-[#1E3A2B] px-[1.2cqi] py-[0.5cqi] text-[#F4EDE1]">19:00 · Giữ bàn</span>
          </div>
        </div>
        <Bowl className="h-[82%] justify-self-center" />
      </div>
    </div>
  );
}

export function RestaurantMobile() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#1E3A2B] px-[7cqi] pt-[14cqi] text-[#F4EDE1]">
      <div className="flex items-center justify-between">
        <span className="text-[5.4cqi] font-semibold">GẠO</span>
        <span className="rounded-[1.6cqi] bg-[#E7B43C] px-[4cqi] py-[1.8cqi] text-[3.6cqi] font-medium text-[#1E3A2B]">Đặt bàn</span>
      </div>
      <Bowl className="mx-auto mt-[7cqi] h-[60cqi]" />
      <p style={serif} className="mt-[6cqi] text-[10.5cqi] leading-[1]">Cơm nhà, nấu chậm.</p>
      <div className="mt-[5cqi] space-y-[2.6cqi] text-[3.8cqi]">
        {[["Bún chả than hoa", "95k"], ["Cá kho tộ", "145k"], ["Canh chua", "120k"]].map(([n, p]) => (
          <p key={n} className="flex border-b border-[#F4EDE1]/15 pb-[2cqi]"><span>{n}</span><span className="ml-auto opacity-80">{p}</span></p>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Sương Skincare ───────────────────────── */
function Bottles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 220" className={className} aria-hidden>
      <defs>
        <linearGradient id="glass" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset=".35" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="120" cy="206" rx="104" ry="10" fill="#D9CFE3" />
      <rect x="28" y="96" width="56" height="108" rx="12" fill="#C8B6DA" /><rect x="40" y="76" width="32" height="24" rx="5" fill="#3E3352" />
      <rect x="28" y="96" width="56" height="108" rx="12" fill="url(#glass)" />
      <rect x="96" y="40" width="64" height="164" rx="30" fill="#F2DCD5" /><rect x="114" y="14" width="28" height="30" rx="6" fill="#3E3352" />
      <rect x="96" y="40" width="64" height="164" rx="30" fill="url(#glass)" />
      <rect x="110" y="118" width="36" height="22" rx="3" fill="#fff" opacity=".75" />
      <rect x="172" y="130" width="46" height="74" rx="10" fill="#E7E0EE" /><rect x="172" y="122" width="46" height="14" rx="5" fill="#3E3352" />
    </svg>
  );
}

export function CosmeticsDesktop() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#F1ECF4] text-[#3E3352]">
      <div className="flex items-center justify-between px-[5cqi] py-[2.4cqi] text-[1.3cqi]">
        <span style={serif} className="text-[2.2cqi] italic">Sương</span>
        <span className="flex gap-[3cqi] opacity-80"><span>Sản phẩm</span><span>Thành phần</span><span>Soi da</span></span>
        <span className="opacity-80">Giỏ hàng (1)</span>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_1.1fr] items-center gap-[3cqi] px-[5cqi]">
        <div>
          <p className="text-[1.25cqi] text-[#6E5590]">Serum phục hồi · 30ml</p>
          <p style={serif} className="mt-[1.2cqi] text-[5cqi] leading-[1.02] tracking-[-0.02em]">Da khỏe từ<br />lớp sương đầu.</p>
          <p className="mt-[1.6cqi] max-w-[32cqi] text-[1.35cqi] leading-relaxed opacity-75">Niacinamide 5%, rau má Việt Nam, không hương liệu. Hợp da nhạy cảm.</p>
          <div className="mt-[2.6cqi] flex items-center gap-[1.6cqi] text-[1.35cqi]">
            <span className="rounded-full bg-[#3E3352] px-[2.2cqi] py-[1cqi] text-white">Thêm vào giỏ · 420k</span>
            <span className="underline underline-offset-4">Da tôi hợp không?</span>
          </div>
        </div>
        <Bottles className="h-[80%] justify-self-center" />
      </div>
    </div>
  );
}

export function CosmeticsMobile() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#F1ECF4] px-[7cqi] pt-[14cqi] text-[#3E3352]">
      <div className="flex items-center justify-between text-[3.8cqi]"><span style={serif} className="text-[6cqi] italic">Sương</span><span>Giỏ (1)</span></div>
      <Bottles className="mx-auto mt-[8cqi] h-[50cqi]" />
      <p style={serif} className="mt-[6cqi] text-[10cqi] leading-[1.02]">Da khỏe từ lớp sương đầu.</p>
      <p className="mt-[3cqi] text-[3.8cqi] opacity-75">Niacinamide 5%, rau má, không hương liệu.</p>
      <span className="mt-[5cqi] rounded-full bg-[#3E3352] py-[3cqi] text-center text-[4cqi] text-white">Thêm vào giỏ · 420k</span>
    </div>
  );
}

export const conceptViews: Record<ConceptId, { Desktop: () => React.JSX.Element; Mobile: () => React.JSX.Element }> = {
  spa: { Desktop: SpaDesktop, Mobile: SpaMobile },
  restaurant: { Desktop: RestaurantDesktop, Mobile: RestaurantMobile },
  cosmetics: { Desktop: CosmeticsDesktop, Mobile: CosmeticsMobile },
};
