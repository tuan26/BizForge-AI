# Design System V2: Premium Light Creative Studio

> Nguồn sự thật cho code là `apps/website/src/app/globals.css` (khối `@theme`, phần "Design System V2"). File này giải thích **lý do** đằng sau các token. Token dùng chung cho cả 3 phương án; mỗi phương án chỉ khác font chữ và bố cục.

## 1. Màu (đã kiểm tra WCAG trên nền trắng)
| Token | Hex | Vai trò | Tương phản |
|---|---|---|---|
| `paper` | #FFFFFF | Nền chính | — |
| `paper-2` | #F8FAFC | Nền phụ, khối liên hệ | — |
| `cloud` | #F1F5F9 | Bề mặt nhẹ, segmented control | — |
| `line` / `line-strong` | #E2E8F0 / #CBD5E1 | Đường kẻ, viền input | — |
| `ink` | #111827 | Chữ chính, nút chính | 17.7:1 |
| `ink-2` | #334155 | Chữ thân phụ | 10.4:1 |
| `muted` | #64748B | Chữ phụ trên `paper`/`paper-2` | 4.76 / 4.55 ✅ |
| `muted-strong` | #475569 | Chữ phụ trên `cloud` (muted chỉ đạt 4.34 ❌) | 6.9 ✅ |
| `accent` | #F97316 | **Chỉ cho đồ họa**: chấm, đuôi sóc, gạch chân | 2.8 ❌ với chữ |
| `accent-ink` | #C2410C | Chữ, link, nút cam trên nền trắng | 5.18 ✅ (chữ trắng trên nền này cũng 5.18) |
| `accent-deep` / `accent-wash` | #9A3412 / #FFF7ED | Hover, nền ghi chú | 7.3 ✅ |

**Quy tắc:**
- Cam chiếm dưới 5% diện tích. Không dùng cam làm nền của section.
- Không gradient trong giao diện BizForge. Gradient nhẹ chỉ được phép bên trong mockup website khách (ví dụ hiệu ứng kính chai mỹ phẩm).

## 2. Typography
| Phương án | Font | Lý do | Tiếng Việt |
|---|---|---|---|
| A | Geist (một họ) | Chính xác, trung tính, gần ngôn ngữ của Linear/Vercel | ✅ subset vietnamese |
| B | Bricolage Grotesque (display, trục opsz/wdth) + Be Vietnam Pro (text) | Sans có cá tính để dàn trang kiểu editorial; Be Vietnam Pro do người Việt thiết kế | ✅ |
| C | Mona Sans (trục wdth) | Bản rộng tạo cảm giác "studio, công cụ" | ✅ |

Đã loại:
- Manrope, Plus Jakarta Sans, Inter: đều hỗ trợ tiếng Việt, nhưng gần như là lựa chọn mặc định nên không tạo được nhận diện.
- Instrument Sans, Sora, Figtree: không có subset tiếng Việt.

Cách dùng chữ:
- Thang chữ: H1 dùng `clamp(2.1rem, 5.4vw, 4.4rem)`, tối đa ~70px. Đã bỏ kiểu "chữ khổng lồ" của V1. H2 khoảng 30–54px, thân bài 15–19px, độ dài dòng ≤ 60ch.
- Không chữ IN HOA giãn ký tự, không eyebrow, không đổi màu hay in nghiêng một từ trong tiêu đề, không dùng mono làm "trang phục kỹ thuật".
- Tiếng Nhật (`/ja` sau này): thêm Noto Sans JP làm font CJK, với line-height 1.8 cho thân bài.

## 3. Spacing, grid, breakpoints
- `--spacing-section: clamp(5rem, 10vw, 9rem)`, `--spacing-gutter: clamp(1.25rem, 4vw, 3rem)`.
- Grid 12 cột. Container: A 1200px, B 1320px, C 1240px.
- Breakpoints dùng mặc định của Tailwind (640/768/1024/1280/1536) và thêm `3xl` = 1920px.
- Mọi phương án được kiểm tra ở 375, 390, 768, 1024, 1440 và 1920px.

## 4. Radius, shadow
- Radius: `frame` 14px (cửa sổ trình duyệt), `device` 34px (điện thoại), `control` 10px (input, nút vuông). Pill chỉ dùng cho CTA ở phương án A/B và cho nhãn Concept.
- Shadow: chỉ 3 mức (`hair`, `float`, `device`), đều có offset và blur mềm. Không dùng glow màu.

## 5. Motion
- Mỗi phương án chỉ có **một khoảnh khắc chuyển động**:
  - A: mockup trồi lên một lần khi tải trang (`v2-rise`, 900ms, ease-out-expo).
  - B: không có hiệu ứng tự chạy.
  - C: hiệu ứng wipe khi người dùng đổi mẫu, và nghiêng ≤ 5° theo chuột (chỉ với chuột thật).
- Thời lượng: fast 160ms, base 280ms, slow 560ms.
- Khi bật `prefers-reduced-motion`, mọi animation bị tắt (dùng kill switch có sẵn từ V1).
- Không dùng GSAP hay Lenis: chưa có nhu cầu nào mà CSS và React state không làm được.

## 6. Component states
| Thành phần | Trạng thái |
|---|---|
| Nút | default, hover (đậm hơn), focus-visible (viền `accent-ink` 2px, offset 3px), disabled (60%), pending ("Đang gửi…") |
| Input | default `line-strong`, focus viền `accent-ink` + ring cam 15%, invalid viền đỏ + thông báo ngay dưới ô, nói rõ cách sửa |
| Chọn mô hình / thời hạn | `role=radio` + `aria-checked` |
| Tab mẫu (C) | `role=tab` + `aria-selected` |
| Mockup | `aria-hidden` kèm `aria-label` mô tả; thanh trượt so sánh là `input range` có label |
