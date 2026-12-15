"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { live } from "@/content/showroom";

const steps = [
  { t: "Hiểu doanh nghiệp của bạn", d: "Xem website hoặc fanpage hiện tại, đối thủ và khách hàng của bạn. Chốt mục tiêu: đặt lịch, bán hàng hay nhận báo giá." },
  { t: "Thiết kế bản mẫu", d: "Dựng bản mẫu chạy thật trên trình duyệt theo ngành và thương hiệu của bạn. Miễn phí với khách phù hợp." },
  { t: "Bạn trải nghiệm và quyết định", d: "Mở bản mẫu trên điện thoại của bạn, bấm thử, góp ý. Chưa ưng thì chưa trả tiền." },
  { t: "Hoàn thiện và vận hành", d: "Nội dung, công cụ quản trị, kiểm thử tốc độ và SEO kỹ thuật. Bàn giao tài khoản đứng tên bạn, hosting và bảo trì theo gói." },
];
const s = live.find((x) => x.featured) ?? live[0];

function Visual({ i }: { i: number }) {
  if (i === 0) return (
    <div className="w-full max-w-[440px] bg-white p-6 shadow-[0_30px_60px_-30px_rgba(14,14,12,.4)]">
      <p className="text-[13px] text-[var(--muted)]">Phiếu phân tích · ví dụ minh hoạ</p>
      {["Khách đến từ đâu: Google Maps, fanpage", "Việc khách cần làm: đặt bàn", "Điểm nghẽn: phải nhắn tin chờ trả lời", "Mục tiêu: nhận đặt bàn trực tiếp"].map((x, n) => (
        <div key={x} className="mt-4 flex items-start gap-3 border-t border-[var(--line)] pt-4 text-[15px]"><span className="tnum text-[var(--or-ink)]">{String(n + 1).padStart(2, "0")}</span>{x}</div>
      ))}
    </div>
  );
  if (i === 1) return (
    <div className="relative aspect-[16/10] w-full max-w-[560px] overflow-hidden bg-white shadow-[0_30px_60px_-30px_rgba(14,14,12,.4)]">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img src={s.shots.desktop} alt="" className="absolute inset-0 h-full w-full object-cover object-top" loading="lazy" />
      <div className="absolute inset-y-0 left-0 w-1/2 bg-[var(--paper-2)] p-5" aria-hidden>
        <div className="h-3 w-1/3 bg-[var(--line-2)]" /><div className="mt-8 h-6 w-4/5 bg-[var(--line-2)]" /><div className="mt-2 h-6 w-3/5 bg-[var(--line-2)]" />
        <div className="mt-6 h-2.5 w-full bg-[var(--line)]" /><div className="mt-2 h-2.5 w-5/6 bg-[var(--line)]" /><div className="mt-6 h-9 w-28 rounded-full bg-[var(--line-2)]" />
      </div>
      <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[var(--or)]" aria-hidden />
    </div>
  );
  if (i === 2) return (
    <div className="flex items-end gap-5">
      <div className="w-[200px] overflow-hidden rounded-[28px] border-[7px] border-[var(--ink)] bg-white shadow-[0_30px_60px_-30px_rgba(14,14,12,.5)]">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img src={s.shots.mobile} alt="" className="aspect-[520/1125] w-full object-cover object-top" loading="lazy" />
      </div>
      <div className="space-y-2 pb-6">
        <p className="rounded-full bg-white px-4 py-2.5 text-[14px] shadow-sm">Góp ý: đổi ảnh đầu trang</p>
        <p className="rounded-full bg-[var(--or)] px-4 py-2.5 text-[14px] font-semibold">Duyệt bản mẫu</p>
      </div>
    </div>
  );
  return (
    <div className="w-full max-w-[440px] bg-[var(--ink)] p-6 text-white shadow-[0_30px_60px_-30px_rgba(14,14,12,.5)]">
      <p className="text-[13px] text-white/55">Danh sách bàn giao</p>
      {["Kiểm thử trên máy tính và điện thoại", "Đo tốc độ tải trang", "SEO kỹ thuật cơ bản", "Sao lưu và giám sát", "Tài khoản quản trị đứng tên bạn"].map((x) => (
        <div key={x} className="mt-4 flex items-center gap-3 border-t border-white/12 pt-4 text-[15px]">
          <span className="grid size-5 place-items-center rounded-full bg-[var(--or)] text-[var(--ink)]" aria-hidden><svg viewBox="0 0 24 24" className="size-3 fill-none stroke-current stroke-[3]"><path d="m5 12 5 5 9-10" /></svg></span>{x}
        </div>
      ))}
    </div>
  );
}

/** Scroll story: big step numbers on the right, the sticky visual on the left follows the step in view. */
export function ProcessV5() {
  const reduce = useReducedMotion();
  const [cur, setCur] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setCur(Number((e.target as HTMLElement).dataset.i))), { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((r) => r && io.observe(r)); return () => io.disconnect();
  }, []);
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-24 grid h-[calc(100dvh-8rem)] max-h-[680px] place-items-center bg-[var(--stage)] p-10">
          <AnimatePresence mode="wait">
            <motion.div key={cur} className="flex w-full justify-center" initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
              <Visual i={cur} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <ol className="lg:col-span-6">
        {steps.map((st, i) => (
          <li key={st.t} ref={(el) => { refs.current[i] = el; }} data-i={i} className="flex min-h-[60vh] flex-col justify-center border-t border-[var(--line-2)] py-12 lg:min-h-[78vh]">
            <p className={`fd tnum text-[clamp(4.5rem,9vw,8rem)] font-semibold leading-none tracking-[-0.05em] transition-colors duration-500 ${cur === i ? "text-[var(--or)]" : "text-[#8F8E87]"}`} aria-hidden>{String(i + 1).padStart(2, "0")}</p>
            <h3 className="fd mt-4 text-[clamp(1.9rem,3vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]"><span className="sr-only">Bước {i + 1}: </span>{st.t}</h3>
            <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-[var(--ink-2)]">{st.d}</p>
            {i === 2 && <p className="mt-5 w-max rounded-full bg-[var(--or-wash)] px-4 py-2 text-[14px] font-medium text-[#9A2E06]">Chưa ưng, chưa trả tiền</p>}
            <div className="mt-10 flex justify-center bg-[var(--stage)] p-6 lg:hidden"><Visual i={i} /></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
