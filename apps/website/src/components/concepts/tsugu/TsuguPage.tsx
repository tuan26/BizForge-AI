"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const T = {
  ja: {
    nav: ["サービス", "進め方", "会社概要", "お問い合わせ"], vert: "ベトナム進出を、継ぐ。",
    lead: "日本企業のベトナム進出を、調査・設立・採用・運営まで一貫して伴走します。現地で決め、現地で続ける。",
    cta: "無料相談を予約", services: "サービス",
    items: [["市場調査", "業界・競合・価格帯を現地で確かめ、参入判断の材料を揃えます。"], ["法人設立", "投資登録証、企業登録、口座開設までの手続きを代行します。"], ["採用・人事", "日本語人材の採用、就業規則、給与計算の体制をつくります。"], ["運営支援", "月次会計、税務申告、現地パートナーとの交渉に同席します。"]],
    flow: "進め方", steps: ["初回相談", "調査と計画", "設立手続き", "立ち上げ", "継続運営"],
    profile: "会社概要", rows: [["社名", "TSUGU（コンセプト用の架空企業）"], ["拠点", "ホーチミン・東京（想定）"], ["対応言語", "日本語・ベトナム語・英語"]],
    contact: "まずは三十分、お話ししましょう。", send: "送信する", sent: "受け付けました（デモのため送信はされません）。", name: "お名前", mail: "メールアドレス", msg: "ご相談内容",
  },
  vi: {
    nav: ["Dịch vụ", "Cách làm", "Hồ sơ", "Liên hệ"], vert: "Tiếp nối vào Việt Nam.",
    lead: "Đồng hành cùng doanh nghiệp Nhật vào Việt Nam: khảo sát, thành lập, tuyển dụng và vận hành. Quyết định tại chỗ, duy trì tại chỗ.",
    cta: "Đặt lịch tư vấn miễn phí", services: "Dịch vụ",
    items: [["Khảo sát thị trường", "Kiểm chứng ngành, đối thủ, mức giá tại thị trường để quyết định gia nhập."], ["Thành lập pháp nhân", "Thay mặt làm IRC, ERC và mở tài khoản ngân hàng."], ["Tuyển dụng & nhân sự", "Tuyển nhân sự tiếng Nhật, nội quy lao động, hệ thống tính lương."], ["Hỗ trợ vận hành", "Kế toán tháng, quyết toán thuế, cùng đàm phán với đối tác."]],
    flow: "Cách làm", steps: ["Tư vấn đầu tiên", "Khảo sát & kế hoạch", "Thủ tục thành lập", "Khởi động", "Vận hành"],
    profile: "Hồ sơ công ty", rows: [["Tên", "TSUGU (doanh nghiệp giả định cho bản mẫu)"], ["Văn phòng", "TP.HCM · Tokyo (giả định)"], ["Ngôn ngữ", "Nhật · Việt · Anh"]],
    contact: "Bắt đầu bằng ba mươi phút trao đổi.", send: "Gửi", sent: "Đã nhận (bản mẫu, không gửi đi đâu).", name: "Họ tên", mail: "Email", msg: "Nội dung",
  },
};

export function TsuguPage({ lang }: { lang: string }) {
  const [lg, setLg] = useState<"ja" | "vi">("ja"); const t = T[lg];
  const [sent, setSent] = useState(false); const reduce = useReducedMotion();
  const body = lg === "ja" ? "[font-family:var(--f-tsu-g),var(--f-tsu-vi)]" : "[font-family:var(--f-tsu-vi)]";
  const mincho = lg === "ja" ? "[font-family:var(--f-tsu-m)]" : "[font-family:var(--f-tsu-vi)] font-semibold";
  return (
    <div lang={lg} className={`min-h-dvh bg-white text-[#141414] ${body}`}>
      <header className="mx-auto flex max-w-[1440px] items-center justify-between border-b border-[#141414] px-5 py-4 md:px-10">
        <a href={`/${lang}/concepts/tsugu`} className="flex items-baseline gap-3"><span className="text-[26px] font-extrabold [font-family:var(--f-tsu-m)]">継</span><span className="text-[15px] font-bold tracking-[0.35em]">TSUGU</span></a>
        <nav className="hidden gap-8 text-[14px] md:flex">{t.nav.map((n, i) => <a key={n} href={["#svc", "#flow", "#profile", "#contact"][i]} className="hover:text-[#D7261E]">{n}</a>)}</nav>
        <div role="group" aria-label="Language" className="flex text-[13px] ring-1 ring-[#141414]">
          {(["ja", "vi"] as const).map((k) => <button key={k} aria-pressed={lg === k} onClick={() => setLg(k)} className={`px-3 py-1.5 ${lg === k ? "bg-[#141414] text-white" : ""}`}>{k === "ja" ? "日本語" : "Tiếng Việt"}</button>)}
        </div>
      </header>

      <section className="relative mx-auto grid max-w-[1440px] grid-cols-12 border-b border-[#141414] px-5 md:px-10">
        <div className="col-span-12 flex gap-8 py-10 md:col-span-7 md:py-16">
          <h1 className={`text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.25] tracking-[0.08em] [writing-mode:vertical-rl] ${mincho} ${lg === "vi" ? "![writing-mode:horizontal-tb] tracking-[-0.02em] leading-[1.05] max-w-[12ch]" : "h-[min(70vh,620px)]"}`}>{t.vert}</h1>
          <div className="flex max-w-[26rem] flex-col justify-end">
            <p className="text-[17px] leading-[2] text-[#3A3A3A]">{t.lead}</p>
            <a href="#contact" className="mt-8 self-start bg-[#D7261E] px-6 py-3.5 text-[15px] font-bold text-white hover:bg-[#B31E17]">{t.cta}</a>
          </div>
        </div>
        <motion.div aria-hidden initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none col-span-12 select-none pb-4 text-right text-[clamp(9rem,38vw,34rem)] font-extrabold leading-[0.85] text-[#D7261E] [font-family:var(--f-tsu-m)] md:col-span-5 md:mt-0 md:self-end">継</motion.div>
      </section>

      <section id="svc" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <h2 className={`text-[clamp(1.8rem,3vw,2.8rem)] ${mincho}`}>{t.services}</h2>
        <div className="mt-12 grid border-t border-[#141414] md:grid-cols-2">
          {t.items.map(([h, d], i) => (
            <article key={h} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-[#141414] py-8 md:odd:border-r md:odd:pr-10 md:even:pl-10">
              <span className="text-[14px] tabular-nums text-[#D7261E]">0{i + 1}</span>
              <div><h3 className={`text-[24px] ${mincho}`}>{h}</h3><p className="mt-3 text-[15px] leading-[1.9] text-[#4A4A4A]">{d}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="flow" className="bg-[#141414] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <h2 className={`text-[clamp(1.8rem,3vw,2.8rem)] ${mincho}`}>{t.flow}</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-5">
            {t.steps.map((s, i) => <li key={s} className="border-t-2 border-[#D7261E] pt-4"><span className="text-[13px] text-white/60 tabular-nums">STEP {i + 1}</span><p className="mt-2 text-[18px] font-bold">{s}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="profile" className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <h2 className={`text-[clamp(1.8rem,3vw,2.8rem)] md:col-span-4 ${mincho}`}>{t.profile}</h2>
        <dl className="md:col-span-8">{t.rows.map(([k, v]) => <div key={k} className="grid grid-cols-[8rem_1fr] border-b border-[#D9D9D9] py-4 text-[15px]"><dt className="text-[#6A6A6A]">{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>

      <section id="contact" className="border-t border-[#141414]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <h2 className={`text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.4] md:col-span-5 ${mincho}`}>{t.contact}</h2>
          {sent ? <p role="status" className="md:col-span-6 md:col-start-7">{t.sent}</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid gap-5 md:col-span-6 md:col-start-7">
              {[t.name, t.mail].map((p) => <label key={p} className="text-[13px] text-[#6A6A6A]">{p}<input required className="mt-1 w-full border-b border-[#141414] py-2.5 text-[16px] text-[#141414] focus:border-[#D7261E] focus:outline-none" /></label>)}
              <label className="text-[13px] text-[#6A6A6A]">{t.msg}<textarea rows={3} className="mt-1 w-full border-b border-[#141414] py-2.5 text-[16px] text-[#141414] focus:border-[#D7261E] focus:outline-none" /></label>
              <button className="justify-self-start bg-[#141414] px-8 py-3.5 text-[15px] font-bold text-white hover:bg-[#D7261E]">{t.send}</button>
            </form>
          )}
        </div>
      </section>
      <footer className="border-t border-[#141414] px-5 py-8 text-center text-[12px] text-[#6A6A6A] md:px-10">TSUGU · concept (架空企業) · BizForge</footer>
    </div>
  );
}
