# Visual Quality Gate (áp dụng cho BizForge và mọi website khách hàng)

Kết quả test pass hay Lighthouse cao **không** phải là bằng chứng giao diện đẹp. Một trang chỉ được nghiệm thu khi qua đủ 4 lớp sau.

## Lớp 1: Kỹ thuật (tự động)
- Playwright chụp 375/390/768/1024/1440/1920px, không overflow ngang, không lỗi console, đúng meta robots (`tests/v2-visual.mjs`).
- Lighthouse mobile: Performance ≥ 90, A11y ≥ 90, SEO ≥ 95 (khi indexable), CLS ≤ 0.1.

## Lớp 2: Anti-AI checklist
- Đối chiếu 15 mục trong `anti-ai-design-guidelines.md` trên screenshot.

## Lớp 3: Review độc lập theo vai trò (dựa trên screenshot)
- Senior UI Designer, Art Director, UX Researcher, Frontend Engineer, Conversion Specialist, Japanese Market Reviewer (khi có thị trường Nhật).
- Mỗi vấn đề ghi rõ: vị trí, lý do, cách sửa. Mọi điểm ≥ 8 phải có bằng chứng nhìn thấy được.
- Rubric (1–10):
  - Art direction
  - Typography
  - Color harmony
  - Visual hierarchy
  - Whitespace
  - Grid consistency
  - Brand identity
  - Image quality
  - Originality
  - Mobile UX
  - Professional appearance
  - Conversion clarity
  - Motion quality
  - Perceived performance

## Lớp 4: Founder hoặc khách hàng nghiệm thu
- Mục tiêu nội bộ là 9/10. **Quyết định thẩm mỹ cuối cùng thuộc Founder** (hoặc khách hàng, với website khách).

## Quy trình thiết kế tái sử dụng cho website khách hàng
1. Audit hiện trạng và nghiên cứu ít nhất 10 tham chiếu cùng ngành.
2. Design tokens và Anti-AI checklist.
3. 2–3 phương án thật sự khác nhau, chạy được, có screenshot desktop và mobile.
4. Review độc lập (Lớp 3).
5. Khách chọn.
6. Triển khai.
7. Quality Gate đủ 4 lớp.
