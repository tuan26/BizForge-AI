# Feature Specification: BizForge Website (WS2)

**Feature Branch**: `claude/tender-wozniak-9an7j7` · **Created**: 2026-12-10 · **Status**: In progress (Founder approved start)
**Input**: Founder request 2026-12-10 — official BizForge website showcasing premium design capability (docs/planning/11, section WS2).

## User Scenarios & Testing

### US1 – Chủ doanh nghiệp/creator đánh giá BizForge (P1)
Khách nhận tin nhắn của Founder, mở website, trong < 1 phút hiểu BizForge làm gì, thấy chất lượng thiết kế, xem portfolio và giá.
**Independent test**: mở trang chủ trên mobile 4G giả lập → thấy giá trị cốt lõi, portfolio, bảng giá, nút liên hệ trong ≤ 3 lần cuộn.
1. **Given** khách mở trang chủ trên điện thoại, **When** trang tải, **Then** nội dung chính hiển thị (LCP ≤ 2,5 s) và đọc được không cần JS.
2. **Given** khách xem bảng giá, **When** chọn mô hình A/B/C và thời hạn 1–2–3–5 năm, **Then** thấy giá tương ứng và quyền sở hữu/trách nhiệm rõ ràng.

### US2 – Khách đăng ký nhận tư vấn/prototype (P1)
1. **Given** khách điền form hợp lệ, **When** gửi, **Then** nhận xác nhận; dữ liệu chuyển tới đích cấu hình (webhook) hoặc khách được hướng dẫn liên hệ trực tiếp nếu chưa cấu hình.
2. **Given** dữ liệu sai (thiếu tên/kênh liên hệ), **When** gửi, **Then** báo lỗi rõ ràng, không mất dữ liệu đã nhập.

### US3 – So sánh cấp độ thiết kế & trải nghiệm portfolio (P2)
Khách thấy khác biệt Starter/L1/L2/L3/L4 bằng ví dụ trực quan và mở được website mẫu (ghi rõ "Concept").

### US4 – Công cụ tìm kiếm/AI hiểu đúng BizForge (P2)
Trang có metadata, JSON-LD Organization/Service/FAQ, sitemap, robots, canonical, hreflang-ready.

### Edge Cases
- Thiết bị yếu / bật reduced-motion → tắt animation nặng, 3D thay bằng ảnh tĩnh.
- Giá chưa được Founder duyệt → hiển thị nhãn "Giá tham khảo – đang cập nhật" thay vì số chưa duyệt.
- Thông tin pháp nhân/liên hệ chưa có → không hiển thị thông tin giả; ẩn mục hoặc ghi "Đang cập nhật".

## Requirements

- **FR-001** Trang chủ gồm: hero, giới thiệu BizForge, dịch vụ, cấp độ thiết kế, portfolio, bảng giá, mô hình thương mại A/B/C, gói vận hành 1–2–3–5 năm, quy trình, bảo hành & bảo trì, FAQ, form tư vấn, liên hệ.
- **FR-002** Giá, gói, chính sách bảo hành/bảo trì, thông tin liên hệ đọc từ file cấu hình; không hard-code trong component.
- **FR-003** Định tuyến theo ngôn ngữ `/vi` (mặc định); cấu trúc sẵn cho `ja`, `en`; toàn bộ chuỗi giao diện nằm trong dictionary.
- **FR-004** Animation có mục đích, tôn trọng `prefers-reduced-motion`; tối đa 1 điểm 3D có fallback tĩnh.
- **FR-005** Form tư vấn có kiểm tra dữ liệu phía server, chống spam cơ bản (honeypot), gửi tới `CONTACT_WEBHOOK_URL` nếu cấu hình.
- **FR-006** SEO/AEO/GEO: metadata theo trang, JSON-LD, sitemap.xml, robots.txt, canonical, nội dung chính render server-side.
- **FR-007** Không có review, khách hàng, thành tích, case study giả; mẫu ghi rõ "Concept/Demo"; không cam kết Top Google/AI.

## Success Criteria
- **SC-001** Lighthouse mobile: Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 90, Best Practices ≥ 90.
- **SC-002** LCP ≤ 2,5 s, CLS ≤ 0,1 (lab), không lỗi console.
- **SC-003** Playwright: các section FR-001 hiển thị ở 375px, 768px, 1440px; form hợp lệ/không hợp lệ hoạt động đúng.
- **SC-004** Founder duyệt thiết kế (bản bằng chứng: ảnh chụp desktop/mobile).

## Assumptions
- Thương hiệu tạm: BizForge AI; logo/màu theo `brand/` (chờ Founder chọn phương án).
- Giá lấy từ đề xuất nghiên cứu (`apps/website/src/content/pricing.json` (approved=false)) cho đến khi Founder duyệt.
- Deploy production chờ Founder xác nhận tên miền + Vercel.
