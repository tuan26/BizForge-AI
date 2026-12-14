# Plan 003: V2 Redesign

| Phase | Nội dung | Trạng thái | Đầu ra |
|---|---|---|---|
| 1 Research | Audit V1, 12 tham chiếu, vet 4 skill + 11 thư viện | ✅ | `research/01–03` |
| 2 Exploration | Design System V2, 3 logo, 3 homepage preview chạy được | ✅ | `/vi/v2/{a,b,c}`, `brand/v2/logos` |
| 3 Review | 6 vai trò, review độc lập dựa trên screenshot | ✅ | `research/04-visual-review.md` |
| 4 Founder approval | Founder chọn phương án, logo, font | ⏳ **Chờ** | Quyết định trong `decision-log.md` |
| 5 Implementation | Build toàn bộ V2 theo phương án được chọn | ⛔ Chưa bắt đầu | Thay trang `/vi`, cập nhật test |

## Kiến trúc preview
- Route `app/[lang]/v2/{a,b,c}`. Layout có `robots: noindex`. Class `.v2` cô lập giao diện sáng khỏi V1.
- Component dùng chung trong `components/v2/`:
  - `Frames`, `Concepts` (mockup dựng bằng code, kích thước tính theo `cqi`)
  - `BrandMark`, `PriceExplorer`, `ContactFormV2`, `ConceptStage`, `BeforeAfter`, `MobileMenu`
- Logic nghiệp vụ tái dùng: `config/pricing.ts`, `config/policies.ts`, `actions/contact.ts`. Phần tính giá được tách ra `lib/price-calc.ts`.

## Phase 5 (sau khi được duyệt): phạm vi dự kiến
1. Chuyển phương án được chọn thành trang `/vi`. Bỏ V1 khỏi route chính, giữ lịch sử trong git.
2. Thêm FAQ, bảo hành đầy đủ, JSON-LD (tái dùng từ V1), favicon từ logo đã chọn.
3. Chuyển menu mobile, tab và FAQ sang Radix/shadcn nếu cần accessibility nâng cao.
4. Cập nhật `tests/site.mjs` cho V2; chạy `tests/v2-visual.mjs` làm visual regression; đo Lighthouse.
5. Vẽ tinh logo đã chọn (kerning, tối ưu cho 16px, bộ asset OG/social).
