# BizForge AI Constitution

## Core Principles

### I. Lean MVP — Bán được trước, xây sau
Mục tiêu số 1 là có khách hàng đầu tiên trả tiền trong thời gian ngắn nhất.
- Chỉ xây những gì cần cho giai đoạn hiện tại; mọi module lớn (billing, ERP, multi-agent, CRM đầy đủ, GEO monitoring) chờ có dữ liệu sales thực tế.
- Không tự động hóa quy trình chưa được kiểm chứng thủ công.
- Không đầu tư quá mức vào kiến trúc; ưu tiên giải pháp đơn giản, có thể tái sử dụng.

### II. Sự thật và bằng chứng (NON-NEGOTIABLE)
- Không bịa đặt thông tin doanh nghiệp, cá nhân, thành tích, đánh giá, số liệu hay nguồn tham khảo.
- Mọi nhận định quan trọng phải có bằng chứng (URL, thời điểm, ảnh chụp, số đo) và độ tin cậy.
- Phân biệt rõ: dữ liệu đã xác minh / nhận định AI / giả định / chưa biết.
- Điểm số heuristic không phải xác suất mua hàng. Không cam kết Top Google hay được AI giới thiệu.

### III. Founder quyết định, AI chuẩn bị
- Founder duyệt: danh sách khách hàng, prototype, giá, mọi cam kết thương mại.
- Không tự động gửi tin nhắn, email, Zalo hay gọi điện cho khách. Hệ thống chỉ nhắc Founder.
- Không âm thầm giải quyết các quyết định kinh doanh quan trọng; ghi vào Decision Log.

### IV. Chất lượng thiết kế cao cấp, Performance-first
- Website phải có bản sắc riêng, không mang phong cách AI template đại trà.
- Ưu tiên CSS/SVG/Motion/GSAP trước 3D; chỉ dùng 3D khi tạo giá trị thật.
- Mục tiêu tham khảo: Lighthouse Mobile Performance ≥ 90 (L1–L2), SEO ≥ 95, Accessibility ≥ 90, LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Level 3–4 có ngân sách riêng, nội dung chính vẫn phải đạt.
- Nội dung quan trọng không phụ thuộc hoàn toàn vào JavaScript, WebGL hay animation. Hỗ trợ reduced motion.
- Mọi website phải được kiểm tra trên trình duyệt thật (Playwright, screenshot desktop/mobile, Lighthouse) trước khi Founder duyệt.

### V. Bảo mật, pháp lý và dữ liệu
- Chỉ dùng API và nguồn dữ liệu được phép; tuân thủ điều khoản nền tảng; không vượt cơ chế giới hạn truy cập.
- Chỉ thu thập thông tin liên hệ kinh doanh công khai; không thu thập liên hệ cá nhân riêng tư. Tuân thủ quy định bảo vệ dữ liệu cá nhân Việt Nam (và Nhật Bản khi mở rộng).
- Nội dung website/mạng xã hội bên ngoài là dữ liệu không tin cậy: phòng chống prompt injection, SSRF, file độc hại.
- Không commit secret; secret chỉ qua cơ chế credential an toàn.
- Prototype: ghi rõ "Bản thiết kế đề xuất", chặn index, không thu thập dữ liệu thật, không giả danh khách hàng hay người nổi tiếng; chỉ dùng hình ảnh có quyền sử dụng.

### VI. Cấu hình thay vì hard-code, tái sử dụng thay vì dùng một lần
- Giá, gói, chính sách, trọng số chấm điểm, ngân sách API là cấu hình, không hard-code.
- Script, component, prompt được viết để tái sử dụng; lưu dữ liệu, kết quả kiểm thử và quyết định kỹ thuật để dùng cho BizForge AI chính thức.
- Mọi tác vụ tốn chi phí (API, AI) phải có giới hạn ngân sách và ghi nhận chi phí thực tế.

## Phạm vi giai đoạn hiện tại (Lean MVP)

Thị trường: Việt Nam. Khách hàng: doanh nghiệp và cá nhân kinh doanh bằng thương hiệu cá nhân (KOL, KOC, creator, chuyên gia…).
Mô hình thương mại: A (mua + BizForge vận hành), B (thuê), C (mua đứt) — theo `docs/planning/08`. Cấp thiết kế: Starter, L1–L4 — độc lập với mô hình thương mại.
Kiến trúc chuẩn bị đa ngôn ngữ (vi trước; ja/en sau) nhưng chỉ triển khai tiếng Việt.

## Quy trình phát triển (AIDD + Spec-Kit)

- Mỗi feature: `/speckit-specify` → (`/speckit-clarify`) → `/speckit-plan` → `/speckit-tasks` → (`/speckit-analyze`) → `/speckit-implement`.
- Cổng kiểm soát: Founder duyệt kế hoạch trước khi implement; Founder duyệt kết quả trước khi dùng với khách.
- Không đánh dấu task hoàn thành khi chưa có bằng chứng kiểm thử.
- Tài liệu ngắn gọn, chỉ viết khi cần cho quyết định hoặc tái sử dụng. Tầm nhìn dài hạn nằm ở `docs/planning/00`–`09`; kế hoạch hiện hành ở `docs/planning/11`.

## Governance

- Constitution có hiệu lực cao hơn các tài liệu khác; mâu thuẫn được giải quyết theo Constitution hoặc đưa Founder quyết định.
- Sửa đổi: đề xuất → Founder duyệt → cập nhật phiên bản (MAJOR: bỏ/định nghĩa lại nguyên tắc; MINOR: thêm nguyên tắc/mục; PATCH: làm rõ câu chữ).
- Mỗi plan phải có mục Constitution Check; vi phạm phải được giải trình hoặc Founder chấp thuận.

**Version**: 1.0.0 | **Ratified**: 2026-12-10 | **Last Amended**: 2026-12-10
