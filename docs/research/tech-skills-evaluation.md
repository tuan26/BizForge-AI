# Đánh giá công nghệ & Agent Skills — BizForge AI

Ngày truy cập tất cả nguồn: **2026-12-10**. Phạm vi: website sáng tạo, ưu tiên hiệu năng, Next.js + TypeScript, static-first.
Phương pháp: phiên bản/license/ngày phát hành lấy từ npm registry (`registry.npmjs.org/<pkg>`); số sao từ trang GitHub (con số làm tròn, chỉ để tham khảo); nội dung skill đọc trực tiếp từ `raw.githubusercontent.com`. **Không cài đặt, không chạy code.**

Hạn chế khi nghiên cứu: GitHub API không truy cập được trong phiên này; các host `gsap.com`, `ui.aceternity.com`, `next-intl.dev` bị proxy chặn → thông tin GSAP/Aceternity lấy từ kết quả tìm kiếm & README trên GitHub (đánh dấu "chưa xác minh trực tiếp").

## 1. Tóm tắt khuyến nghị

| Hạng mục | Khuyến nghị | Ghi chú ngắn |
|---|---|---|
| Next.js 16.5.1 (static export) | **Dùng** | `output: 'export'`, tắt Cache Components / Partial Prefetching |
| next-intl 4.17.1 | **Dùng** | Hỗ trợ static export, bắt buộc prefix locale (`/vi`, `/en`, `/ja`) |
| shadcn/ui (CLI 4.24.1) | **Dùng** | Copy code vào repo, MIT, nền tảng cho component nội bộ |
| Motion 15.0.2 | **Dùng** (mặc định cho micro-interaction) | MIT; dùng `motion/mini` / `LazyMotion` để giảm bundle |
| Lenis 1.3.30 | **Dùng có chọn lọc** | Chỉ trang showcase; mặc định tôn trọng reduced-motion |
| GSAP 3.15.1 + ScrollTrigger | **Dùng có chọn lọc** | Miễn phí kể cả thương mại, nhưng license không phải OSS |
| Three.js 0.187 / R3F 9.8.2 / Drei 10.7.9 | **Dùng có chọn lọc** | Chỉ 1–2 khoảnh khắc "hero", lazy-load, có fallback tĩnh |
| React Bits | **Dùng có chọn lọc** | MIT + Commons Clause: được dùng trong site khách hàng, không được bán lại component |
| Magic UI (bản free) | **Dùng có chọn lọc** | MIT, copy-paste qua registry shadcn |
| Aceternity UI | **Chỉ chép ý tưởng/pattern** | License chưa xác minh trực tiếp; Pro trả phí |
| Codrops demos | **Chỉ chép pattern** | Phần lớn MIT nhưng từng demo có điều khoản riêng |
| Skill `frontend-design` (Anthropic) | **Dùng** | Chỉ là hướng dẫn văn bản, Apache-2.0, không script |
| Skill Impeccable (pbakaus) | **Dùng có chọn lọc** | Mạnh cho critique/audit; có CLI, hook, live mode → cần review |
| Skill UI UX Pro Max | **Chép pattern / dùng có chọn lọc** | Chạy script Python cục bộ; dữ liệu style dễ ra "giao diện template" |

## 2. Agent Skills

| Tiêu chí | Anthropic `frontend-design` | Impeccable | UI UX Pro Max |
|---|---|---|---|
| Repo gốc | github.com/anthropics/skills (`skills/frontend-design`) | github.com/pbakaus/impeccable (gốc, không phải fork trên GitHub; README nói "bắt đầu từ skill frontend-design của Anthropic"). Các bản như `lansbe/impeccable`, `ourslyio/impeccable` là bản sao/fork | github.com/nextlevelbuilder/ui-ux-pro-max-skill (gốc; có nhiều mirror trên Gitee/SourceForge) |
| Là gì | 1 file `SKILL.md`: hướng dẫn chọn hướng thẩm mỹ, typography, tránh "dấu hiệu AI-generated", quy trình plan → review → build → critique | 1 skill + 24 lệnh (`critique`, `audit`, `polish`, `optimize`, `live`…), bộ phát hiện "slop" 62 rule tất định, file ngữ cảnh `PRODUCT.md`/`DESIGN.md` | Kho dữ liệu thiết kế tra cứu được: 80 style, 194 palette/profile, 74 cặp font, 141 UX guideline, 20 preset GSAP, 23 stack; truy vấn bằng `scripts/search.py` |
| Phiên bản | Không có tag riêng (theo commit trên `main`); repo 206k sao, 66 commit | npm `impeccable` **4.13.6** (2026-12-09) | npm `ui-ux-pro-max-cli` **2.15.0** (2026-08-13); repo có tag release (badge) — số tag chưa xác minh |
| License | Apache-2.0 (`LICENSE.txt` trong thư mục skill) — OK thương mại. Lưu ý: không phải mọi skill trong repo đều Apache | Apache-2.0 — OK thương mại | MIT — OK thương mại |
| Bảo trì | Hoạt động (repo chính thức Anthropic); ngày commit cuối chưa xác minh | Rất tích cực: 5.102 commit, ~124.7k sao, npm phát hành 1 ngày trước | Tích cực: 360 commit, ~162k sao |
| Chạy script/lệnh? | **Không**. Thư mục chỉ có `SKILL.md` + `LICENSE.txt` | **Có**: `npx impeccable install` cài skill + **hook** quét mọi file UI agent sửa; CLI `detect` (có thể mở Chrome/Edge để quét URL); live mode chèn overlay vào dev server và có thể chạy script `impeccable:manual-edit-validate` trong `package.json` | **Có**: agent chạy `python scripts/search.py` (Python 3, không phụ thuộc ngoài theo SKILL.md); có thể ghi file với `--persist --output-dir` |
| Truy cập mạng? | Không | `npx` tải package từ npm; `detect <url>` truy cập URL bạn chỉ định; README nói không cần API key/LLM cho detector | Dữ liệu cục bộ (CSV/JSON); CLI cài qua npm. Không thấy gọi mạng trong SKILL.md (chưa audit toàn bộ code) |
| File bao gồm | 2 file | Rất lớn: skill, CLI, crates Rust, browser-bundle, extension, plugin cho ~20 agent | `.claude/skills/ui-ux-pro-max/` (SKILL.md, `scripts/`, `references/`, data), `cli/`, `src/`, `gallery/`… |
| Ảnh hưởng bundle | 0 (chỉ ảnh hưởng quy trình) | 0 với site (công cụ dev); không đưa live mode lên production | 0 với site |
| Phù hợp | Rất cao — đúng tinh thần "premium, không template" | Cao cho giai đoạn review/polish/audit hiệu năng & a11y | Trung bình — hữu ích để tra cứu UX rule/a11y; rủi ro đẩy về style phổ biến |
| Khuyến nghị | **Dùng** (cài thủ công: copy `SKILL.md`) | **Dùng có chọn lọc**: ưu tiên `critique`/`audit`/`detect` trong CI; review hook & script trước khi bật; không bật live mode trên repo lạ | **Chép pattern**: trích checklist a11y/performance vào tài liệu nội bộ; nếu dùng skill, chạy trong sandbox |

Nguồn: https://github.com/anthropics/skills · https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md · https://github.com/pbakaus/impeccable · https://raw.githubusercontent.com/pbakaus/impeccable/main/README.md · https://www.npmjs.com/package/impeccable · https://github.com/nextlevelbuilder/ui-ux-pro-max-skill · https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/ui-ux-pro-max/SKILL.md · https://www.npmjs.com/package/ui-ux-pro-max-cli

## 3. Thư viện UI / animation / 3D

| Ứng viên | Là gì | Phiên bản (npm) | License / thương mại | Bảo trì | Bundle / hiệu năng | Phù hợp & khuyến nghị |
|---|---|---|---|---|---|---|
| **shadcn/ui** | Bộ component Radix + Tailwind, copy code vào repo qua CLI | `shadcn` 4.24.1 (2026-12-04) | MIT — OK | ~130.4k sao, 2.712 commit | Chỉ trả cho component dùng; không runtime riêng | **Dùng** làm nền form, dialog, menu |
| **React Bits** | Bộ component animation/hiệu ứng (text, background, WebGL) copy-paste / registry shadcn / jsrepo | Không có package npm chính; repo không có release | **MIT + Commons Clause**: dùng thương mại trong ứng dụng/website OK; **cấm bán/tái phân phối chính component** (kể cả bản port) | ~53.9k sao, 1.725 commit | Tuỳ component; nhiều cái dùng GSAP/OGL/Three → nặng | **Dùng có chọn lọc**, review từng component, giữ notice bản quyền |
| **Magic UI** | Component animation copy-paste (shadcn registry) | Không có package chính (CLI cũ `magicui-cli` 0.1.6, 2024) | MIT (free) — OK. Magic UI Pro: điều khoản chưa xác minh | ~24.1k sao, 1.434 commit | Phần lớn phụ thuộc Motion | **Dùng có chọn lọc** |
| **Aceternity UI** | Component/blocks Tailwind + Motion; bản free 100+ component, All-Access trả phí ($169/1 năm, $199 lifetime theo trang brand-facts) | Không có package npm | **Chưa xác minh trực tiếp** (trang licence bị chặn). Bên thứ ba nói free là MIT — chưa xác nhận | Hoạt động (theo trang chính) | Nhiều hiệu ứng nặng (blur, canvas) | **Chỉ chép pattern** đến khi đọc được license chính thức |
| **Motion** (motion.dev) | Thư viện animation React/JS (trước là Framer Motion) | `motion` 15.0.2 (2026-12-08) | MIT — OK. Motion+ trả phí một lần; đa số code Motion+ MIT, một số API (FX) theo Motion+ Licence | ~36.2k sao, 9.329 commit | `animate` mini ~2.6–3.2 kB; bản hybrid ~18 kB; dùng `LazyMotion` + `m` để giảm | **Dùng** — mặc định |
| **GSAP + ScrollTrigger** | Engine animation timeline + scroll | `gsap` 3.15.1 (2026-11-04); `@gsap/react` 2.1.2 | "Standard No Charge License" (hiệu lực 2025-04-30): **miễn phí kể cả thương mại, gồm mọi plugin** (ScrollTrigger, SplitText, MorphSVG…) sau khi Webflow mua lại. **Không phải OSS**; cấm dùng trong công cụ no-code tạo animation cạnh tranh Webflow; Webflow có quyền chấm dứt license | ~32.1k sao | Core ~ vài chục kB gzip (chưa đo); chỉ import plugin cần dùng | **Dùng có chọn lọc** cho scroll storytelling phức tạp; site agency bình thường không thuộc "Prohibited Uses" |
| **Lenis** | Smooth scroll trên native scroll | `lenis` 1.3.30 (2026-12-01) | MIT — OK | ~17.7k sao, 1.154 commit | "vài KB, 0 dependency"; `respectReducedMotion: true` mặc định; hạn chế với iframe, Safari 60fps | **Dùng có chọn lọc**; không ép smooth scroll trên trang nội dung dài |
| **Three.js** | Engine 3D WebGL/WebGPU | `three` 0.187.0 (2026-10-30) | MIT — OK | ~120.8k sao, 48.8k commit | Nặng (hàng trăm kB chưa nén); phải dynamic import, tree-shake | **Dùng có chọn lọc** |
| **React Three Fiber + Drei** | Renderer React cho Three + helper | `@react-three/fiber` 9.8.2 (2026-10-14); `@react-three/drei` 10.7.9 (2026-09-25) | MIT — OK | R3F ~34.3k sao; v9 yêu cầu React 19 | Cộng thêm trên Three; import Drei theo từng helper | **Dùng có chọn lọc**: 1 scene hero, `next/dynamic` với `ssr:false`, poster tĩnh + giảm theo `prefers-reduced-motion` |
| **Codrops** (tympanus.net) | Tutorial & demo hiệu ứng web | n/a | Demo tải về: "MIT nếu không ghi khác"; một số demo cũ cấm tái xuất bản/bán "as-is", yêu cầu ghi nguồn; kiểm tra license thư viện/ảnh đi kèm | Hoạt động | Tuỳ demo | **Chỉ chép pattern**, kiểm tra license từng repo trên github.com/codrops |

Nguồn: npm registry (2026-12-10) cho mọi phiên bản · https://github.com/shadcn-ui/ui · https://github.com/DavidHDev/react-bits (LICENSE.md) · https://github.com/magicuidesign/magicui · https://ui.aceternity.com/brand-facts (qua kết quả tìm kiếm) · https://www.tinystartups.com/tools/aceternity-ui · https://github.com/motiondivision/motion · https://motion.dev/pricing · https://motion.dev/docs/feature-comparison · https://github.com/greensock/GSAP · https://webflow.com/blog/gsap-becomes-free · https://gsap.com/community/standard-license/ (qua tìm kiếm) · https://scancode-licensedb.aboutcode.org/gsap-standard-no-charge-2025.html · https://github.com/darkroomengineering/lenis · https://github.com/mrdoob/three.js · https://github.com/pmndrs/react-three-fiber · https://tympanus.net/codrops/demos · https://tympanus.net/codrops/terms-conditions/

## 4. Next.js & i18n (static export)

| Mục | Kết quả |
|---|---|
| Next.js stable hiện tại | **16.5.1** (npm, phát hành 2026-12-07), MIT |
| Static export | `output: 'export'`. Docs App Router hiện tại: **Cache Components và Partial Prefetching chưa hỗ trợ** với static export → tắt. Không có server lúc request; route handler phải `dynamic = 'force-static'`; không hỗ trợ `dynamicParams: true`, intercepting routes, tối ưu ảnh bằng loader mặc định (dùng loader custom hoặc ảnh đã tối ưu sẵn) |
| next-intl | **4.17.1** (2026-12-08), MIT, ~4.4k sao, 1.533 commit. **Có hỗ trợ static export**, theo docs trong repo (`docs/src/pages/docs/routing/middleware.mdx`, mục "Usage without proxy / middleware (static export)") |
| Giới hạn next-intl khi static export | (1) bắt buộc prefix locale (như `localePrefix: 'always'`); (2) không dò locale phía server (`localeDetection: false`); (3) không dùng `pathnames` (cần rewrite server); (4) bắt buộc static rendering: `generateStaticParams` + `setRequestLocale` |
| Phương án khác | `next-international` 1.3.1 (phát hành cuối 2024-10 → ít hoạt động); `react-i18next` 18.0.3, `@lingui/core` 6.12.0 — dùng được nhưng tích hợp App Router/RSC kém tự nhiên hơn |
| Khuyến nghị | **next-intl** + route `/[locale]/…` cho `vi`, `en`, `ja`; trang gốc `/` redirect phía client hoặc trang chọn ngôn ngữ; cấu hình `hreflang` thủ công trong metadata |

Nguồn: https://www.npmjs.com/package/next · https://nextjs.org/docs/app/guides/static-exports · https://raw.githubusercontent.com/amannn/next-intl/main/docs/src/pages/docs/routing/middleware.mdx · https://raw.githubusercontent.com/amannn/next-intl/main/docs/src/pages/docs/routing/setup.mdx · https://github.com/amannn/next-intl

## 5. Đề xuất stack tối thiểu (performance budget)

| Lớp | Lựa chọn | Quy tắc |
|---|---|---|
| Nền | Next.js 16 static export + TS + Tailwind + shadcn/ui | JS trang đầu < ~100 kB gzip (mục tiêu nội bộ, cần đo) |
| Animation | Motion (mặc định) → GSAP chỉ khi cần timeline/scroll phức tạp | Không nạp cả Motion và GSAP trên cùng một trang nếu tránh được |
| Scroll | Lenis chỉ trên trang showcase | Tôn trọng `prefers-reduced-motion` |
| 3D | R3F/Three lazy-load sau tương tác hoặc khi vào viewport | Poster AVIF/WebP làm LCP, không để canvas là LCP |
| Hiệu ứng | Tự viết lại từ pattern React Bits / Magic UI / Codrops / Aceternity | Giữ notice license khi copy code MIT/Commons Clause |
| Agent workflow | `frontend-design` (định hướng) + Impeccable `critique`/`audit`/`detect` (review) | Review hook/script của skill bên thứ ba trước khi bật |

## 6. Chưa xác minh / cần kiểm tra thêm

- Toàn văn license Aceternity UI (free & All-Access) và Magic UI Pro — host bị chặn trong phiên.
- Toàn văn GSAP Standard License tại gsap.com (chỉ đọc được qua bản sao/tìm kiếm).
- Ngày commit cuối chính xác của từng repo (GitHub API bị chặn); số sao là số làm tròn trên trang GitHub.
- Kích thước bundle cụ thể (chưa đo bằng bundlephobia/build thật) — cần đo khi dựng prototype.
- Chưa audit toàn bộ mã của Impeccable và UI UX Pro Max (chỉ đọc README/SKILL.md).
