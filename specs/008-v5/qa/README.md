# V5 · Báo cáo QA (2026-12-15)

- **Môi trường:** bản build production (`next build` + `next start`) chạy trên máy cloud, Chromium headless.
- **Cách chạy lại:**
  1. `cd apps/website && npm run build && npx next start -p 3100`
  2. `node tests/v5-qa.mjs`
- **Kết quả máy đọc:** `report.json`. Ảnh chụp: `shots/` và `../screens/`.

## 1. Bố cục: 7 độ rộng × V4, V5

Mỗi độ rộng kiểm tra:
- Tràn ngang.
- Khoảng trắng sau footer.
- Header dính ở đỉnh trang.
- Chữ tràn ra ngoài màn hình.
- Lỗi console, lỗi mạng (≥400).
- Yêu cầu POST.

| | 1920 | 1440 | 1280 | 1024 | 768 | 390 | 360 |
|---|---|---|---|---|---|---|---|
| V5 | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| V4 | PASS | PASS | PASS | PASS | PASS | PASS | **FAIL** |

- **V4 ở 360px:** dãy tab tên mẫu ở hero và vài dòng chữ tràn ra ngoài màn hình. Đây là lỗi sẵn có của V4. V4 được giữ nguyên để so sánh nên em chưa sửa.
- **Khoảng trắng sau footer và menu dính đè ngang section (UI-001 đến UI-003 trong góp ý):** đo trên trình duyệt thật bằng 0px ở cả V4 và V5. Header luôn ở top 0. Các hiện tượng trong ảnh anh gửi nhiều khả năng do công cụ chụp toàn trang xử lý thanh menu dính, không phải lỗi website.

## 2. Liên kết

29 liên kết nội bộ trên V4, V5, trang chi tiết mẫu và 3 trang Hero concept đều trả 200. Mọi `#anchor` đều có đích. **0 link hỏng.**

## 3. Tương tác (17/17 PASS)

| Kiểm tra | Kết quả |
|---|---|
| Hero: phím mũi tên phải đổi mẫu | PASS (Mía Mía → Hekura Precision) |
| Hero: nút "Mẫu sau" | PASS |
| Smart Match: đổi ngành đổi kết quả | PASS (Mía Mía → Ghế Lá khi chọn Nội thất) |
| Showroom: chip ngành lọc | PASS (8 → 1) |
| Showroom: tìm kiếm không dấu "dat lich" | PASS (2 mẫu) |
| Showroom: trạng thái rỗng | PASS |
| Showroom: hộp "Xem trực tiếp" có iframe chạy thật | PASS |
| Hộp xem trực tiếp đóng bằng Escape | PASS |
| "Đăng ký thiết kế tương tự" điền sẵn mẫu vào form | PASS |
| Form: gửi trống → 3 lỗi, con trỏ về ô đầu | PASS |
| Không có POST nào trong lúc test (không gửi form thật) | PASS |
| Hỏi đáp mở/đóng | PASS |
| Bảng giá đổi mô hình, số lấy từ config | PASS |
| Bàn phím: link "Bỏ qua menu" đầu tiên, viền focus hiện | PASS |
| Menu mobile mở/đóng bằng Escape | PASS |
| Giảm chuyển động: không tự chạy, không animation lặp | PASS |

**Chuyển đổi ngôn ngữ:** website hiện chỉ có tiếng Việt (`site.locales = ["vi"]`), nên chưa có gì để kiểm tra. Đây là việc còn tồn tại, không phải PASS.

## 4. axe-core (WCAG 2.1 A/AA)

| Trang | 1440 | 390 |
|---|---|---|
| V4 | 0 lỗi | 0 lỗi |
| V5 | 0 lỗi | 0 lỗi |
| V5 chi tiết mẫu | 0 lỗi | 0 lỗi |

Lần chạy đầu V5 có 12 lỗi tương phản (chữ phụ ở footer, số bước chưa tới lượt, tên miền giả trong khung trình duyệt). Em đã sửa trước khi chạy lại.

## 5. Lighthouse 13 (`lighthouse/*.json`)

| Trang | Hiệu năng | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| V5 mobile | **98** | 100 | 100 | 69* | 2,3 s | 0 | 100 ms |
| V5 desktop | **100** | 100 | 100 | 69* | 0,5 s | 0 | 0 ms |
| V4 mobile | 95 | 100 | 100 | 69* | 2,8 s | 0 | 80 ms |
| V4 desktop | 100 | 100 | 100 | 69* | 0,6 s | 0 | 0 ms |

\* SEO 69 chỉ vì một mục: trang preview cố ý gắn `noindex`. Mọi mục SEO khác đều đạt. Bản production sẽ được đo lại.

**Tối ưu đã làm:** 2 font của V1 (Fraunces, Be Vietnam Pro) đang được tải trước trên mọi trang. Em tắt tải trước, font vẫn dùng được với `display: swap`. Bản rộng của Bricolage chỉ tải ở Hero B. Kết quả V5 mobile từ 89 lên 98, LCP từ 3,7 s xuống 2,3 s.

**Lưu ý:** số đo trên máy cloud với mạng giả lập của Lighthouse, server cục bộ. Chưa đo trên điện thoại thật hay mạng thật.

## 6. Hồi quy

| Hạng mục | Kết quả |
|---|---|
| V3 interact | 14/14 PASS |
| V3 visual | 24/24 PASS |
| tsc, eslint | Sạch |
| Concept A (WebGL), B, C, trang chi tiết | 0 lỗi console, 0 tràn ngang ở 1440 và 390 |

## Chưa kiểm tra

- Hiệu năng animation bằng đo FPS (chỉ kiểm tra không có animation chạy khi bật giảm chuyển động).
- Thiết bị thật iOS/Android.
- Safari/Firefox (chỉ chạy Chromium).
- Gửi form thật (theo yêu cầu, không gửi).
