# BIZFORGE AI – KẾ HOẠCH LEAN MVP (v2 – rút ngắn còn 7–10 ngày)

> **Trạng thái:** Founder đã duyệt (2026-12-10): Constitution v1.0.0, bắt đầu WS2 và các việc nghiên cứu/chuẩn bị không bị chặn.
> **Cần Founder xác nhận trước:** mua tên miền, đăng ký dịch vụ trả phí, công bố thông tin doanh nghiệp, deploy production.
> Constitution: `.specify/memory/constitution.md` · Tầm nhìn dài hạn: `docs/planning/00`–`09`.

## 1. Mục tiêu

Bắt đầu tiếp cận khách hàng thật trong **7–10 ngày**, không đánh đổi chất lượng thiết kế, bảo mật và độ chính xác dữ liệu.

## 2. Dependency đã tối ưu (chạy song song tối đa)

```
Ngày:   1    2    3    4    5    6    7    8    9    10
WS2  [website: brand → design system → trang → SEO → v1]
WS1  [tool quét][chạy*][phân tích → chọn phân khúc]
WS3            [mẫu 1 dùng design system WS2][mẫu 2][mẫu 3]
WS4                 [quét sâu theo đợt 20 khách →→→]
WS5                      [báo cáo từng khách ngay khi có dữ liệu →→]
WS6                           [prototype #1][#2][#3][#4][#5]
WS7                           [CRM ✓ ngày 1][sales kit theo từng prototype]
SALES                                        [liên hệ khách đầu tiên ▶]
* cần API key + mạng (blocker B1, B2)
```

- WS3 dùng design system/component của WS2 ngay khi có, không chờ WS2 xong.
- WS4 chạy theo đợt; Founder duyệt khách theo đợt 5 người thay vì chờ đủ 20.
- WS5/WS6/WS7 chạy theo từng khách: khách nào xong báo cáo → làm prototype → có sales kit → Founder liên hệ được ngay.

## 3. Trạng thái workstream

| WS | Mục tiêu | Deliverables | Trạng thái | Blocker | Chi phí thực tế |
|---|---|---|---|---|---|
| WS1 | Chọn phân khúc ưu tiên (doanh nghiệp + creator/cá nhân) bằng dữ liệu | Tool quét `tools/scan`, bảng so sánh, đề xuất | Đang chuẩn bị tool | B1, B2 | 0 |
| WS2 | Website BizForge cao cấp | `apps/website`, brand, pricing config | **v1 xong local — chờ Founder review** (Lighthouse mobile 94 · A11y 100 · SEO 100 khi indexable; Playwright 16/16) | B3 (để deploy production) | 0 |
| WS3 | 2–3 mẫu L1/L2/L3 | `apps/samples` | Chờ phân khúc (WS1) | — | — |
| WS4 | ~100 khách, top 20 có bằng chứng | `data/prospects` | Chờ WS1 | B1, B2 | — |
| WS5 | Báo cáo + 2–3 phương án/khách | báo cáo gửi khách + bản nội bộ | Chờ WS4 | — | — |
| WS6 | 5 prototype có preview | `apps/prototypes` | Chờ WS5 + Founder chọn | B3 (Vercel) | — |
| WS7 | Sales kit + CRM | `crm/BizForge-CRM.xlsx`, mẫu tin nhắn | CRM: **xong v1** | — | 0 |
| — | Nghiên cứu giá & bảo hành VN/JP | `docs/research/pricing-*`, `config/pricing.proposed.json` | **Đang làm** | — | 0 |
| — | Đánh giá OSS/Agent Skills, kiểm tra tên & tên miền | `docs/research/*` | **Đang làm** | Mạng (RDAP/WHOIS) | 0 |
| WS8 | Đánh giá sau ~20 liên hệ | báo cáo | Chưa đến | — | — |
| WS9 | Quản lý khách đã chốt | tab trong CRM | Đã có cấu trúc trong CRM | — | — |

## 4. Blocker và cách rút ngắn

| # | Blocker | Ảnh hưởng | Cách xử lý |
|---|---|---|---|
| B1 | Chưa có Google API key (Places, YouTube) | WS1, WS4 | Founder làm theo `docs/setup/api-setup.md` (~30 phút) |
| B2 | Môi trường cloud giới hạn mạng | WS1, WS4 (audit website) | Chạy tool quét trên máy Founder (ưu tiên, theo Founder) |
| B3 | Chưa có tên miền, Vercel, thông tin pháp nhân/liên hệ | Deploy production WS2, preview WS6 | Founder xác nhận mua; trong lúc chờ: build & kiểm thử local, preview không công khai |
| B4 | Thời gian duyệt của Founder | Toàn bộ luồng | Duyệt theo đợt nhỏ, mục tiêu phản hồi < 24h |

**Nếu B1/B2 trễ:** bắt đầu WS4 với danh sách khách Founder tự tìm/nhập tay (cùng định dạng CRM), chấm điểm và làm báo cáo như bình thường.

## 5. Ngân sách tối đa (Founder có thể điều chỉnh)

| Hạng mục | Trần |
|---|---|
| Chiến dịch quét thăm dò (WS1) | 20 USD API |
| Quét sâu 100 khách (WS4) | 20 USD API |
| Mỗi prototype | 0 USD API; ≤ 1 phiên làm việc Claude; ghi nhận thời gian thực tế |
| Hạ tầng tháng đầu | Vercel Pro ~20 USD + tên miền + email (chờ Founder duyệt) |

Chi phí thực tế được ghi ở tab **Costs** trong CRM.

## 6. Acceptance Criteria (rút gọn)

| WS | Nghiệm thu khi |
|---|---|
| WS1 | ≥ 5 ngành × ≥ 3 khu vực + nhóm cá nhân/creator; mỗi chỉ số có nguồn; đề xuất 1–2 phân khúc kèm lý do; chi phí ghi nhận |
| WS2 | Đủ nội dung yêu cầu; Lighthouse mobile ≥ 90 / SEO ≥ 95 / A11y ≥ 90; responsive; form hoạt động; i18n sẵn sàng (vi; ja/en sau); không có thông tin giả; Founder duyệt |
| WS3 | 2–3 mẫu thể hiện rõ L1/L2/L3, ghi rõ "Concept", đạt ngân sách hiệu năng theo cấp |
| WS4 | Mỗi khách có bằng chứng, nguồn, độ tin cậy, kênh liên hệ kinh doanh; top 20 có lý do |
| WS5 | Báo cáo 1–2 trang; bản gửi khách không lộ chi phí nội bộ/lợi nhuận |
| WS6 | Preview URL, noindex, nhãn "Bản thiết kế đề xuất", Playwright pass, báo giá + phương án nâng cấp |
| WS7 | CRM đủ 14 nhóm dữ liệu, schema migrate được sang PostgreSQL; sales kit theo từng khách |

## 7. Quyết định & giả định

- D1: CRM giai đoạn đầu = Excel/Google Sheets (`crm/`), schema trong `crm/schema.md`.
- D2: Tool quét chạy trên máy Founder; không scrape nền tảng trái điều khoản.
- D3: Website BizForge dùng Next.js static + i18n-ready; giá đọc từ file cấu hình.
- A1: Founder liên hệ khách online; không giới hạn thành phố.
- A2: Giá bán là đề xuất cho đến khi Founder duyệt.
