# V5 · Design system

Tokens nằm trong `apps/website/src/app/globals.css`, khối `.v5`. Font khai báo ở `src/components/v5/fonts.ts`.

## Typography

| Vai trò | Font | Cỡ | Ghi chú |
|---|---|---|---|
| Display (h1, h2, tên mẫu, wordmark) | Bricolage Grotesque, trục opsz 96 (`.fd`) | h1 `clamp(2.9rem, 8.4vw, 8rem)`, h2 `clamp(2.4rem, 5.2vw, 5rem)` | Có tiếng Việt. Tracking -0.045 đến -0.05em, line-height 0.9–0.96 |
| Display hẹp (chỉ Hero B) | Bricolage, trục wdth 75 (`.fd-x`) | đến 13rem | Không tải trước, không tải trên trang chủ |
| Nội dung | Inter Tight | 15–18px, line-height 1.6 | Chữ phụ tối thiểu 14px |
| Số | `font-variant-numeric: tabular-nums` (`.tnum`) | | Giá, mã mẫu, số bước |
| Tiếng Nhật (mẫu TSUGU) | Shippori Mincho B1, Zen Kaku Gothic New | | Dùng trong mẫu. Trang chủ chưa có bản tiếng Nhật (site chỉ có `vi`) |

## Màu

| Token | Giá trị | Dùng cho | Tương phản |
|---|---|---|---|
| `--ink` | #0E0E0C | Chữ chính, nền tối | 19.6:1 trên trắng |
| `--ink-2` | #3A3A36 | Chữ phụ | 11:1 |
| `--muted` | #5E5E58 | Chú thích | 6.5:1 |
| `--or` | #FF5B1F | Nền nút CTA, chip đang chọn, nhấn | Chữ ink trên cam 6.2:1. Không dùng cam cho chữ nhỏ trên nền trắng |
| `--or-ink` | #CF3E08 | Chữ/link màu cam trên nền trắng | 4.8:1 |
| `--line` / `--line-2` | #E4E3DD / #CFCEC7 | Đường kẻ | |
| `--paper-2` / `--stage` | #F4F3EF / #EDECE7 | Nền section phụ, nền trình diễn | |

Có kiểm tra bằng axe-core (WCAG 2.1 AA): 0 lỗi tương phản trên V5.

## Lưới và khoảng cách

- Khung tối đa 1480px. Lề 20px (mobile) / 40px (≥768px). Lưới 12 cột từ 1024px.
- Khoảng cách section: 96px (mobile) / 128px (≥768px).
- Showroom dùng nhịp 12 cột: 7+5 → 4+4+4 → 5+7 → 4+4+4… Hàng cuối thiếu sẽ tự giãn, không để mẫu đứng lẻ.

## Nút và trạng thái

- Nút chính: nền `--or`, chữ ink, cao ≥ 48px, bo tròn hoàn toàn. Hover dùng `--or-hover`.
- Nút phụ: viền `--line-2`. Hover nền `--paper-2`.
- Chip chọn dùng `aria-pressed`. Trạng thái chọn dùng nền cam (trên nền tối) hoặc nền ink (trên nền sáng).
- Focus: viền 2px `--or-ink`, cách 3px. Có link "Bỏ qua menu" cho bàn phím.
- Vùng bấm tối thiểu 44×44px.

## Chuyển động

| Token | Giá trị |
|---|---|
| `--ease-out` | cubic-bezier(.16,1,.3,1): mọi chuyển cảnh vào |
| `--ease-io` | cubic-bezier(.65,0,.35,1) |
| `--t-fast` / `--t-med` / `--t-slow` | 160 / 420 / 900 ms |
| Lò xo carousel | stiffness 70, damping 18 |

Quy tắc chuyển động:
- Mỗi trang chỉ một khoảnh khắc chuyển động lớn: chữ h1 trồi lên rồi vòng mẫu xoay.
- Các chỗ khác chỉ chuyển cảnh khi người dùng thao tác.
- Với `prefers-reduced-motion`: không tự chạy carousel, không có animation lặp vô hạn, chuyển cảnh tức thời. Đã có test kiểm tra.

## Breakpoint

360 · 390 · 768 · 1024 (lg, lưới 12 cột, menu đầy đủ) · 1280 · 1440 · 1920. Dưới 1024px dùng menu toàn màn hình.

## Tránh

Gradient trang trí, glassmorphism, thẻ bo góc lồng nhau, chữ nghiêng đơn lẻ làm điểm nhấn, nhãn viết hoa toàn bộ, mũi tên dạng ký tự (dùng SVG).
