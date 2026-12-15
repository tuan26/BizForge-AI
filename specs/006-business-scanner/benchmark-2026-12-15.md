# Benchmark Business Scanner V1: Nhà hàng, phường Hoàn Kiếm (Hà Nội)

Chạy thật ngày 2026-12-15 trong môi trường cloud. Dữ liệu OSM (bản 2026-12-15 01:47 UTC) qua Overpass mirror `maps.mail.ru`. Danh sách chi tiết nằm ở `data/scans/2026-12-15-nha-hang-hoan-kiem-ha-noi/` (không commit).

| Chỉ số | Kết quả |
|---|---|
| Ứng viên tìm thấy (thô) | 326 |
| Sau gộp trùng | 316 (10 bản trùng, **3,1 %**) |
| Đưa vào danh sách xét | 100 (ưu tiên bản ghi có nhiều dữ liệu công khai) |
| Có website trong nguồn | 27 / 100 |
| Chỉ có mạng xã hội | 3 / 100 |
| Chưa tìm thấy website | 70 / 100 (**chưa xác nhận là không có**) |
| Website đã mở kiểm tra | **0**: mạng cloud chặn tên miền ngoài danh sách cho phép |
| Có liên hệ công khai (SĐT/email/MXH) | 49 / 100 (SĐT 48, email 11, MXH 7) |
| Hoạt động | có bằng chứng có ngày 9 · có dấu hiệu 80 · chưa xác minh 10 · có dấu hiệu đóng cửa 1 |
| Thời gian | tìm 10 giây, tổng 30 giây |
| Chi phí thực tế | 0 đ |
| Độ chính xác | **chưa đo**: cần Founder kiểm tra mẫu (cột `founder_check`) |
| Đề xuất top 5 | đã tạo 5 bản nháp nội bộ (`proposals/*.md`) |

## Hạn chế (trung thực)
- **Website chưa được kiểm tra.** Cloud không truy cập được website của doanh nghiệp. Chạy `--check-web` và `analyze.mjs` trên máy Founder để có tỷ lệ website hoạt động, website khớp và điểm chất lượng.
- **"Chưa tìm thấy website" ≠ "không có website".** OSM thiếu nhiều. Ví dụ trong top 20 có thương hiệu nhiều khả năng đã có website (cần kiểm tra bằng trình duyệt).
- **Điểm ít phân biệt** (36–60, tất cả độ tin cậy MEDIUM) vì OSM không có số đánh giá và mức giá. Cần Founder bổ sung tay hoặc nguồn miễn phí khác rồi chấm lại.
- **Gộp trùng chưa bắt hết**: một số tên giống nhau ở xa hơn 80 m (có thể là chi nhánh hoặc trùng) để lại cho người kiểm tra.
- **Thẻ OSM lẫn ngành**: có quán cà phê gắn thẻ nhà hàng.
- overpass-api.de (máy chủ chính) không phản hồi từ cloud; đang dùng mirror miễn phí, có thể đổi.

## Bước tiếp theo
1. Founder chạy lại trên máy cá nhân với `--check-web` + `analyze.mjs` cho top 20.
2. Kiểm tra mẫu 20 dòng để đo độ chính xác.
3. Bổ sung số đánh giá/mức giá cho top 30 bằng tay, chấm lại, chọn 5 đơn vị liên hệ.
