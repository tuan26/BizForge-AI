"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReduced as useReducedMotion } from "../useReduced";

const T = {
  ja: {
    nav: ["サービス", "進め方", "会社概要", "お問い合わせ"], vert: "ベトナム進出を、継ぐ。",
    lead: "日本企業のベトナム進出を、調査・設立・採用・運営まで一貫して伴走します。現地で決め、現地で続ける。",
    cta: "無料相談を予約", services: "サービス",
    items: [["市場調査", "業界・競合・価格帯を現地で確かめ、参入判断の材料を揃えます。"], ["法人設立", "投資登録証、企業登録、口座開設までの手続きを代行します。"], ["採用・人事", "日本語人材の採用、就業規則、給与計算の体制をつくります。"], ["運営支援", "月次会計、税務申告、現地パートナーとの交渉に同席します。"]],
    flow: "進め方", steps: ["初回相談", "調査と計画", "設立手続き", "立ち上げ", "継続運営"],
    stepNote: [["30分", "事業計画と論点の整理"], ["2〜4週", "現地調査、候補地、概算予算"], ["6〜10週", "IRC・ERC取得、口座開設"], ["4〜8週", "オフィス、採用、会計の初期設定"], ["月次", "会計・税務・人事の定例"]],
    stepFoot: "期間は目安の例示です。業種や許認可により異なります。",
    out: ["成果物：調査レポート、参入判断メモ", "成果物：IRC・ERC、法人口座", "成果物：採用計画、就業規則、給与体制", "成果物：月次レポート、税務申告書"],
    route: "図01　東京からホーチミンへ", routeK: "参考データ",
    facts: [["2", "時間", "時差（日本が2時間先）"], ["6〜7", "時間", "直行便のおおよその所要時間"], ["4,300", "km", "東京—ホーチミンの直線距離（概算）"]],
    state: ["現地で決め、", "現地で続ける。"], stateNote: "TSUGUの考え方（コンセプト用の文案）",
    faqH: "よくあるご質問", faq: [["日本からの出張は何回必要ですか。", "最低限の署名と面談のため、1〜2回を想定して計画します。それ以外はオンラインで進めます。"], ["小規模な事務所でも相談できますか。", "はい。駐在員事務所か法人設立かの判断から一緒に整理します。"], ["費用はどう決まりますか。", "初回相談で範囲を確認し、項目ごとの見積もりをお出しします。このページでは金額を掲載していません。"]],
    foot: "TSUGU は BizForge が制作したコンセプトサイトの架空企業です。数値は参考・例示です。",
    profile: "会社概要", rows: [["社名", "TSUGU（コンセプト用の架空企業）"], ["拠点", "ホーチミン・東京（想定）"], ["対応言語", "日本語・ベトナム語・英語"]],
    contact: "まずは三十分、お話ししましょう。", send: "送信する", sent: "受け付けました（デモのため送信はされません）。", name: "お名前", mail: "メールアドレス", msg: "ご相談内容",
  },
  vi: {
    nav: ["Dịch vụ", "Cách làm", "Hồ sơ", "Liên hệ"], vert: "Tiếp nối vào Việt Nam.",
    lead: "Đồng hành cùng doanh nghiệp Nhật vào Việt Nam: khảo sát, thành lập, tuyển dụng và vận hành. Quyết định tại chỗ, duy trì tại chỗ.",
    cta: "Đặt lịch tư vấn miễn phí", services: "Dịch vụ",
    items: [["Khảo sát thị trường", "Kiểm chứng ngành, đối thủ, mức giá tại thị trường để quyết định gia nhập."], ["Thành lập pháp nhân", "Thay mặt làm IRC, ERC và mở tài khoản ngân hàng."], ["Tuyển dụng & nhân sự", "Tuyển nhân sự tiếng Nhật, nội quy lao động, hệ thống tính lương."], ["Hỗ trợ vận hành", "Kế toán tháng, quyết toán thuế, cùng đàm phán với đối tác."]],
    flow: "Cách làm", steps: ["Tư vấn đầu tiên", "Khảo sát & kế hoạch", "Thủ tục thành lập", "Khởi động", "Vận hành"],
    stepNote: [["30 phút", "Làm rõ kế hoạch và các câu hỏi chính"], ["2–4 tuần", "Khảo sát tại chỗ, địa điểm, ngân sách sơ bộ"], ["6–10 tuần", "Lấy IRC, ERC, mở tài khoản"], ["4–8 tuần", "Văn phòng, tuyển dụng, thiết lập kế toán"], ["Hằng tháng", "Kế toán, thuế, nhân sự định kỳ"]],
    stepFoot: "Thời gian là ví dụ minh hoạ, tuỳ ngành nghề và giấy phép.",
    out: ["Bàn giao: báo cáo khảo sát, ghi chú quyết định", "Bàn giao: IRC, ERC, tài khoản pháp nhân", "Bàn giao: kế hoạch tuyển, nội quy, bảng lương", "Bàn giao: báo cáo tháng, hồ sơ thuế"],
    route: "Hình 01 · Từ Tokyo đến TP.HCM", routeK: "Số liệu tham khảo",
    facts: [["2", "giờ", "Chênh lệch múi giờ (Nhật đi trước)"], ["6–7", "giờ", "Bay thẳng, thời gian ước chừng"], ["4.300", "km", "Khoảng cách đường chim bay (ước tính)"]],
    state: ["Quyết định tại chỗ,", "duy trì tại chỗ."], stateNote: "Cách nghĩ của TSUGU (câu chữ cho bản mẫu)",
    faqH: "Câu hỏi thường gặp", faq: [["Cần sang Việt Nam mấy lần?", "Thường lên kế hoạch 1–2 chuyến cho phần ký và gặp mặt bắt buộc. Phần còn lại làm trực tuyến."], ["Văn phòng nhỏ có tư vấn được không?", "Được. Bắt đầu từ việc chọn văn phòng đại diện hay thành lập pháp nhân."], ["Chi phí tính thế nào?", "Sau buổi tư vấn đầu, gửi báo giá theo từng hạng mục. Trang này không đăng giá."]],
    foot: "TSUGU là doanh nghiệp giả định trong website mẫu của BizForge. Số liệu là tham khảo, minh hoạ.",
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


      <section aria-labelledby="route-h" className="mx-auto grid max-w-[1440px] gap-10 border-b border-[#141414] px-5 py-16 md:grid-cols-12 md:px-10 md:py-24">
        <figure className="md:col-span-7">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F1EC]">
            <svg viewBox="0 0 800 500" className="absolute inset-0 size-full" aria-hidden>
              <defs><pattern id="tsu-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#141414" strokeOpacity=".08" /></pattern></defs>
              <rect width="800" height="500" fill="url(#tsu-grid)" />
              {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx="640" cy="120" r={30 + i * 70} fill="none" stroke="#141414" strokeOpacity={0.06} />)}
              <motion.path d="M640 120 C 560 160, 330 230, 230 390" fill="none" stroke="#D7261E" strokeWidth="2.5" strokeDasharray="1 9" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }} />
              <circle cx="640" cy="120" r="9" fill="#141414" /><circle cx="640" cy="120" r="18" fill="none" stroke="#141414" />
              <circle cx="230" cy="390" r="9" fill="#D7261E" /><circle cx="230" cy="390" r="22" fill="none" stroke="#D7261E" />
              <text x="664" y="112" fontSize="30" fill="#141414" fontWeight="700">東京 Tokyo</text><text x="664" y="146" fontSize="18" fill="#141414" fillOpacity=".7">35.68°N 139.69°E</text>
              <text x="262" y="398" fontSize="30" fill="#141414" fontWeight="700">Hồ Chí Minh</text><text x="262" y="432" fontSize="18" fill="#141414" fillOpacity=".7">10.82°N 106.63°E</text>
              <text x="40" y="462" fontSize="13" fill="#141414" fillOpacity=".7" letterSpacing="3">UTC+9 → UTC+7</text>
            </svg>
            <span aria-hidden className="absolute right-6 bottom-5 grid size-16 place-items-center border-2 border-[#D7261E] text-[30px] font-extrabold text-[#D7261E] [font-family:var(--f-tsu-m)]">継</span>
          </div>
          <figcaption className="mt-3 flex justify-between text-[12px] text-[#5A5A5A]"><span>{t.route}</span><span>{t.routeK}</span></figcaption>
        </figure>
        <dl id="route-h" className="grid content-end gap-0 md:col-span-5">
          {t.facts.map(([n, u, k]) => <div key={k} className="border-t border-[#141414] py-6"><dt className="sr-only">{k}</dt><dd><span className="text-[clamp(3rem,6vw,5.5rem)] leading-none [font-family:var(--f-tsu-m)] tabular-nums">{n}</span><span className="ml-2 text-[16px]">{u}</span><p className="mt-2 text-[14px] text-[#4A4A4A]">{k}</p></dd></div>)}
        </dl>
      </section>

      <section id="svc" className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <h2 className={`text-[clamp(1.8rem,3vw,2.8rem)] ${mincho}`}>{t.services}</h2>
        <div className="mt-12 grid border-t border-[#141414] md:grid-cols-2">
          {t.items.map(([h, d], i) => (
            <article key={h} className="grid grid-cols-[3.5rem_1fr] gap-4 border-b border-[#141414] py-8 md:odd:border-r md:odd:pr-10 md:even:pl-10">
              <span className="text-[14px] tabular-nums text-[#D7261E]">0{i + 1}</span>
              <div><h3 className={`text-[24px] ${mincho}`}>{h}</h3><p className="mt-3 text-[15px] leading-[1.9] text-[#4A4A4A]">{d}</p><p className="mt-4 text-[13px] text-[#141414]"><span aria-hidden className="mr-2 inline-block size-2 bg-[#D7261E] align-middle" />{t.out[i]}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="flow" className="bg-[#141414] text-white">
        <div className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
          <h2 className={`text-[clamp(1.8rem,3vw,2.8rem)] ${mincho}`}>{t.flow}</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-5">
            {t.steps.map((s, i) => <li key={s} className="border-t-2 border-[#D7261E] pt-4"><span className="text-[13px] text-white/60 tabular-nums">STEP {i + 1}</span><p className="mt-2 text-[18px] font-bold">{s}</p><p className="mt-6 text-[clamp(1.8rem,2.6vw,2.4rem)] leading-none [font-family:var(--f-tsu-m)]">{t.stepNote[i][0]}</p><p className="mt-3 text-[14px] leading-[1.8] text-white/70">{t.stepNote[i][1]}</p></li>)}
          </ol>
          <p className="mt-10 text-[13px] text-white/60">{t.stepFoot}</p>
        </div>
      </section>

      <section id="profile" className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <h2 className={`text-[clamp(1.8rem,3vw,2.8rem)] md:col-span-4 ${mincho}`}>{t.profile}</h2>
        <dl className="md:col-span-8">{t.rows.map(([k, v]) => <div key={k} className="grid grid-cols-[8rem_1fr] border-b border-[#D9D9D9] py-4 text-[15px]"><dt className="text-[#6A6A6A]">{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>


      <section aria-label={t.stateNote} className="relative overflow-hidden bg-[#D7261E] text-white">
        <span aria-hidden className="pointer-events-none absolute -right-[4vw] -bottom-[12vw] select-none text-[clamp(16rem,48vw,44rem)] leading-none text-white/10 [font-family:var(--f-tsu-m)]">継</span>
        <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
          <p className={`text-[clamp(2.4rem,6.4vw,6rem)] leading-[1.25] ${mincho}`}>{t.state[0]}<br />{t.state[1]}</p>
          <p className="mt-8 text-[13px] text-white">{t.stateNote}</p>
        </div>
      </section>

      <section aria-labelledby="faq-h" className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <h2 id="faq-h" className={`text-[clamp(1.8rem,3vw,2.8rem)] md:col-span-4 ${mincho}`}>{t.faqH}</h2>
        <div className="border-t border-[#141414] md:col-span-8">
          {t.faq.map(([q, a], i) => (
            <details key={q} className="group border-b border-[#141414] py-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-baseline gap-5 text-[18px] font-bold [&::-webkit-details-marker]:hidden"><span className="text-[13px] font-normal text-[#D7261E] tabular-nums">Q{i + 1}</span><span className="flex-1">{q}</span><span aria-hidden className="text-[22px] font-normal transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-4 pl-10 text-[15px] leading-[1.9] text-[#4A4A4A]">{a}</p>
            </details>
          ))}
        </div>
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
      <footer className="border-t border-[#141414] bg-[#141414] text-white">
        <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-24 md:px-10">
          <p aria-hidden className="flex items-end gap-[3vw] leading-[0.8]"><span className="text-[clamp(6rem,20vw,19rem)] font-extrabold text-[#D7261E] [font-family:var(--f-tsu-m)]">継</span><span className="pb-[1.5vw] text-[clamp(3rem,11vw,10rem)] font-bold tracking-[0.12em]">TSUGU</span></p>
          <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-white/25 pt-6 text-[13px] text-white/70"><span>{t.foot}</span><span>{t.nav.join(" · ")}</span></div>
        </div>
      </footer>
    </div>
  );
}
