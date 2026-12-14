# Spec 003: BizForge Website V2 (Premium UI/UX Redesign)

**Trạng thái:** Phase 1–3 xong. **Chờ Founder chọn phương án (Phase 4, gate G-V2).** Phase 5 chưa bắt đầu.
**Nguồn:** brief "Premium UI/UX Redesign V2" của Founder (2026-12-14). V1 (spec 002) không được duyệt về thẩm mỹ; giữ lại logic nghiệp vụ.

## User stories
- **US1:** Chủ spa mở trang trên điện thoại. Trong 5 giây họ hiểu BizForge làm website, thấy được một website mẫu đẹp, biết điểm khác biệt (xem bản mẫu trước khi trả tiền) và thấy nút nhận thiết kế mẫu.
- **US2:** Khách so sánh 3 mô hình sở hữu × 1/2/3/5 năm × 5 cấp thiết kế mà không cần hỏi.
- **US3:** Khách gửi yêu cầu bằng form 3 trường.
- **US4:** Founder chọn 1 trong 3 phương án dựa trên screenshot, review và ước lượng công.

## Functional requirements
- **FR-V2-01:** Giao diện sáng mặc định, token theo `design-system-v2.md`.
- **FR-V2-02:** Hero có mockup website (desktop và mobile) ngay viewport đầu.
- **FR-V2-03:** Portfolio đặt ở vị trí thứ 2, chỉ dùng concept dựng bằng code, có nhãn Concept.
- **FR-V2-04:** Bảng giá dùng `config/pricing.ts` và `lib/price-calc.ts`. **Không đổi giá, quyền lợi hay chính sách.**
- **FR-V2-05:** Quy trình 6 bước theo brief.
- **FR-V2-06:** Form tái dùng Server Action `submitContact`.
- **FR-V2-07:** Preview luôn noindex.

## Success criteria
- **SC-V2-01 Visual Quality Gate:** mục tiêu 9/10 theo rubric nội bộ; Founder là người nghiệm thu cuối cùng.
- **SC-V2-02:** Không overflow ở 6 breakpoint.
- **SC-V2-03:** Lighthouse mobile Performance ≥ 90, A11y ≥ 90, SEO ≥ 95 (khi indexable), CLS ≤ 0.1.
- **SC-V2-04:** Không còn dấu hiệu nào trong `anti-ai-design-guidelines.md`.
