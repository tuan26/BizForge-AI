"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

// BF-TECH-001 Kho Nhỏ: inventory software for small shops. A live product mock built in HTML (scan → stock drops → low-stock alert),
// monthly/yearly pricing toggle, a plan comparison and a trial sign-up. The product and its numbers are invented.
const C = { bg: "#FFFFFF", ink: "#0B1220", indigo: "#4F46E5", soft: "#EEF2FF", mint: "#10B981", amber: "#F59E0B", mute: "#556070", line: "rgba(11,18,32,.10)" };
const start = [
  { sku: "CF-250", n: "Cà phê rang xay 250g", q: 42, min: 10 }, { sku: "TR-OOL", n: "Trà ô long túi lọc", q: 12, min: 10 },
  { sku: "LY-12", n: "Ly sứ 350ml", q: 7, min: 8 }, { sku: "PH-01", n: "Phin nhôm", q: 25, min: 5 },
];
const plans = [
  { k: "Một cửa hàng", m: 149000, f: ["1 cửa hàng, 2 nhân viên", "1.000 mã hàng", "Quét mã bằng điện thoại", "Báo hàng sắp hết qua Zalo"] },
  { k: "Chuỗi nhỏ", m: 349000, f: ["Đến 5 cửa hàng", "Không giới hạn mã hàng", "Chuyển kho giữa cửa hàng", "Báo cáo lãi theo mặt hàng"], hot: true },
  { k: "Bán sỉ", m: 690000, f: ["Mọi thứ của Chuỗi nhỏ", "Công nợ khách sỉ", "Xuất hoá đơn điện tử", "Kết nối phần mềm kế toán"] },
];
const vnd = (n: number) => n.toLocaleString("vi-VN") + " đ";

function Mock() {
  const reduce = useReducedMotion();
  const [rows, setRows] = useState(start); const [last, setLast] = useState<string | null>(null);
  const scan = (sku: string) => { setRows((r) => r.map((x) => (x.sku === sku ? { ...x, q: Math.max(0, x.q - 1) } : x))); setLast(sku); };
  const low = rows.filter((r) => r.q <= r.min);
  return (
    <div className="overflow-hidden rounded-[16px] bg-white text-left" style={{ boxShadow: "0 30px 60px -20px rgba(11,18,32,.25), 0 0 0 1px rgba(11,18,32,.08)" }}>
      <div className="flex items-center gap-1.5 border-b px-4 py-3" style={{ borderColor: C.line }}><i className="size-2.5 rounded-full bg-[#FCA5A5]" /><i className="size-2.5 rounded-full bg-[#FCD34D]" /><i className="size-2.5 rounded-full bg-[#86EFAC]" /><span className="ml-3 text-[12px] [font-family:var(--f-kn-m)]" style={{ color: C.mute }}>kho-nho · Cửa hàng Lê Lợi</span></div>
      <div className="grid gap-4 p-4 md:grid-cols-[1fr_200px]">
        <table className="w-full text-[13px]"><caption className="sr-only">Tồn kho minh hoạ, bấm “Bán 1” để thử</caption>
          <thead><tr className="text-left" style={{ color: C.mute }}><th className="py-2 font-medium">Mã</th><th className="font-medium">Tên hàng</th><th className="text-right font-medium">Tồn</th><th><span className="sr-only">Thao tác</span></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.sku} className="border-t" style={{ borderColor: C.line }}>
              <td className="py-2.5 [font-family:var(--f-kn-m)]" style={{ color: C.mute }}>{r.sku}</td><td className="pr-2">{r.n}</td>
              <td className="tnum text-right font-semibold"><motion.span key={r.q} initial={reduce || last !== r.sku ? false : { color: C.indigo, scale: 1.3 }} animate={{ color: r.q <= r.min ? "#B45309" : C.ink, scale: 1 }} className="inline-block">{r.q}</motion.span></td>
              <td className="pl-2 text-right"><button type="button" onClick={() => scan(r.sku)} className="min-h-9 rounded-[8px] px-2.5 text-[12px] font-semibold" style={{ background: C.soft, color: C.indigo }} aria-label={`Bán 1 ${r.n}`}>Bán 1</button></td>
            </tr>))}</tbody>
        </table>
        <div className="rounded-[12px] p-3" style={{ background: C.soft }} aria-live="polite">
          <p className="text-[12px] font-semibold" style={{ color: C.indigo }}>Sắp hết hàng</p>
          {low.length ? low.map((r) => <p key={r.sku} className="mt-2 rounded-[8px] bg-white p-2 text-[12px]"><b className="font-semibold">{r.n}</b><br /><span style={{ color: "#B45309" }}>Còn {r.q}, nên nhập thêm</span></p>) : <p className="mt-2 text-[12px]" style={{ color: C.mute }}>Chưa có mặt hàng nào.</p>}
        </div>
      </div>
    </div>
  );
}

export function KhoNhoPage({ lang }: { lang: string }) {
  const [yearly, setYearly] = useState(true); const [sent, setSent] = useState(false);
  return (
    <div className="min-h-dvh [font-family:var(--f-kn-s)]" style={{ background: C.bg, color: C.ink }}>
      <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur" style={{ borderColor: C.line }}>
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
          <a href={`/${lang}/concepts/kho-nho`} className="flex items-center gap-2 text-[18px] font-bold"><span aria-hidden className="grid size-7 place-items-center rounded-[8px] text-white" style={{ background: C.indigo }}>▦</span>Kho Nhỏ</a>
          <nav aria-label="Kho Nhỏ" className="hidden gap-7 text-[15px] font-medium md:flex"><a href="#bang-gia" className="hover:underline">Bảng giá</a><a href="#dung-thu" className="hover:underline">Dùng thử</a></nav>
          <a href="#dung-thu" className="inline-flex min-h-10 items-center rounded-[10px] px-4 text-[14px] font-semibold text-white" style={{ background: C.ink }}>Dùng thử 14 ngày</a>
        </div>
      </header>
      <main>
        <section className="relative overflow-hidden px-5 pb-20 pt-14 text-center md:px-8 md:pt-24" style={{ background: `radial-gradient(60% 50% at 50% 0%, ${C.soft}, #fff)` }}>
          <p className="mx-auto inline-flex rounded-full px-3 py-1 text-[13px] font-semibold" style={{ background: C.soft, color: C.indigo }}>Cho cửa hàng 1 đến 5 điểm bán</p>
          <h1 className="mx-auto mt-6 max-w-[16ch] text-[clamp(2.6rem,6vw,4.8rem)] font-bold leading-[1.04] tracking-[-0.03em]">Biết còn bao nhiêu hàng, <span style={{ color: C.indigo }}>không cần đếm.</span></h1>
          <p className="mx-auto mt-6 max-w-[38rem] text-[18px] leading-relaxed" style={{ color: C.mute }}>Bán một món, kho tự trừ. Sắp hết, Kho Nhỏ nhắn bạn trước. Dùng trên điện thoại, không cần máy quét riêng.</p>
          <div className="mx-auto mt-12 max-w-[860px]"><Mock /><p className="mt-3 text-[13px]" style={{ color: C.mute }}>Thử bấm “Bán 1”: số tồn giảm và cảnh báo hiện ra.</p></div>
        </section>

        <section className="mx-auto grid max-w-[1200px] gap-px px-5 md:grid-cols-3 md:px-8" aria-label="Tính năng">
          {[["Quét mã bằng camera", "Mở app, đưa mã vạch vào khung. Không có mã thì tạo mã in tem ngay."], ["Nhập hàng từ ảnh hoá đơn", "Chụp phiếu giao hàng, Kho Nhỏ đọc tên và số lượng để bạn xác nhận."], ["Biết món nào lời", "Giá vốn, giá bán, số đã bán mỗi tuần, gộp trên một màn hình."]].map(([t, s]) => (
            <div key={t} className="border-t py-8 md:pr-8" style={{ borderColor: C.line }}><h2 className="text-[20px] font-bold">{t}</h2><p className="mt-2 text-[16px] leading-relaxed" style={{ color: C.mute }}>{s}</p></div>))}
        </section>

        <section id="bang-gia" className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6"><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold tracking-[-0.02em]">Bảng giá</h2>
            <div role="radiogroup" aria-label="Chu kỳ thanh toán" className="inline-flex rounded-full p-1" style={{ background: C.soft }}>
              {[["Theo tháng", false], ["Theo năm · bớt 2 tháng", true]].map(([k, v]) => <button key={String(k)} type="button" role="radio" aria-checked={yearly === v} onClick={() => setYearly(v as boolean)} className="min-h-10 rounded-full px-4 text-[14px] font-semibold transition-colors" style={yearly === v ? { background: "#fff", color: C.ink, boxShadow: "0 1px 3px rgba(0,0,0,.12)" } : { color: C.mute }}>{k}</button>)}
            </div></div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {plans.map((p) => (
              <li key={p.k} className="relative flex flex-col rounded-[18px] p-6" style={p.hot ? { background: C.ink, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>
                {p.hot && <span className="absolute right-5 top-5 rounded-full px-2.5 py-1 text-[12px] font-semibold" style={{ background: C.indigo }}>Phổ biến</span>}
                <h3 className="text-[18px] font-bold">{p.k}</h3>
                <p className="tnum mt-4 text-[38px] font-bold tracking-[-0.02em]">{vnd(yearly ? Math.round(p.m * 10 / 12 / 1000) * 1000 : p.m)}<span className="text-[15px] font-medium opacity-70"> / tháng</span></p>
                <p className="tnum text-[14px] opacity-70">{yearly ? `Trả ${vnd(p.m * 10)} mỗi năm` : "Trả từng tháng, huỷ lúc nào cũng được"}</p>
                <ul className="mt-6 flex-1 space-y-2.5 text-[15px]">{p.f.map((f) => <li key={f} className="flex gap-2.5"><span aria-hidden style={{ color: p.hot ? "#A5B4FC" : C.mint }}>✓</span>{f}</li>)}</ul>
                <a href="#dung-thu" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-[10px] text-[15px] font-semibold" style={p.hot ? { background: C.indigo, color: "#fff" } : { background: C.soft, color: C.indigo }}>Dùng thử gói này</a>
              </li>))}
          </ul>
        </section>

        <section id="dung-thu" className="px-5 pb-24 md:px-8">
          <div className="mx-auto grid max-w-[1200px] gap-8 rounded-[24px] p-6 md:grid-cols-2 md:p-12" style={{ background: C.soft }}>
            <div><h2 className="text-[clamp(2rem,4vw,3.2rem)] font-bold tracking-[-0.02em]">Dùng thử 14 ngày</h2><p className="mt-4 max-w-[28rem] text-[17px] leading-relaxed" style={{ color: C.mute }}>Không cần thẻ. Gửi file Excel danh sách hàng, đội Kho Nhỏ nhập giúp trong một ngày làm việc.</p></div>
            {sent ? <p role="status" className="self-center rounded-[14px] bg-white p-6 text-[17px]">Đã tạo tài khoản thử. (Bản mẫu: chưa gửi đi đâu.)</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-3 self-center sm:grid-cols-[1fr_auto]">
                <label className="sr-only" htmlFor="kn-sdt">Số điện thoại</label>
                <input id="kn-sdt" required inputMode="tel" placeholder="Số điện thoại" className="h-12 rounded-[10px] bg-white px-4 text-[16px] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} />
                <button className="min-h-12 rounded-[10px] px-6 text-[15px] font-semibold text-white" style={{ background: C.indigo }}>Bắt đầu</button>
              </form>)}
          </div>
        </section>
      </main>
      <footer className="border-t px-5 pb-20 pt-6 text-center text-[13px]" style={{ borderColor: C.line, color: C.mute }}>Kho Nhỏ là phần mềm giả định trong bản mẫu của BizForge. Giao diện, giá và tính năng chỉ để minh hoạ.</footer>
    </div>
  );
}
