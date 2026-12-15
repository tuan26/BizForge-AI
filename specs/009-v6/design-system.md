# BizForge V6 · Hệ thống thiết kế

Áp dụng cho `/vi/v6`. Code: `apps/website/src/components/v6/site/`, CSS: khối `.v6` trong `globals.css`.

## Nguyên tắc 70/30

- **Swiss (70%)**: điều hướng, Showroom, dịch vụ, quy trình, bảng giá, form, lưới, khoảng cách, thứ bậc thông tin. Lưới 12 cột, nhãn mục "(0n) Tên" ở cột trái, nội dung từ cột 4. Đường kẻ mảnh thay cho khung và bóng.
- **Expressive (30%)**: Hero, đuôi sóc, sân khấu mẫu chạy thật, minh hoạ trong Quy trình, chuyển động nhỏ. Không dùng ở bảng giá hay form.

## Màu

| Token | Giá trị | Dùng cho |
|---|---|---|
| `--ink` | #0E0E0C | Chữ chính, nút đen |
| `--ink-2` | #3A3A36 | Chữ phụ |
| `--muted` | #5E5E58 | Chú thích (≥ 4,5:1 trên trắng) |
| `--or` | #FF5B1F | Nút chính, swash, đuôi sóc. Chữ trên nền cam luôn là `--ink` |
| `--or-ink` | #CF3E08 | Chữ cam trên nền sáng |
| `--paper-2` | #F7F7F5 | Nền phụ |
| `--line` / `--line-2` | #E8E7E2 / #D4D3CD | Đường kẻ |
| Số lớn không chọn | #8F8E87 | Chỉ dùng cho số ≥ 64 px (chữ lớn, 3,29:1) |

Nền tối chỉ ở mục Tư vấn mẫu. Không gradient. Mẫu trong Showroom được dùng màu riêng.

## Chữ

| Lớp | Font | Weight | Cỡ | Line-height | Tracking | opsz |
|---|---|---|---|---|---|---|
| `.h-hero` | Bricolage | 440 (dòng hai 300 + 520) | clamp(40px, 6.2vw, 88px) | 1,06 | −0,02em | 60 |
| `.h-sec` | Bricolage | 440 (vế sau 300) | clamp(31px, 4vw, 56px) | 1,1 | −0,015em | 48 |
| `.h-sub` | Bricolage | 500 | clamp(21px, 1.9vw, 28px) | 1,25 | −0,012em | 32 |
| `.h-card` | Bricolage | 500 | 21,6px | 1,25 | −0,01em | 24 |
| `.num` | Bricolage | 300 | theo chỗ | 0,9 | −0,03em | 96 |
| Thân | Be Vietnam Pro | 400 / 500 / 600 | 16px (`.lede` lớn hơn) | 1,6 | 0 | |
| `.acc` | Fraunces Italic (bản cắt 16 KB) | 400 | theo tiêu đề | | −0,012em | |

- Không viết hoa toàn bộ, trừ mã mẫu. Tiêu đề dùng `text-wrap: balance`, đoạn văn dùng `pretty`.
- Nhấn bằng độ đậm (300 so với 440–520), không bằng màu hay chữ hoa.
- `.acc` chỉ được dùng tối đa 1–2 chỗ trên trang.

## Bộ nhận diện: đuôi sóc

- `Curl` (path đuôi, viewBox `3 2 32 34`) là hình dùng chung: logo, đầu nút, chỉ báo tải ảnh, chờ kết quả Tư vấn mẫu.
- Không đặt linh vật trong từng mục. Không con dấu xoay. Không con trỏ tuỳ biến.
- Chuyển động: đuôi xoay 200° khi hover nút; nhịp "thở" khi đang tải; swash vẽ một lần. Mọi chuyển động tắt khi người dùng chọn giảm chuyển động.

## Thành phần

- Nút: tròn hẳn (`rounded-full`), cao ≥ 44 px. Một nút cam cho hành động chính mỗi màn, còn lại viền hoặc gạch chân.
- Thẻ mẫu (`Shot`): ảnh chờ màu mẫu + tên + đuôi sóc; ảnh hiện dần khi tải xong; lỗi thì báo bằng chữ.
- Bảng giá: hàng ngang, đường kẻ trên; giá căn phải, Bricolage 450.

## Tiếng Nhật (chưa dựng)

Noto Sans JP cho thân chữ ở `/ja`, chỉ tải ở `/ja`, line-height 1,7–1,8, tracking 0. Tiêu đề Latin giữ Bricolage.
