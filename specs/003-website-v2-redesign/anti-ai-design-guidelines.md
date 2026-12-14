# Anti-AI Design Guidelines (BizForge và website khách hàng)

Nguồn: brief V2 của Founder §8, Anthropic `frontend-design` (mục calibration), Impeccable `craft-floor` (mục Refuse). Mỗi quy tắc kèm **cách kiểm tra** để reviewer đối chiếu được trên screenshot.

| # | Không làm | Kiểm tra | Thay bằng |
|---|---|---|---|
| 1 | Nền gần đen với một màu nhấn cam/đỏ/xanh acid | Nhìn màu nền chính ở viewport đầu | Nền sáng, accent dưới 5% diện tích |
| 2 | Kem ấm, serif lớn, accent đất nung (cụm "AI warm editorial") | Cặp font và màu | Chọn font và màu theo ngành của khách |
| 3 | Eyebrow IN HOA giãn chữ trên mọi section; dạng "01 — DỊCH VỤ" | Đếm eyebrow | Bỏ hẳn. Tiêu đề tự đứng được |
| 4 | Đánh số khi nội dung không phải trình tự | Có số mà không có thứ tự thật | Chỉ đánh số trong Quy trình |
| 5 | Tô màu hoặc in nghiêng một từ trong headline | Nhìn H1/H2 | Phân cấp bằng cỡ chữ và độ đậm |
| 6 | Mũi tên "→" gắn sau mọi nút | Đếm nút | Nhãn nút nói rõ hành động |
| 7 | Gradient phát sáng, glow radial, glassmorphism trang trí | Tìm vầng sáng màu | Bóng có offset; blur chỉ dùng cho header sticky |
| 8 | Hàng card giống hệt nhau (icon + tiêu đề + mô tả) | 3+ hộp cùng kích thước, cùng bóng | Danh sách có đường kẻ, bảng so sánh, bố cục bất đối xứng |
| 9 | Animation tự chạy liên tục; mọi section fade-up giống nhau | Quay màn hình 10 giây | Một khoảnh khắc; chuyển động trả lời thao tác người dùng |
| 10 | Mono làm "trang phục kỹ thuật" | Font mono ở nhãn không phải code hay số đo | Dùng chữ thường của hệ |
| 11 | Ảnh stock, ảnh AI giả làm dự án thật | Nguồn ảnh | Mockup dựng bằng code, ghi rõ Concept |
| 12 | Câu chữ marketing rỗng ("giải pháp toàn diện, đột phá") | Câu đó có nói được lợi ích cụ thể không | Viết theo việc khách làm được ("đặt lịch ngay trên web") |
| 13 | Quá nhiều badge, pill | Hơn 3 pill trong viewport | Chỉ giữ nhãn Concept và nút |
| 14 | Hero chỉ có chữ (với studio thiết kế) | Viewport đầu có sản phẩm không | Mockup website ngay viewport đầu |
| 15 | Một skeleton lặp cho mọi section | So sánh các section với nhau | Nhịp khác nhau: full-bleed, cột hẹp, bảng, form |

**Áp dụng cho website khách hàng:** checklist này là một bước của Visual Quality Gate (xem `quality-gate.md`).
