# BizForge AI

> Trạng thái: **Đang lên kế hoạch — chưa bắt đầu triển khai.**

Định hướng sản phẩm: **AI Business Growth Platform** — nền tảng tự động phát hiện cơ hội kinh doanh, tạo website mẫu cá nhân hóa, hỗ trợ bán hàng và cung cấp dịch vụ chuyển đổi số cho doanh nghiệp.

## Tài liệu kế hoạch (lưu tạm, chờ xem xét)

- [`docs/planning/00-project-proposal-draft.md`](docs/planning/00-project-proposal-draft.md) — Bản đề xuất xây dựng dự án (AIDD + Claude Code + Spec-Kit)
- [`docs/planning/01-master-prompt.md`](docs/planning/01-master-prompt.md) — Master Prompt để khởi động giai đoạn G0 – Product Discovery
- [`docs/planning/02-international-expansion-addendum.md`](docs/planning/02-international-expansion-addendum.md) — Bổ sung: module đa quốc gia, chiến lược 5 giai đoạn, đánh giá tổng thể, hướng khách Nhật/quốc tế
- [`docs/planning/03-expanded-vision-and-requirements.md`](docs/planning/03-expanded-vision-and-requirements.md) — **Bản mở rộng mới nhất (20 mục):** Digital Growth Platform cho doanh nghiệp + creator, Prospect đa loại, Creator Discovery, 3 mô hình kinh doanh, hạ tầng, SEO VN/JP, White Label, yêu cầu phân tích ảnh hưởng
- [`docs/planning/04-seo-aeo-geo-requirements.md`](docs/planning/04-seo-aeo-geo-requirements.md) — Bổ sung SEO, AEO, GEO: AI Search Visibility Monitoring, GEO Scoring, Brand Entity, CMS SEO, dịch vụ SEO/GEO
- [`docs/planning/05-creative-website-engine.md`](docs/planning/05-creative-website-engine.md) — Advanced Creative Website Engine: đánh giá công nghệ 3D/animation/OSS/Agent Skills, Brand DNA, Creative Effects Registry, 3D asset pipeline, Design Quality Gate, 5 PoC
- [`docs/planning/06-performance-first-creative-design.md`](docs/planning/06-performance-first-creative-design.md) — Nguyên tắc Performance-first: 4 cấp độ thiết kế, Performance Budget (Lighthouse/Core Web Vitals), tách Prototype vs Production Scope — **ưu tiên hơn `05` khi mâu thuẫn**
- [`docs/planning/07-solution-recommendation-multi-tier-proposal.md`](docs/planning/07-solution-recommendation-multi-tier-proposal.md) — Solution Recommendation & Multi-tier Proposal: 5 nhóm điểm, 1–3 phương án/khách, Pricing Engine VND/JPY, trang đề xuất cho khách, học từ dữ liệu sales
- [`docs/planning/08-commercial-ownership-deployment-model.md`](docs/planning/08-commercial-ownership-deployment-model.md) — Commercial / Ownership / Deployment Model: A (mua + vận hành), B (thuê), C (mua đứt); MANAGED vs STANDALONE; SLA; vòng đời khách hàng — **thay thế mục 11 của `03` (đổi tên B ↔ C)**
- [`docs/planning/09-customer-subscription-contract-revenue.md`](docs/planning/09-customer-subscription-contract-revenue.md) — Quản lý khách hàng sau bán: gói dịch vụ có phiên bản, hợp đồng (snapshot giá), subscription 1–2–3–5 năm, thanh toán thủ công, doanh thu phân bổ, gia hạn, hỗ trợ, dashboard

## ⭐ Làm trước tiên

- [`docs/planning/11-lean-mvp-plan.md`](docs/planning/11-lean-mvp-plan.md) — **Kế hoạch Lean MVP hiện hành** (9 workstream, ngân sách, công số, nghiệm thu, thông tin cần Founder). Constitution: [`.specify/memory/constitution.md`](.specify/memory/constitution.md)
- [`docs/planning/10-phase-1-action-plan.md`](docs/planning/10-phase-1-action-plan.md) — **Kế hoạch giai đoạn 1 (4–5 tuần), 5 việc:** website BizForge + bảng gói, quét & đánh giá doanh nghiệp, SEO, prototype cho 5 khách, follow-up

## Bước tiếp theo

1. Founder xem lại bản đề xuất.
2. Khởi tạo Spec-Kit (`specify init ... --integration claude`).
3. Chạy Master Prompt kèm các file bổ sung `02` → `09` → dừng tại cổng G0 / báo cáo phân tích ảnh hưởng để Founder duyệt.
