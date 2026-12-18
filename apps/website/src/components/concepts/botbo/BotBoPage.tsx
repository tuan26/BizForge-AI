"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";
import { useDays } from "../useDays";

// BF-BAKERY-001 Bột & Bơ: a pre-order cake shop. A cake builder whose SVG preview follows size, sponge, cream colour,
// topping and the message written on top; price updates live; pick-up day from 2 days out.
const C = { bg: "#FBF3EA", ink: "#3A2418", rose: "#B4475A", mute: "#6B5648", line: "rgba(58,36,24,.14)", card: "#FFFAF4" };
const sizes = [{ k: "16 cm", d: "4–6 người", p: 380000, w: 0.78 }, { k: "20 cm", d: "8–10 người", p: 520000, w: 0.9 }, { k: "24 cm", d: "12–16 người", p: 690000, w: 1 }];
const sponges = [{ k: "Vani", c: "#F6E3B4" }, { k: "Socola", c: "#6B3E2E" }, { k: "Trà xanh", c: "#A7C08A" }, { k: "Cà phê", c: "#B98B65" }];
const creams = [{ k: "Trắng sữa", c: "#FFF8EE" }, { k: "Hồng đào", c: "#F7C6C7" }, { k: "Xanh bạc hà", c: "#CBE8DA" }, { k: "Vàng bơ", c: "#FBE3A1" }];
const tops = [{ k: "Dâu tây", p: 60000 }, { k: "Hoa kem", p: 40000 }, { k: "Trái cây nhiệt đới", p: 80000 }, { k: "Không thêm", p: 0 }];
const dow = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const vnd = (n: number) => n.toLocaleString("vi-VN") + " đ";

function Cake({ size, sponge, cream, top, msg }: { size: number; sponge: string; cream: string; top: string; msg: string }) {
  const reduce = useReducedMotion(); const w = sizes[size].w;
  return (
    <svg viewBox="0 0 400 340" className="w-full" role="img" aria-label={`Xem trước bánh ${sizes[size].k}, kem ${creams.find((c) => c.c === cream)?.k.toLowerCase()}, ${top.toLowerCase()}${msg ? `, chữ “${msg}”` : ""}`}>
      <ellipse cx="200" cy="300" rx="180" ry="26" fill="#EAD9C6" />
      <motion.g animate={{ scale: w }} style={{ originX: "200px", originY: "290px" }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 18 }}>
        <rect x="60" y="150" width="280" height="140" fill={cream} /><ellipse cx="200" cy="290" rx="140" ry="28" fill={cream} />
        <rect x="60" y="196" width="280" height="22" fill={sponge} opacity=".9" /><rect x="60" y="244" width="280" height="22" fill={sponge} opacity=".9" />
        <ellipse cx="200" cy="150" rx="140" ry="36" fill={cream} stroke="rgba(58,36,24,.12)" strokeWidth="2" />
        {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.round(200 + Math.cos(a) * 124)} cy={Math.round(150 + Math.sin(a) * 30)} r="9" fill={cream} stroke="rgba(58,36,24,.12)" />; })}
        {top === "Dâu tây" && [[148, 128], [182, 122], [218, 122], [252, 128]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y + 12}c-12-6-12-22 0-22s12 16 0 22z`} fill="#D7263D" /><path d={`M${x - 5} ${y - 10}h10l-5 5z`} fill="#3F8F4E" /></g>)}
        {top === "Hoa kem" && [[160, 130], [200, 124], [240, 130]].map(([x, y], i) => <g key={i}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={x} cy={y - 7} rx="6" ry="9" fill="#E58FA0" transform={`rotate(${r} ${x} ${y})`} />)}<circle cx={x} cy={y} r="4" fill="#FBE3A1" /></g>)}
        {top === "Trái cây nhiệt đới" && <><circle cx="160" cy="130" r="13" fill="#F59E0B" /><circle cx="160" cy="130" r="7" fill="#FCD34D" /><path d="M200 112l16 22h-32z" fill="#FDE047" /><circle cx="244" cy="132" r="11" fill="#84CC16" /><circle cx="244" cy="132" r="3" fill="#1C1917" /></>}
        {msg && <text x="200" y={top === "Không thêm" ? 160 : 172} textAnchor="middle" fontSize={msg.length > 14 ? 20 : 26} fill={C.rose} style={{ fontFamily: "var(--f-bb-h)" }}>{msg}</text>}
      </motion.g>
    </svg>
  );
}

export function BotBoPage({ lang }: { lang: string }) {
  const days = useDays(9).slice(1);
  const [size, setSize] = useState(1); const [sp, setSp] = useState(0); const [cr, setCr] = useState(1); const [tp, setTp] = useState(0); const [msg, setMsg] = useState("Mừng sinh nhật");
  const [day, setDay] = useState(0); const [sent, setSent] = useState(false);
  const price = sizes[size].p + tops[tp].p;
  const pill = (on: boolean) => `min-h-11 rounded-full px-4 text-[15px] transition-colors ${on ? "text-white" : "hover:bg-black/5"}`;
  const d = days[day];
  return (
    <div className="min-h-dvh [font-family:var(--f-bb-r)]" style={{ background: C.bg, color: C.ink }}>
      <header className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8">
        <a href={`/${lang}/concepts/bot-bo`} className="text-[26px] italic">Bột <span style={{ color: C.rose }}>&amp;</span> Bơ</a>
        <nav aria-label="Bột & Bơ" className="flex gap-6 text-[17px]"><a href="#dat-banh" className="hover:underline">Đặt bánh</a><a href="#tiem" className="hover:underline">Về tiệm</a></nav>
      </header>
      <main>
        <section className="mx-auto max-w-[1200px] px-5 pb-10 pt-6 text-center md:px-8 md:pt-12">
          <p className="text-[24px]" style={{ color: C.rose, fontFamily: "var(--f-bb-h)" }}>bánh kem đặt trước 2 ngày</p>
          <h1 className="mx-auto mt-2 max-w-[16ch] text-[clamp(2.8rem,6.6vw,5.6rem)] leading-[1] tracking-[-0.01em]">Một chiếc bánh, <i>đúng như bạn hình dung.</i></h1>
          <p className="mx-auto mt-5 max-w-[34rem] text-[19px] leading-relaxed" style={{ color: C.mute }}>Chọn cốt, màu kem, đồ trang trí và dòng chữ. Bánh trên màn hình đổi theo từng lựa chọn của bạn.</p>
        </section>

        <section id="dat-banh" className="mx-auto grid max-w-[1200px] gap-10 px-5 pb-20 md:px-8 lg:grid-cols-[1fr_1fr]">
          <div className="lg:sticky lg:top-6 lg:self-start">
            <div className="rounded-[28px] p-6" style={{ background: C.card, boxShadow: `inset 0 0 0 1px ${C.line}` }}>
              <Cake size={size} sponge={sponges[sp].c} cream={creams[cr].c} top={tops[tp].k} msg={msg.trim()} />
              <div className="mt-2 flex items-baseline justify-between gap-4 border-t pt-4" style={{ borderColor: C.line }} aria-live="polite"><span className="text-[17px]" style={{ color: C.mute }}>{sizes[size].k} · {sponges[sp].k} · {creams[cr].k}</span><span className="tnum text-[28px]">{vnd(price)}</span></div>
            </div>
          </div>
          {sent ? <p role="status" className="self-start rounded-[20px] p-6 text-[19px]" style={{ background: C.card }}>Đã nhận đơn bánh {sizes[size].k}, nhận {d ? `${dow[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}` : ""}. (Bản mẫu: chưa gửi đi đâu.) Tiệm sẽ gọi xác nhận và báo cọc.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-8">
              <fieldset><legend className="text-[20px]">1. Cỡ bánh</legend>
                <div className="mt-3 grid grid-cols-3 gap-2">{sizes.map((s, i) => <button key={s.k} type="button" aria-pressed={size === i} onClick={() => setSize(i)} className="min-h-16 rounded-[16px] px-2 text-[16px]" style={size === i ? { background: C.ink, color: C.bg } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{s.k}<span className="block text-[13px] opacity-75">{s.d}</span></button>)}</div>
              </fieldset>
              <fieldset><legend className="text-[20px]">2. Cốt bánh</legend>
                <div className="mt-3 flex flex-wrap gap-2">{sponges.map((s, i) => <button key={s.k} type="button" aria-pressed={sp === i} onClick={() => setSp(i)} className={pill(sp === i)} style={sp === i ? { background: C.ink } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}><span aria-hidden className="mr-2 inline-block size-3 rounded-full align-middle" style={{ background: s.c }} />{s.k}</button>)}</div>
              </fieldset>
              <fieldset><legend className="text-[20px]">3. Màu kem</legend>
                <div className="mt-3 flex flex-wrap gap-3">{creams.map((s, i) => <button key={s.k} type="button" aria-pressed={cr === i} onClick={() => setCr(i)} className="flex min-h-11 items-center gap-2 rounded-full pr-4 text-[15px]" style={{ boxShadow: cr === i ? `inset 0 0 0 2px ${C.ink}` : `inset 0 0 0 1px ${C.line}` }}><span aria-hidden className="ml-1 size-9 rounded-full" style={{ background: s.c, boxShadow: `inset 0 0 0 1px ${C.line}` }} />{s.k}</button>)}</div>
              </fieldset>
              <fieldset><legend className="text-[20px]">4. Trang trí</legend>
                <div className="mt-3 flex flex-wrap gap-2">{tops.map((s, i) => <button key={s.k} type="button" aria-pressed={tp === i} onClick={() => setTp(i)} className={pill(tp === i)} style={tp === i ? { background: C.ink } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{s.k}{s.p ? <span className="tnum opacity-75"> +{s.p / 1000}k</span> : null}</button>)}</div>
              </fieldset>
              <label className="block text-[20px]">5. Chữ trên bánh <span className="text-[15px]" style={{ color: C.mute }}>(tối đa 20 ký tự, miễn phí)</span>
                <input value={msg} maxLength={20} onChange={(e) => setMsg(e.target.value)} className="mt-3 block h-14 w-full rounded-[14px] bg-white px-4 text-[24px] focus:outline-none focus:ring-2 focus:ring-[#B4475A]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}`, fontFamily: "var(--f-bb-h)", color: C.rose }} /></label>
              <fieldset><legend className="text-[20px]">6. Ngày nhận</legend>
                <div className="mt-3 grid grid-cols-4 gap-2">{(days.length ? days : Array.from({ length: 8 }, () => null)).map((x, i) => <button key={i} type="button" disabled={!x} aria-pressed={day === i} onClick={() => setDay(i)} className="min-h-14 rounded-[14px] text-[15px]" style={day === i ? { background: C.rose, color: "#fff" } : { boxShadow: `inset 0 0 0 1px ${C.line}` }}>{x ? <>{dow[x.getDay()]}<span className="tnum block text-[18px]">{x.getDate()}/{x.getMonth() + 1}</span></> : "·"}</button>)}</div>
              </fieldset>
              <label className="block text-[17px]">Số điện thoại<input required inputMode="tel" className="mt-2 block h-12 w-full rounded-[14px] bg-white px-4 text-[17px] focus:outline-none focus:ring-2 focus:ring-[#B4475A]" style={{ boxShadow: `inset 0 0 0 1px ${C.line}` }} /></label>
              <button className="min-h-14 w-full rounded-full text-[19px] text-white" style={{ background: C.rose }}>Đặt bánh · <span className="tnum">{vnd(price)}</span></button>
            </form>)}
        </section>

        <section id="tiem" className="border-t px-5 py-20 md:px-8" style={{ borderColor: C.line }}>
          <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-3">
            {[["Bơ thật, kem tươi", "Không dùng kem thực vật. Bánh giữ được 2 ngày trong tủ mát."], ["Ít ngọt", "Đường giảm một phần ba so với công thức gốc. Muốn ngọt hơn, ghi chú khi đặt."], ["Nhận tại tiệm hoặc giao", "Giao trong bán kính 5 km bằng thùng giữ lạnh, phí theo khoảng cách."]].map(([t, s]) => <div key={t}><h2 className="text-[26px] italic">{t}</h2><p className="mt-2 text-[17px] leading-relaxed" style={{ color: C.mute }}>{s}</p></div>)}
          </div>
        </section>
      </main>
      <footer className="px-5 pb-20 pt-4 text-center text-[14px]" style={{ color: C.mute }}>Bột &amp; Bơ là tiệm bánh giả định trong bản mẫu của BizForge. Hình bánh vẽ bằng code.</footer>
    </div>
  );
}
