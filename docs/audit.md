# Audit repository · Phase 0 (BizForge AI Chatbot)

Ngày 18/12/2026. Phase 0 chỉ đọc và ghi nhận, không sửa mã nguồn. Mọi nhận định có đường dẫn file để kiểm lại.

## 1. Stack, build, deploy

| Hạng mục | Hiện trạng | File |
|---|---|---|
| Framework | Next.js 16.5.1 (App Router, Turbopack, `cacheComponents`), React 19.3, TypeScript | `apps/website/package.json`, `apps/website/next.config.ts` |
| CSS | Tailwind v4 (`@tailwindcss/turbopack`), token CSS trong `globals.css` | `apps/website/src/app/globals.css` |
| Animation / 3D | motion, GSAP, Lenis, R3F v9 + drei v10 + three 0.187 (chỉ trong các mẫu L3–L4) | `apps/website/package.json` |
| Backend hiện có | Không có API route nào. Chỉ có 1 Server Action: form liên hệ → Google Apps Script → Google Sheet CRM | `apps/website/src/app/actions/contact.ts`, `tools/crm-webhook/` |
| Middleware | Không có. Ngôn ngữ đọc từ segment `[lang]` | `apps/website/src/lib/root-lang.ts`, `src/lib/i18n.ts` |
| Preview | **Ảnh chụp tĩnh** từ `next start` (`preview/export.mjs`) đưa lên Workers KV, phục vụ bằng 1 Worker (Cloudflare Free) có Basic Auth và `X-Robots-Tag: noindex` | `apps/website/preview/export.mjs`, `preview/worker.js`, `preview/kv-upload.mjs` |
| Domain chính thức | Chưa mua, chưa deploy production (`site.url` lấy từ env) | `apps/website/src/config/site.ts` |
| Công cụ nội bộ | Management Console chạy local (Node, 127.0.0.1:4300), Business Scanner, Proposal/Contract/Prototype Generator | `tools/console/`, `tools/scan/` |
| CI | **Không có** thư mục `.github/workflows`. Mọi kiểm thử chạy tay | — |

Hệ quả quan trọng cho chatbot:
1. Preview là HTML tĩnh: Server Action và API **không chạy** trên preview (`preview/export.mjs` dòng 2 ghi rõ). Chatbot thật ở Phase 2 cần một backend riêng, preview chỉ chạy được demo mô phỏng (chạy hoàn toàn trên trình duyệt).
2. Toàn bộ repo là TypeScript/JavaScript (website, Console, Scanner). Kế hoạch đề xuất FastAPI (Python) sẽ thêm ngôn ngữ thứ hai. Xem `specs/010-ai-chatbot/architecture.md` §2.

## 2. i18n VI/EN/JA

- Chỉ V6 có đủ 3 ngôn ngữ. Từ điển ở `apps/website/src/i18n/v6/{vi,en,ja}.ts` (+ `vi-ui.ts`, `pkg-*.ts` cho trang gói). Các bản cũ (V2–V5, lab) và concept chỉ có tiếng Việt: `/en`, `/ja` trả 404 (`src/lib/vi-only.ts`).
- Route `/ja/v6/*` có thư mục riêng `src/app/ja/v6/` để nạp font Noto Sans JP chỉ cho tiếng Nhật (`src/components/v6/site/fonts-ja.ts`), còn `/vi`, `/en` dùng `src/app/[lang]/v6/`.
- Trang chủ V1 dùng `src/dictionaries/vi.json`.

## 3. Design tokens, font, component

| Hạng mục | Giá trị | File |
|---|---|---|
| Màu | `--ink #0E0E0C`, `--or #FF5B1F` (cam BizForge), `--or-ink #CF3E08` (cam đủ tương phản cho chữ), `--line`, `--paper-2` | `src/app/globals.css` dòng 245–246, 307 |
| Font V6 | Bricolage Grotesque (tiêu đề) + Be Vietnam Pro (chữ đọc); Noto Sans JP cho `/ja` | `src/components/v6/site/fonts.ts`, `fonts-ja.ts` |
| Logo đang dùng | `LogoV3` (đuôi sóc cam) | `src/components/v6/site/Shell.tsx` dòng 55 |
| Phương án logo A/B/C (V2) | `brand/logos/option-c-tail-b.svg`, `brand/v2/logos/` | Review: `specs/003-website-v2-redesign/research/04-visual-review.md` §4 |
| Khung trang V6 | Header, menu mobile (focus trap), Footer | `src/components/v6/site/Shell.tsx` |
| Section V6 | Stage (hero), Showroom, Consult (Tư vấn mẫu), Sections, Pricing, Calculator, LevelGroups | `src/components/v6/site/*.tsx` |
| Component kit | Blocks, Choice, Tabs, Local, LocalBusinessJsonLd | `src/components/kit/` |

## 4. Route hiện có (phải giữ nguyên)

Nguồn: `find apps/website/src/app -name page.tsx`.

| Nhóm | Route | Ghi chú |
|---|---|---|
| Trang chủ V1 | `/vi` | `src/app/[lang]/page.tsx` |
| V2 | `/vi/v2`, `/vi/v2/{a,b,c}` | Ba phương án A/B/C mà Founder nhắc (slider trước/sau ở C) |
| V3 | `/vi/v3` | |
| V4 + lab | `/vi/v4`, `/vi/v4/mau/[code]`, `/vi/v4-lab`, `/vi/v4-lab/{a,b,c,3d}` | V4 công khai trên preview |
| V5 | `/vi/v5`, `/vi/v5/mau/[code]`, `/vi/v5/hero/[variant]` | |
| **V6 (bản hiện hành)** | `/{vi,en,ja}/v6`, `/v6/mau` (Website Sample Library), `/v6/mau/[code]`, `/v6/goi/[level]`, `/v6/so-sanh`, `/v6/tinh-gia` (Website Calculator) | |
| V6 lab | `/vi/v6/direction/{a,b,c}`, `/vi/v6/typography`, `/vi/v6/typography/compare`, `/vi/v6/tu-van-toi` | Route group `(lab)` |
| Showroom concept | `/vi/concepts/*` (38 mẫu live + `ghe-la/{starter,l1,l2,l4,studio}`, `kit`) | Công khai trên preview, noindex |
| Công cụ nội bộ (không phải route website) | Management Console, Internal Estimator, Pricing (config), Business Scanner, Proposal, Contract, Prototype Generator, CRM | `tools/console/`, `tools/scan/`, `config/`, `crm/` |

Pricing Calculator khách thấy là `/v6/tinh-gia`; Internal Estimator nằm trong Console (`tools/console/public/app.js`), không có trên website.

## 5. Menu hiện tại (V6)

- Ngang (desktop ≥ lg): Showroom, Tư vấn mẫu, Dịch vụ, Quy trình, Bảng giá, Hỏi đáp. Đều là anchor `#...` trên cùng trang chủ (`src/i18n/v6/vi.ts` dòng 28).
- Phải: VI/EN/JA, nút đen **“Trò chuyện với BizForge”**. Nút này **không mở chatbot**: nó dẫn tới form liên hệ `#lien-he` (`Shell.tsx` dòng 61–62).
- Mobile: menu toàn màn hình có focus trap và Esc (`Shell.tsx` dòng 40–90).

## 6. Module có thể tái dùng cho chiến lược mới

| Module | Dùng lại cho | File |
|---|---|---|
| Showroom 38 mẫu + trang chi tiết | Khu vực “Thiết kế website” | `src/content/showroom.json`, `src/components/v6/site/Showroom*.tsx` |
| Dữ liệu mẫu Lặng, Sương, Mộc | Kho tri thức cho 3 bot demo (dịch vụ, giá minh hoạ, giờ mở cửa đã có trong trang concept; cần tách ra file dữ liệu) | `src/app/[lang]/concepts/{lang-spa,suong,moc}/page.tsx` |
| Form liên hệ → CRM | Thu lead từ chatbot demo (cùng webhook) | `src/app/actions/contact.ts` |
| Bảng giá cấu hình | Mẫu cho cấu hình gói chatbot (giá trong config, không hard-code) | `src/config/pricing.ts`, `src/content/pricing.json`, `config/cost-assumptions.json` |
| Console | Hộp thư/lead nội bộ giai đoạn đầu, trước khi có app.bizforge | `tools/console/` |
| Shell V6 (header, menu mobile, LangSwitch) | Khung menu mới | `src/components/v6/site/Shell.tsx` |

## 7. Kiểm thử hiện có và cách chạy local

| Bộ | Lệnh | Lần chạy gần nhất |
|---|---|---|
| tsc, eslint | `npx tsc --noEmit`, `npx eslint src` (trong `apps/website`) | 18/12: sạch, 0 lỗi (5 cảnh báo `<img>`) |
| Build | `npm run build` | 18/12: OK |
| V6 sales (Playwright: route, axe, tràn ngang, lỗi console; không gửi form) | `npx next start -p 3100` rồi `node tests/v6-sales.mjs` | 18/12: 193/193 |
| Đơn vị giá | `node --test tests/unit/pricing.test.mjs` | 17/12: 12/12 |
| Business Engine | `cd tools/scan && npm test` | 17/12: 29/29 |
| Console | `node tools/console/test-price-flow.mjs`, `test-estimator.mjs` (data/console phải trống) | 17/12: 15/15, 54/54 |

Chưa có: CI tự động, kiểm thử Safari/điện thoại thật, test cho backend (chưa có backend).

## 8. Rủi ro khi đổi menu và thêm route, cách làm an toàn

| Rủi ro | Cách tránh |
|---|---|
| Đổi menu V6 làm hỏng 193 test và các trang đang dùng để bán website | Không sửa `/v6`. Dựng các route mới theo kế hoạch (`/vi/ai-chatbot`, `/vi/demo`, `/vi/pricing`, …) và trang chủ mới ở một route thử nghiệm (đề xuất `/vi/home-ai`) cho tới khi Founder chọn làm trang chủ. Không đặt tên V7 |
| Route mới trùng slug cũ | Đã kiểm: `ai-chatbot`, `demo`, `pricing`, `solutions`, `ai-solutions`, `contact`, `about` chưa tồn tại dưới `[lang]` |
| `[lang]` chấp nhận mọi segment | Route mới phải gọi `notFound()` cho ngôn ngữ chưa có bản dịch, giống `vi-only.ts` |
| Preview tĩnh không chạy server | Demo mô phỏng phải chạy 100% phía trình duyệt; backend thật chạy nơi khác (Phase 2) |
| Worker chỉ mở công khai các path trong regex `PUBLIC` | Thêm path mới vào `PUBLIC` chỉ khi Founder đồng ý; mặc định sau Basic Auth |
| Hạn mức KV Free 1.000 lần ghi/ngày | Upload tăng dần đã có (`kv-upload.mjs`); chia đợt nếu nhiều file đổi |
| Font: thêm font mới làm nặng trang | Giữ Bricolage + Be Vietnam Pro; mọi font mới phải đo dung lượng như Typography Lab |

## 9. Mâu thuẫn cần Founder chốt

1. Kế hoạch triển khai ghi “Không redesign logo và design system”, nhưng tin nhắn của Founder ghi “Logo: ưu tiên phát triển hướng C, tiếp tục tinh chỉnh ở 16/32/64px”. Đề xuất: tinh chỉnh logo C là việc riêng, không chặn Phase 1.
2. “Không tạo V7” (17/12) và “thiết kế lại homepage” (18/12): cần chốt trang chủ mới nằm ở route nào và khi nào thay `/vi`.
3. Kế hoạch đề xuất FastAPI; repo là TypeScript. Xem đề xuất ở `specs/010-ai-chatbot/architecture.md`.
4. “Muse AI”: em chưa xác định được đây là sản phẩm nào (chưa có đường dẫn). Cần Founder gửi link để kiểm tra giấy phép.
