# BizForge: Brand proposal v1 (ĐÃ THAY THẾ bởi V2, xem brand/v2 và specs/003)

> **Trạng thái:** Founder đã chốt tên, slogan, mascot, màu và tính cách (2026-12-14). Logo có 3 phương án và **chờ Founder chọn**. Tên miền và nhãn hiệu **chưa kiểm tra chính thức** (xem §7).

## 1. Cốt lõi (Founder đã chốt)

| Hạng mục | Giá trị |
|---|---|
| Tên thương hiệu | **BizForge** |
| SEO title | BizForge – Thiết kế website cao cấp & Giải pháp số |
| Tên miền dự kiến | bizforge.io.vn (giai đoạn Việt Nam) |
| Slogan quốc tế | **Build Fast. Grow Smart.** |
| Slogan Việt Nam | **Website khác biệt. Kinh doanh bứt phá.** |
| Thông điệp bán hàng | **Trải nghiệm trước. Quyết định sau.** |
| Mascot | Sóc nhanh nhẹn |
| Tính cách | Nhanh nhẹn · Sáng tạo · Thông minh · Đáng tin cậy |

**Định vị:** BizForge không cạnh tranh bằng giá rẻ. Ba lợi thế cạnh tranh là:
1. Khách được xem website chạy thật trước khi quyết định.
2. Thiết kế riêng cao cấp.
3. Giá minh bạch, kèm quan hệ đối tác vận hành dài hạn.

## 2. Bảng màu

| Token | Hex | Vai trò |
|---|---|---|
| `ember`: **Cam đồng** | `#E27A3F` | Màu chính: CTA, điểm nhấn, đuôi sóc |
| `ember-soft` | `#F0A46F` | Trạng thái hover |
| Cam đồng đậm (cho nền sáng) | `#A4501F` | Chữ/link cam trên nền kem |
| `soot`: **Đen graphite** | `#19191B` | Nền chính |
| `iron` / `iron-2` | `#232326` / `#2F2F33` | Bề mặt, thẻ |
| `bone`: **Trắng kem** | `#F6F0E4` | Chữ chính, thân sóc, nền sáng |
| `ash` | `#A59F95` | Chữ phụ |
| `brass` / `patina` | `#C9A27A` / `#5F7F74` | Màu phụ, dùng rất ít |

**Độ tương phản (WCAG):**
- Kem trên graphite: 15.5:1.
- Cam đồng trên graphite: 5.9:1. Đạt AA, nên chữ cam trên nền tối dùng thoải mái.
- Graphite trên nút cam đồng: 5.9:1.
- ⚠️ Cam đồng `#E27A3F` trên nền kem chỉ đạt **2.6:1**, nên không dùng cho chữ. Trên nền sáng, chữ cam phải dùng `#A4501F` (4.9:1).

## 3. Typography (đều là OFL, có tiếng Việt, tự host qua `next/font`)

- **Display:** Fraunces (biến thể opsz và SOFT). Font serif có cá tính, nét italic mềm, tạo cảm giác cao cấp và khác với các landing page AI kiểu chung chung.
- **Body/UI:** Be Vietnam Pro 400/500/700. Font này do người Việt thiết kế, dấu tiếng Việt chuẩn và dễ đọc.
- **Nhãn/số liệu:** JetBrains Mono. Gợi cảm giác "kỹ thuật, minh bạch", dùng cho eyebrow, ghi chú và giá.

## 4. Logo: 3 phương án dùng mascot sóc

Ảnh xem nhanh: `brand/logos/preview.png`.

| # | File | Mô tả | Hợp với |
|---|---|---|---|
| A ⭐ | `logos/option-a-mark-wordmark.svg` | Sóc cách điệu: đuôi là một nét cuộn cam đồng, thân kem. Chữ "Biz" kem, "Forge" cam | Website, mạng xã hội. **Đang dùng tạm trên website** |
| B | `logos/option-b-badge.svg` | Sóc nằm trong khiên lục giác cam đồng, chữ graphite trên nền kem | Ấn phẩm in, hóa đơn, nền sáng |
| C | `logos/option-c-tail-b.svg` | Monogram "B" có đuôi sóc cam cuộn ra từ nét trên | Favicon/app icon tối giản, phong cách tech |

- Riêng biểu tượng: `logos/squirrel-mark.svg`. Favicon `apps/website/src/app/icon.svg` dùng bản này.
- Đây là **bản phác thảo vector để chọn hướng**. Khi Founder chọn xong, nên tinh chỉnh tiếp: cân lại tỉ lệ đầu/đuôi, làm phiên bản một màu, và kiểm tra ở kích thước 16 px.

## 5. Định hướng sáng tạo

- **Không khí:** tối và ấm, như một xưởng chế tác (graphite), với ánh cam đồng của sản phẩm vừa hoàn thiện. Sóc mang lại nét nhanh nhẹn, thân thiện, giúp thương hiệu không bị lạnh lùng.
- **Chuyển động:**
  - Chỉ dùng hiệu ứng nhẹ bằng CSS: vệt sáng chạy trên đường kẻ, tia lửa nhỏ, nội dung hiện dần khi cuộn.
  - Tắt toàn bộ khi người dùng bật `prefers-reduced-motion`.
  - Không dùng 3D hay WebGL trên trang chủ v1, để ưu tiên hiệu năng.
- **Giọng văn:** nói thẳng, rõ và không phóng đại.
  - Không hứa "Top Google".
  - Không dùng review hay khách hàng giả.
  - Website mẫu phải ghi rõ là "Concept".
- **Nhiếp ảnh/hình minh họa:** dùng ảnh chụp màn hình website thật (concept/demo). Tránh ảnh stock kiểu văn phòng.

## 6. Cách dùng mascot

- Dùng ở logo, favicon, trạng thái trống/đang tải, sticker Zalo, và ảnh OG.
- Không đặt sóc vào mọi section, để thương hiệu vẫn giữ được vẻ cao cấp.
- Có thể phát triển thêm vài tư thế sau: cầm hạt dẻ (ý "tiết kiệm/đầu tư"), chạy (ý "Build Fast").

## 7. Tên miền và nhãn hiệu: **chưa xác minh**

- Từ container không tra được tình trạng tên miền: RDAP và nhà đăng ký bị chặn mạng. `bizforge.io.vn` **chưa được xác nhận là còn trống**.
- Founder tự kiểm tra tại nhà đăng ký `.vn`, ví dụ trang WHOIS của VNNIC. **Chỉ mua khi Founder xác nhận.**
- Nhãn hiệu:
  - Chưa tra cứu chính thức tại Cục SHTT (IP Việt Nam) hoặc WIPO Global Brand Database.
  - Nhiều tên "Forge" đã được dùng, ví dụ businessforge.ai.
  - Nên tra nhóm 35 và 42 trước khi in ấn hoặc chạy quảng cáo lớn.
- `.io.vn` đủ dùng cho giai đoạn Việt Nam. Khi mở rộng sang Nhật hoặc quốc tế, cân nhắc thêm `.com`/`.jp` nếu còn trống.
