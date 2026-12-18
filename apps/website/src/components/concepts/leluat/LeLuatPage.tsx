"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-LAW-001 Lề Luật: a small law office. Pick a matter; the page lists what to bring, the steps, and the fixed fee
// for a first consultation, then books a meeting. Content is general and invented; no outcome is promised.
const C = { bg: "#F5F3EE", ink: "#1C2430", blue: "#1F4E79", mute: "#5A6170", line: "rgba(28,36,48,.14)", paper: "#FFFFFF" };
const matters = [
  { k: "Thành lập doanh nghiệp", d: "Chọn loại hình, đặt tên, hồ sơ đăng ký và những việc sau khi có giấy phép.", bring: ["CCCD của các thành viên góp vốn", "Tên dự kiến và ngành nghề", "Địa chỉ trụ sở và giấy tờ chỗ thuê"], steps: ["Tư vấn loại hình và vốn", "Soạn hồ sơ", "Nộp và theo dõi", "Bàn giao giấy phép, con dấu, việc cần làm tiếp"] },
  { k: "Hợp đồng thương mại", d: "Soạn mới hoặc rà soát hợp đồng mua bán, dịch vụ, hợp tác, thuê mặt bằng.", bring: ["Bản hợp đồng hiện có (nếu có)", "Thông tin hai bên", "Những điều bạn lo nhất"], steps: ["Nghe bạn kể giao dịch", "Rà soát điều khoản rủi ro", "Đề xuất sửa", "Hỗ trợ khi đàm phán"] },
  { k: "Lao động", d: "Hợp đồng lao động, nội quy, chấm dứt hợp đồng, bảo hiểm.", bring: ["Hợp đồng lao động", "Quyết định, biên bản liên quan", "Bảng lương nếu có tranh chấp"], steps: ["Xác định quyền và nghĩa vụ", "Đánh giá hồ sơ", "Phương án thương lượng", "Đại diện làm việc nếu cần"] },
  { k: "Đất đai, nhà ở", d: "Mua bán, tặng cho, thừa kế, kiểm tra pháp lý trước khi đặt cọc.", bring: ["Sổ đỏ hoặc bản sao", "Giấy tờ nhân thân các bên", "Hợp đồng đặt cọc nếu đã ký"], steps: ["Kiểm tra pháp lý tài sản", "Chỉ ra điểm cần lưu ý", "Soạn hoặc sửa hợp đồng", "Đi cùng khi công chứng"] },
];
const faq = [
  ["Buổi tư vấn đầu kéo dài bao lâu?", "Khoảng 60 phút, tại văn phòng hoặc gọi video."],
  ["Phí tư vấn có trừ vào phí vụ việc không?", "Có, nếu bạn tiếp tục với văn phòng trong 30 ngày."],
  ["Văn phòng có cam kết thắng kiện không?", "Không. Không luật sư nào được hứa kết quả. Văn phòng cam kết nói rõ rủi ro và chi phí trước khi bạn quyết định."],
];

export function LeLuatPage({ lang }: { lang: string }) {
  const reduce = useReducedMotion();
  const [m, setM] = useState(0); const [open, setOpen] = useState<number | null>(null); const [sent, setSent] = useState(false);
  const x = matters[m];
  return (
    <div className="min-h-dvh [font-family:var(--f-ll-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="border-b" style={{ borderColor: C.line }}>
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-5 md:px-8">
          <a href={`/${lang}/concepts/le-luat`} className="text-[26px] font-semibold [font-family:var(--f-ll-d)]">Lề Luật<span className="ml-2 align-middle text-[12px] font-normal uppercase tracking-[.18em] [font-family:var(--f-ll-s)]" style={{ color: C.mute }}>văn phòng luật</span></a>
          <nav aria-label="Lề Luật" className="hidden gap-6 text-[15px] sm:flex"><a href="#viec" className="hover:underline">Lĩnh vực</a><a href="#hen" className="hover:underline">Đặt lịch</a></nav>
        </div>
      </header>
      <main>
        <section className="mx-auto grid max-w-[1160px] gap-10 px-5 pb-16 pt-12 md:grid-cols-[1.3fr_.7fr] md:px-8 md:pt-20">
          <h1 className="text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[1.06] [font-family:var(--f-ll-d)]">Nói rõ rủi ro.<br />Nói rõ chi phí.<br /><span style={{ color: C.blue }}>Rồi mới bắt đầu.</span></h1>
          <div className="self-end border-l-2 pl-6" style={{ borderColor: C.blue }}>
            <p className="text-[18px] leading-relaxed" style={{ color: C.mute }}>Văn phòng nhỏ chuyên việc của hộ kinh doanh và doanh nghiệp vừa. Buổi tư vấn đầu có phí cố định, báo trước.</p>
            <p className="mt-4 text-[16px]"><b className="tnum text-[24px] [font-family:var(--f-ll-d)]">500.000 đ</b> · 60 phút tư vấn đầu</p>
          </div>
        </section>

        <section id="viec" className="px-5 py-16 md:px-8" style={{ background: C.paper }}>
          <div className="mx-auto max-w-[1160px]">
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-medium [font-family:var(--f-ll-d)]">Bạn đang cần gì?</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
              <div role="group" aria-label="Lĩnh vực" className="flex flex-col gap-1.5">
                {matters.map((q, i) => <button key={q.k} type="button" aria-pressed={m === i} onClick={() => setM(i)} className="flex min-h-14 items-center justify-between rounded-[6px] px-4 text-left text-[17px] transition-colors" style={m === i ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{q.k}<span aria-hidden>{m === i ? "→" : ""}</span></button>)}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={m} initial={reduce ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -12 }} transition={{ duration: 0.22 }} className="min-w-0 rounded-[6px] p-6 md:p-8" style={{ background: C.bg }} aria-live="polite">
                  <h3 className="text-[28px] font-medium [font-family:var(--f-ll-d)]">{x.k}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed" style={{ color: C.mute }}>{x.d}</p>
                  <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <div><h4 className="text-[14px] font-semibold uppercase tracking-[.14em]" style={{ color: C.blue }}>Mang theo</h4>
                      <ul className="mt-3 space-y-2 text-[16px]">{x.bring.map((b) => <li key={b} className="flex gap-2"><span aria-hidden style={{ color: C.blue }}>▢</span>{b}</li>)}</ul></div>
                    <div><h4 className="text-[14px] font-semibold uppercase tracking-[.14em]" style={{ color: C.blue }}>Các bước</h4>
                      <ol className="mt-3 space-y-2 text-[16px]">{x.steps.map((s, i) => <li key={s} className="flex gap-3"><span className="tnum font-semibold [font-family:var(--f-ll-d)]">{i + 1}.</span>{s}</li>)}</ol></div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[860px] px-5 py-16 md:px-8">
          <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium [font-family:var(--f-ll-d)]">Hỏi trước khi đến</h2>
          <div className="mt-6 divide-y border-y" style={{ borderColor: C.line }}>
            {faq.map(([q, a], i) => (
              <div key={q} style={{ borderColor: C.line }}>
                <h3><button type="button" aria-expanded={open === i} aria-controls={`ll-a${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-[18px] font-semibold">{q}<span aria-hidden className="text-[22px]">{open === i ? "−" : "+"}</span></button></h3>
                <div id={`ll-a${i}`} hidden={open !== i} className="pb-4 text-[16px] leading-relaxed" style={{ color: C.mute }}>{a}</div>
              </div>))}
          </div>
        </section>

        <section id="hen" className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-[1160px] rounded-[6px] p-6 md:p-10" style={{ background: C.ink, color: "#fff" }}>
            <h2 className="text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium [font-family:var(--f-ll-d)]">Đặt buổi tư vấn: {x.k.toLowerCase()}</h2>
            {sent ? <p role="status" className="mt-6 rounded-[6px] bg-white p-4 text-[16px]" style={{ color: C.ink }}>Đã nhận yêu cầu. (Bản mẫu: chưa gửi đi đâu.) Thư ký sẽ gọi để chốt giờ.</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-6 grid gap-3 md:grid-cols-2">
                <label className="text-[14px]">Họ tên<input required autoComplete="name" className="mt-1.5 block h-12 w-full rounded-[4px] bg-white px-3 text-[16px] text-[#1C2430]" /></label>
                <label className="text-[14px]">Số điện thoại<input required inputMode="tel" autoComplete="tel" className="mt-1.5 block h-12 w-full rounded-[4px] bg-white px-3 text-[16px] text-[#1C2430]" /></label>
                <label className="text-[14px] md:col-span-2">Tóm tắt vài dòng (không cần ghi thông tin nhạy cảm)<textarea rows={3} className="mt-1.5 block w-full rounded-[4px] bg-white p-3 text-[16px] text-[#1C2430]" /></label>
                <button className="min-h-12 rounded-[4px] bg-white px-6 text-[16px] font-semibold md:w-fit" style={{ color: C.ink }}>Gửi yêu cầu</button>
              </form>)}
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Lề Luật là văn phòng giả định trong bản mẫu của BizForge. Nội dung chỉ là ví dụ, không phải tư vấn pháp lý.</footer>
    </div>
  );
}
