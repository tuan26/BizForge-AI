"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const seasons = {
  "Xuân": [
    ["Nộm hoa chuối", "hoa chuối · tai heo · rau kinh giới"], ["Súp măng tươi", "măng tre · gà ri · nấm hương"], ["Chả rươi", "rươi · vỏ quýt · thì là"],
    ["Bánh cuốn mỏng", "bột gạo tẻ · mộc nhĩ · hành phi"], ["Cá chép om dưa", "cá chép · dưa cải · cà chua"], ["Gà nướng lá chanh", "gà đồi · lá chanh · muối hạt"],
    ["Canh rau ngót", "rau ngót · thịt băm · gừng"], ["Chè kho", "đậu xanh · mật mía · vừng"], ["Cơm gạo mới", "gạo nếp cái · muối vừng"],
  ],
  "Hạ": [
    ["Gỏi xoài xanh", "xoài · khô mực · rau thơm"], ["Súp bí đỏ", "bí đỏ · tôm khô · nước dừa"], ["Cá thu nướng", "cá thu · ớt xanh · chanh"],
    ["Bánh bèo chén", "bột gạo · tôm chấy · mỡ hành"], ["Mực một nắng", "mực · tương ớt · rau răm"], ["Thịt heo luộc mắm nêm", "ba chỉ · mắm nêm · dứa"],
    ["Canh chua cá lóc", "cá lóc · thơm · bạc hà"], ["Chè hạt sen", "hạt sen · long nhãn · đường phèn"], ["Cơm gạo mới", "gạo tám · cà pháo"],
  ],
  "Đông": [
    ["Gỏi bưởi tôm nướng", "bưởi · tôm sú · rau răm"], ["Súp cua đồng", "cua đồng · gạch cua · tiêu rừng"], ["Chả cá lăng", "cá lăng · thì là · mắm tôm chua"],
    ["Bánh xèo nhỏ", "nấm rơm · giá · lá cải"], ["Cá kho tộ", "cá bông lau · nước dừa · tiêu"], ["Bò lá lốt", "bò · lá lốt · đậu phộng"],
    ["Canh chua bông súng", "cá · bông súng · me"], ["Chè bưởi", "cùi bưởi · đậu xanh · cốt dừa"], ["Cơm gạo mới", "gạo mùa · trứng muối · dưa môn"],
  ],
} as const;
type S = keyof typeof seasons;
const label = "text-[11px] font-medium uppercase tracking-[0.18em] [font-stretch:85%]";

export function TastingMenu() {
  const [s, setS] = useState<S>("Đông");
  return (
    <section id="thuc-don" className="border-y border-[var(--cx-line)]">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-4">
          <p className={`${label} text-[var(--cx-muted)]`}>Thực đơn nếm</p>
          <h2 className="serif mt-4 text-[clamp(2rem,3.4vw,3rem)] leading-[1.05]">Đổi theo mùa,<br />không theo xu hướng.</h2>
          <div role="tablist" aria-label="Chọn mùa" className="mt-10 inline-flex border border-[var(--cx-line)]">
            {(Object.keys(seasons) as S[]).map((k) => (
              <button key={k} role="tab" aria-selected={k === s} onClick={() => setS(k)}
                className={`relative px-5 py-3 text-[14px] transition-colors ${k === s ? "text-white" : "hover:text-[var(--cx-accent)]"}`}>
                {k === s && <motion.span layoutId="season" className="absolute inset-0 bg-[var(--cx-accent)]" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
                <span className="relative">{k}</span>
              </button>
            ))}
          </div>
          <p className="tnum mt-10 text-[15px]">1.650.000đ <span className="text-[var(--cx-muted)]">/ khách</span></p>
          <p className="tnum mt-1 text-[14px] text-[var(--cx-muted)]">Kết hợp trà Việt: thêm 450.000đ</p>
        </div>
        <div className="md:col-span-7 md:col-start-6" role="tabpanel" aria-label={`Thực đơn mùa ${s}`}>
          <AnimatePresence mode="wait">
            <motion.ol key={s} className="grid gap-x-10 sm:grid-cols-2" initial="h" animate="v" exit="x"
              variants={{ v: { transition: { staggerChildren: 0.035 } }, x: { opacity: 0, transition: { duration: 0.15 } } }}>
              {seasons[s].map(([dish, ing], i) => (
                <motion.li key={dish + i} variants={{ h: { opacity: 0, y: 10 }, v: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } } }}
                  className={`grid grid-cols-[2.25rem_1fr] border-b border-[var(--cx-line)] py-5 ${i === 8 ? "sm:col-span-2" : ""}`}>
                  <span className="serif tnum text-[15px] italic text-[var(--cx-accent)]">{String(i + 1).padStart(2, "0")}</span>
                  <div><p className="serif text-[clamp(1.2rem,1.6vw,1.45rem)]">{dish}</p><p className={`mt-1.5 text-[var(--cx-muted)] ${label} normal-case tracking-[0.04em]`}>{ing}</p></div>
                </motion.li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
