import type { Metadata } from "next";
import { lang } from "next/root-params";
import { TypeLab } from "@/components/v6/TypeLab";
import { OPTS } from "@/components/v6/opts";

export const metadata: Metadata = { title: "V6 · Typography Lab", robots: { index: false, follow: false } };

const specs: Record<string, [string, string, string, string, string]> = {
  //      hero                              section                            accent                                   numbers                          body
  a: ["Be Vietnam Pro 600 · 96px · lh 1.04 · −3%", "Be Vietnam Pro 500 · 60px · −2.5%", "cùng họ, 300, màu xám", "Be Vietnam Pro 300", "Inter 400 · 17/1.62"],
  b: ["Manrope 600 · 100px · lh 1.02 · −4.2%", "Manrope 500 · 60px · −3.2%", "cùng họ, 300, màu xám", "Manrope 300", "Be Vietnam Pro 400 · 17/1.66"],
  c: ["Bricolage 600 · opsz 96 · 104px · lh 1.0 · −3.5%", "Bricolage 450 · wdth 88 · 60px · −2%", "cùng họ, 300, màu xám", "Bricolage 300 · wdth 75 (hẹp)", "Be Vietnam Pro 400 · 17/1.66"],
  d: ["Be Vietnam Pro 500 · 96px · −3.2%", "Be Vietnam Pro 500 · 56px", "Fraunces Italic 380 · opsz 144 · SOFT 60", "Fraunces 300 · opsz 144", "Be Vietnam Pro 400 · 17/1.66"],
  e: ["Bricolage 600 · opsz 96 · 104px · lh 1.0", "Bricolage 450 · wdth 88 · 60px", "Fraunces Italic 360 · opsz 144 · SOFT 60", "Fraunces 300 · opsz 144", "Be Vietnam Pro 400 · 17/1.66"],
};

export default async function TypographyLab() {
  const l = await lang();
  return (
    <>
      <header className="mx-auto max-w-[1480px] px-5 pb-6 pt-10 md:px-10">
        <p className="text-[13px] font-medium text-[var(--or-ink)]">BizForge V6 · Giai đoạn 1 · Typography Lab</p>
        <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-[var(--ink-2)]">Cùng nội dung, cùng ảnh, cùng bố cục. Chỉ hệ chữ thay đổi. Chọn A–E ở thanh phía trên. Chưa có phương án nào được chọn chính thức. Toàn bộ font là OFL 1.1, tự host qua next/font, có bộ ký tự tiếng Việt.</p>
      </header>
      <main>
      <TypeLab l={l} />
      <section aria-labelledby="specs" className="mx-auto max-w-[1480px] px-5 py-20 md:px-10">
        <h2 id="specs" className="text-[28px] font-semibold tracking-[-0.02em]">Thông số từng phương án (desktop 1440px)</h2>
        <div className="mt-8 overflow-x-auto" tabIndex={0} role="region" aria-label="Bảng thông số, cuộn ngang">
          <table className="w-full min-w-[960px] border-collapse text-left text-[14px]">
            <thead><tr className="border-b border-[var(--line-2)] text-[var(--muted)]">{["Phương án", "Hero", "Section", "Accent", "Số trang trí", "Body", "Ý tưởng"].map((h) => <th key={h} scope="col" className="py-3 pr-4 font-medium">{h}</th>)}</tr></thead>
            <tbody>{OPTS.map((o) => (
              <tr key={o.id} className="border-b border-[var(--line)] align-top">
                <th scope="row" className="py-4 pr-4 font-semibold">{o.name}<span className="block font-normal text-[var(--muted)]">{o.pair}</span></th>
                {specs[o.id].map((c, i) => <td key={i} className="py-4 pr-4">{c}</td>)}
                <td className="max-w-[34ch] py-4 text-[var(--ink-2)]">{o.idea}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="mt-6 max-w-[80ch] text-[14px] leading-relaxed text-[var(--muted)]">Tiếng Nhật (sau này): không font nào ở trên có chữ Nhật. Đề xuất ghép Noto Sans JP (OFL, có thể tự host, nặng hơn nhiều so với chữ Latin nên chỉ tải ở trang /ja) cho phần thân, giữ tiêu đề Latin bằng họ chữ được chọn. Chi tiết dung lượng, CLS và giấy phép: specs/009-v6/typography.md.</p>
      </section>
      </main>
    </>
  );
}
