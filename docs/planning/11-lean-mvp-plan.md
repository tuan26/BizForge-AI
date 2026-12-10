# BIZFORGE AI – KẾ HOẠCH LEAN MVP (TRIỂN KHAI NHANH)

> **Trạng thái:** Đề xuất — chờ Founder thống nhất.
> **Ngày:** 2026-12-10
> **Thay thế:** `10-phase-1-action-plan.md` (giữ để tham chiếu). Constitution: `.specify/memory/constitution.md`.

## 1. Hiện trạng repository

- Chỉ có tài liệu kế hoạch (`docs/planning/00`–`10`) và Spec-Kit vừa khởi tạo (`.specify/`, `.claude/skills/speckit-*`). Chưa có code.
- Môi trường cloud hiện tại **giới hạn mạng**: chỉ cho phép package registry. Các host Google API, Vercel và **website doanh nghiệp bất kỳ** (cần cho audit) đang bị chặn → cần mở mạng trước WS1/WS4 (xem mục 6).

## 2. Workstream (WS) và Spec-Kit feature

| WS | Spec-Kit feature | Nội dung | Phụ thuộc | Công số (ước tính) |
|---|---|---|---|---|
| WS1 | `001-market-scan` | Quét thăm dò nhiều ngành × khu vực VN, cả doanh nghiệp và cá nhân/creator; đề xuất phân khúc ưu tiên | API key + mở mạng | 2–3 ngày |
| WS2 | `002-bizforge-website` | Website BizForge cao cấp, đa ngôn ngữ sẵn sàng (vi), đủ 11 mục Founder yêu cầu | Thông tin Founder (mục 5) | 5–7 ngày |
| WS3 | `003-sample-websites` | 2–3 website mẫu L1 / L2 / L3 cho phân khúc đã chọn, component tái sử dụng | WS1 (phân khúc), WS2 (design system) | 4–6 ngày |
| WS4 | `004-deep-scan` | Quét sâu ~100 khách, chấm điểm, chọn top 20 có bằng chứng | WS1 (tái dùng script) | 1–2 ngày |
| WS5 | `005-customer-report` | Báo cáo khách (bản gửi khách + bản nội bộ có chi phí/lợi nhuận), 2–3 phương án | WS4 | 2 ngày |
| WS6 | `006-prototypes` | Prototype cho 5 khách Founder chọn, preview Vercel, kiểm thử, báo giá | WS3, WS5, Founder duyệt | 5–8 ngày |
| WS7 | `007-sales-kit-crm` | Tin nhắn, kịch bản gọi, lịch follow-up; CRM đơn giản + tab quản lý khách đã chốt | WS5 | 1–2 ngày |
| WS8 | (báo cáo) | Phân tích sau ~20 lần liên hệ | Founder liên hệ khách | 0,5 ngày |
| WS9 | (mở rộng WS7) | Quản lý khách đã chốt tối thiểu | Khách đầu tiên | 0,5–1 ngày |

**Song song:** WS1 ∥ WS2 → WS3 ∥ WS4 → WS5 → *Founder duyệt top 20* → WS6 ∥ WS7 → Founder đi bán → WS8.
**Mốc dự kiến:** sẵn sàng liên hệ khách đầu tiên sau **~3–4 tuần**.

## 3. Phương án kỹ thuật (tối giản)

- **Monorepo đơn giản:** `apps/website` (BizForge), `apps/samples`, `apps/prototypes`, `packages/ui` (design system + creative effects tái sử dụng), `tools/scan` (quét & chấm điểm), `data/` (kết quả quét, không chứa secret).
- **Website:** Next.js (static/SSG) + TypeScript, i18n-ready (vi; ja/en sau), nội dung & giá ở file cấu hình. Animation: CSS + Motion/GSAP; 3D chỉ ở mẫu L3. Kiểm thử Playwright + Lighthouse.
- **Quét:** script tái sử dụng (cấu hình ngành/khu vực/ngân sách), xuất CSV/JSON. Nguồn: Google Places API (doanh nghiệp), YouTube Data API + tìm kiếm web được phép (creator), kiểm tra website bằng Playwright/Lighthouse. Không scrape TikTok/Instagram/Facebook trái điều khoản — creator trên các nền tảng này được ghi nhận qua thông tin công khai tìm thấy và Founder xác minh.
- **CRM (Lean):** Google Sheet/Excel mẫu có cột chuẩn hóa + tab khách đã chốt (WS9); schema ghi trong repo để chuyển sang database khi có >20 khách. Không viết app CRM lúc này.
- **CMS demo dùng chung:** 1 instance CMS headless có gói miễn phí hoặc tự host nhẹ, chỉ để khách trải nghiệm — chọn ở WS6 sau khi so sánh.
- **Chấm điểm:** rule-based + AI giải thích, trọng số trong file cấu hình.

## 4. Ngân sách dự kiến (cần kiểm tra bảng giá hiện hành trước khi chi)

| Hạng mục | Ước tính | Ghi chú |
|---|---|---|
| Google Places API | 0 – 50 USD | Có hạn mức miễn phí hàng tháng; đặt budget cap |
| YouTube Data API | 0 | Quota miễn phí hàng ngày |
| Search API (creator) | 0 – 20 USD | Chọn nhà cung cấp được phép |
| Vercel | 20 USD/tháng | **Gói Hobby không cho dùng thương mại** → cần Pro |
| Tên miền | ~0,3 – 1 triệu VND/năm | .vn hoặc .com |
| Email theo tên miền | 0 – 7 USD/tháng | Gói miễn phí hoặc Google Workspace |
| CMS demo | 0 – 15 USD/tháng | Ưu tiên gói miễn phí |
| AI phân tích/tạo nội dung | Token Claude của Founder | Không cần API riêng ở giai đoạn này |
| **Tổng tháng đầu** | **~1 – 3 triệu VND** + token Claude | |

## 5. Thông tin cần Founder cung cấp

| # | Thông tin | Cần cho | Ghi chú |
|---|---|---|---|
| 1 | Đồng ý mở mạng môi trường cloud (mục 6) | WS1, WS4, WS6 | Mình sẽ gửi yêu cầu, bạn bấm duyệt |
| 2 | Google Cloud: bật Places API + YouTube Data API, tạo API key, đặt budget cap | WS1, WS4 | Nhập key qua form bảo mật, **không dán vào chat** |
| 3 | Tên thương hiệu chính thức "BizForge"? Tên miền mong muốn; có logo chưa (hoặc để mình thiết kế wordmark) | WS2 | |
| 4 | Liên hệ: Zalo, điện thoại, email; địa chỉ kinh doanh (nếu có) | WS2 | |
| 5 | Hình thức pháp lý (hộ KD/công ty), mã số thuế — hiển thị trên website, xuất hóa đơn | WS2, WS9 | |
| 6 | Giá: tự đưa ra, **hoặc** để mình khảo sát giá thị trường và đề xuất để bạn duyệt | WS2, WS5 | Khuyến nghị: để mình đề xuất |
| 7 | Bảo hành/bảo trì: thời gian bảo hành, giờ hỗ trợ — hoặc dùng mặc định mình đề xuất | WS2 | |
| 8 | Ảnh/giới thiệu Founder, hoặc website chỉ nói về thương hiệu | WS2 | |
| 9 | Tài khoản Vercel (Pro) + token deploy | WS2, WS3, WS6 | Qua form bảo mật |

## 6. Mạng cho môi trường cloud

- WS1/WS4 cần gọi Google API và **truy cập website doanh nghiệp bất kỳ** để audit → danh sách host cố định không đủ; cần một môi trường riêng có mạng rộng hơn (đổi trong Settings) hoặc chạy phần audit trên máy của Founder.
- WS2 (dựng website) làm được ngay trong môi trường hiện tại; deploy cần thêm host Vercel.

## 7. Tiêu chí nghiệm thu

| WS | Nghiệm thu khi |
|---|---|
| WS1 | Bảng so sánh ≥ 5 ngành × ≥ 3 khu vực + nhóm cá nhân/creator, mỗi chỉ số có nguồn; đề xuất 1–2 phân khúc kèm lý do; chi phí API thực tế ghi nhận; Founder duyệt |
| WS2 | Đủ 11 mục nội dung; Lighthouse mobile ≥ 90 / SEO ≥ 95 / A11y ≥ 90; responsive 3 kích thước; form đăng ký hoạt động; i18n sẵn sàng; không có cam kết sai sự thật; Founder duyệt thiết kế |
| WS3 | 2–3 mẫu thể hiện rõ khác biệt L1/L2/L3, deploy xem được, đạt ngân sách hiệu năng theo cấp, component nằm trong `packages/ui` |
| WS4 | ~100 khách có bằng chứng, nguồn, độ tin cậy, kênh liên hệ kinh doanh; top 20 có lý do; Founder duyệt |
| WS5 | Báo cáo khách 1–2 trang, 2–3 phương án; bản nội bộ có công số, chi phí, lợi nhuận; bản gửi khách không lộ chi phí nội bộ |
| WS6 | 5 prototype có URL preview, noindex, nhãn "Bản thiết kế đề xuất", kiểm thử Playwright pass, báo giá kèm phương án nâng cấp; Founder duyệt |
| WS7 | Sales kit cho 20 khách; CRM mẫu đủ 11 cột Founder yêu cầu; lịch nhắc Founder |
| WS8 | Báo cáo 10 chỉ số + đề xuất điều chỉnh |
| WS9 | Tab khách đã chốt đủ 14 trường Founder yêu cầu |

## 8. Bắt đầu ngay (không cần chờ)

- WS2: chạy `/speckit-specify` → plan → tasks cho website, nghiên cứu & kiểm tra thư viện, dựng design system và khung website với nội dung/giá là cấu hình (giá tạm để trống chờ duyệt).
- WS1: viết spec và script quét (chạy thử khi có API key + mạng).
