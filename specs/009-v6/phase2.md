# BizForge V6 · Giai đoạn 2: Trang chủ V6

Cập nhật 2026-12-15. Founder duyệt hướng **C + A** (khoảng 70% Swiss, 30% Expressive), typography **C** (Bricolage Grotesque + Be Vietnam Pro). Đây là bản để Founder đánh giá, **chưa nghiệm thu**.

- Trang: `/vi/v6`. Trang chi tiết mẫu: `/vi/v6/mau/[mã]`.
- Preview có mật khẩu như V3 và lab. Không lập chỉ mục. V5 giữ nguyên để so sánh.
- Ảnh chụp thật: `phase2/screens/` (toàn trang 1440 và 390, từng phần ở hai cỡ).

## 1. V5 và V6: số đo thật

| Phần | V5 · 1440 | V6 · 1440 | V5 · 390 | V6 · 390 |
|---|---|---|---|---|
| Toàn trang | 15.790 px | **11.419 px** (−28%) | 21.558 px | **18.165 px** (−16%) |
| Tư vấn mẫu | 1.771 | 1.041 | 2.610 | 1.404 |
| Showroom | 3.508 | 2.442 | 5.056 | 5.022 |
| Vì sao / Dịch vụ | 1.056 | 942 | 1.796 | 1.586 |
| Quy trình | 3.128 | **930** (−70%) | 3.090 | **976** (−68%) |
| Bảng giá | 1.857 | 1.786 | 3.514 | 3.724 |

Showroom trên mobile vẫn dài (8 mẫu, mỗi mẫu khoảng 600 px). Khi số mẫu tăng, trang chỉ hiện 12 mẫu đầu và có chế độ Danh sách gọn.

| Lighthouse (máy local, không giới hạn CPU thật) | Perf | A11y | BP | LCP | TBT | CLS | Tổng tải |
|---|---|---|---|---|---|---|---|
| V5 mobile | 96 | 100 | 100 | 2,3 s | | 0 | 774 KB |
| **V6 mobile** | **96** | **100** | **100** | 2,6 s | 110 ms | 0 | 752 KB |
| V6 desktop | 100 | 100 | 100 | 0,5 s | 0 ms | 0 | 752 KB |

SEO 69 là do `noindex` cố ý của bản preview. File: `qa/lighthouse/`.

## 2. Thay đổi chính và lý do

| Phần | Thay đổi | Lý do |
|---|---|---|
| Typography | Tiêu đề Bricolage Grotesque, chữ đọc Be Vietnam Pro. Hero weight 440, opsz 60, tracking −0,02em, tối đa 88 px. Tiêu đề mục 440, opsz 48. Một chỗ Fraunces nghiêng duy nhất ở câu triết lý | Founder thấy chữ cũ quá đậm, quá sát. Opsz 96 của Bricolage nén chữ và nặng mực; opsz 48–60 thoáng hơn, dấu tiếng Việt có chỗ thở. Fraunces chỉ dùng một lần để có điểm nhấn, không thành font chính |
| Hero | Giữ "Website khác biệt. Kinh doanh bứt phá." Dòng hai dùng 300 + 520 với nét swash cam. Bên phải: "Trải nghiệm trước. Quyết định sau." và câu "Bấm thử website trước khi bạn quyết định" nằm trong đoạn mô tả, không thay slogan. Giữ sân khấu mẫu chạy thật của V5 (A+C) | Đúng thông điệp đã duyệt. Phần Expressive nằm ở Hero và sân khấu mẫu |
| Tư vấn mẫu | Ba câu hỏi lần lượt, câu đã trả lời có nút "Đổi". Kết quả kèm lý do, gói tương ứng, hai mẫu gần nhất | V5 hiện cả ba nhóm cùng lúc nên dài (1.771 px). Vẫn là quy tắc chấm điểm, không gọi là AI |
| Showroom | Ảnh chờ mang màu của chính mẫu, tên mẫu hiện ngay, có lỗi thì báo rõ. 4 mẫu đầu tải ngay, còn lại tải khi cuộn. Lọc theo ngành, phong cách, gói, chức năng; tìm kiếm không dấu; chế độ Lưới và Danh sách; xem desktop/mobile; trang 12 mẫu | Điều tra giai đoạn 1: V5 trông trống khi ảnh chưa tải. Cần mở rộng lên 100–200 mẫu |
| Quy trình | 4 bước một hàng (desktop), vuốt ngang (mobile). Mỗi bước có hình minh hoạ nhỏ. Bước 3 "Bạn bấm thử, rồi mới quyết định" được nhấn bằng nền cam và nhãn "Khác biệt của BizForge" | 3.128 px cho 4 bước là quá dài. Làm nổi lợi thế "thử trước" |
| Dịch vụ | Danh sách lợi ích 2 cột, icon nét mảnh | Swiss: thông tin rõ, ít trang trí |
| Bảng giá | Tab gạch chân cho mô hình, nút chọn thời hạn. Mỗi hàng: mã, số trang, thời gian → tên → "Hợp với…" → mô tả → mẫu cùng gói → giá | Giá, giờ bảo trì và công thức **không đổi** (cùng `config/pricing`). Vẫn ghi "đang chờ duyệt" |
| Header / Footer | Header trắng đặc, nét mảnh, một nút đen. Menu mobile toàn màn hình, Escape đóng và trả focus về nút menu, Tab không thoát ra ngoài menu. Footer giữ tinh thần V5, logo lớn | Swiss cho điều hướng |
| Bộ nhận diện | Đuôi sóc (`Curl`) là hình dùng chung: logo, nút, chỉ báo tải ảnh, Tư vấn mẫu. Không có linh vật trong các mục, không con dấu xoay, không hiệu ứng con trỏ | Đúng chỉ đạo "không lạm dụng linh vật" |
| Màu | Nền trắng, xám rất nhạt `#F7F7F5`, cam `#FF5B1F`. Không gradient | Bỏ nền nâu và xám đục |

Đã bỏ các câu chưa kiểm chứng được ("đo được việc đó", "không theo số trang").

## 3. QA đã chạy (giai đoạn 2)

| Kiểm tra | Kết quả |
|---|---|
| Bố cục `/vi/v6` và `/vi/v6/mau/BF-SPA-001` × 7 cỡ (1920→360) | 14/14: không tràn ngang, không tràn chữ, 0 lỗi console, CLS 0, 0 POST |
| axe (WCAG 2.2 AA) `/vi/v6` 1440 và 390 (giảm chuyển động) | 0 lỗi |
| axe trang chi tiết | `landmark-unique` đến từ website concept trong iframe. V5 có cùng lỗi, không phải lỗi mới |
| Mạng chậm (50 KB/s, trễ 400 ms) | Mọi thẻ hiện màu và tên mẫu trước khi ảnh tải; không có ô trống |
| Ảnh lỗi (chặn ảnh TSUGU và Lặng, gồm cả ảnh tải ngay và ảnh tải khi cuộn) | Hiện "Ảnh xem trước chưa tải được. Mở bản chạy thật để xem mẫu." |
| Bàn phím | Thứ tự Tab đúng; Tư vấn mẫu làm xong bằng bàn phím; focus chuyển sang câu tiếp theo; menu mobile đóng bằng Escape |
| Giảm chuyển động | 0 animation lặp vô hạn |
| Hồi quy V3/V4/V5 (7 cỡ) | 63/63 |
| Tương tác V3 | 14/14 |
| tools/scan | 17/17 |
| tsc, eslint | Sạch |

**Chưa làm:** chưa thử trên điện thoại thật, Safari thật, Firefox. Chỉ chạy Chromium.

## 4. Còn mở

1. Founder xem và chấm thẩm mỹ. Đặc biệt: độ đậm tiêu đề, Hero, Quy trình dạng vuốt ngang trên mobile.
2. Showroom mobile còn dài khi có nhiều mẫu. Đề xuất: mobile mặc định dạng thẻ nhỏ 2 cột hoặc Danh sách.
3. Font tổng khoảng 200 KB (Bricolage biến thiên ~119 KB gồm Latin, Latin mở rộng, tiếng Việt; Be Vietnam Pro 3 độ đậm ~68 KB; Fraunces 16 KB). Có thể tự cắt Bricolage thêm nếu cần.
4. Ảnh có giấy phép cho mẫu vẫn chờ Founder quyết định nguồn.
