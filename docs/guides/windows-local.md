# Chạy BizForge Business Engine trên máy Windows

Management Console chạy trên máy của anh/chị (chỉ máy đó mở được, địa chỉ `http://localhost:4300`). Không công khai thông tin khách, không tự gửi tin nhắn/email, không dùng dịch vụ trả phí. Phải chạy trên máy cá nhân vì môi trường cloud không mở được website của doanh nghiệp.

## 1. Cài đặt (một lần, khoảng 10 phút)

1. **Node.js LTS** (miễn phí): https://nodejs.org → tải bản LTS cho Windows → cài với tuỳ chọn mặc định.
2. **Lấy code** (chọn một cách):
   - **GitHub Desktop** (miễn phí, dễ nhất): https://desktop.github.com → đăng nhập GitHub → *Clone repository* → `tuan26/BizForge-AI` → chọn thư mục, ví dụ `D:\BizForge-AI` → chọn nhánh `claude/tender-wozniak-9an7j7` (khi đã gộp vào `main` thì dùng `main`).
   - Hoặc tải ZIP trên trang GitHub của repo (*Code → Download ZIP*) rồi giải nén vào `D:\BizForge-AI`.
3. Đặt thư mục ở ổ D: hoặc Documents. **Không** đặt trong `Program Files` (không ghi được dữ liệu).

## 2. Khởi động

Bấm đúp **`BizForge.cmd`** trong thư mục BizForge-AI.

- Lần đầu: máy tự cài thư viện (Playwright, Lighthouse) và tải Chromium khoảng 150 MB, mất 2–5 phút.
- Sau đó trình duyệt tự mở Console. **Giữ cửa sổ đen mở** trong lúc dùng; đóng cửa sổ (hoặc Ctrl+C) để dừng.
- Windows SmartScreen có thể hỏi lần đầu: *More info → Run anyway* (file chỉ gọi `node tools\start\start.mjs`, đọc được bằng Notepad).

Các file khác:

| File | Dùng khi |
|---|---|
| `BizForge.cmd` | Mở Console (tự cài nếu thiếu) |
| `BizForge-capnhat.cmd` | Lấy bản code mới (nếu dùng Git/GitHub Desktop), cài lại thư viện, mở Console |
| `BizForge-kiemtra.cmd` | Kiểm tra máy: Node, npm, thư viện, Chromium, quyền ghi, cổng, kết nối OpenStreetMap |

## 3. Quy trình trong Console

| Bước | Tab | Thao tác |
|---|---|---|
| Quét | Quét khách hàng | Chọn ngành, nhập khu vực (ví dụ “Quận 1, Thành phố Hồ Chí Minh”), bấm **Bắt đầu quét**; theo dõi nhật ký ngay bên dưới |
| Xác minh + phân tích + chấm điểm | Danh sách → **Xác minh ứng viên** | Chọn số ứng viên đầu bảng (ví dụ 20), bật Lighthouse nếu muốn đo tốc độ (thêm 30–60 giây/website), bấm **Xác minh** |
| Founder kiểm tra | Danh sách → bấm một dòng | Xem bằng chứng; bấm Đúng / Sai tên / Đã đóng cửa / Sai website; mục *Founder xác nhận website*: lưu website thật hoặc “Đã tìm, chưa có website”; bấm **Xác minh lại hồ sơ này** |
| Mẫu + đề xuất | Hồ sơ ứng viên | Chọn mẫu đúng ngành (★ là gợi ý), **Tạo đề xuất** (nội bộ) |
| Prototype | Hồ sơ ứng viên | Chọn mẫu, tên hiển thị, màu và **Mức**: Nhanh (tên, SĐT, thành phố, màu), Cá nhân hoá (thêm tiêu đề, giới thiệu, dịch vụ, ảnh, nút, liên hệ, SEO; chỉ điền điều có nguồn), Sẵn sàng bán (thêm kiểm tra máy tính/điện thoại, danh sách tự kiểm tra, bản đề xuất PDF nháp). Bấm **Tạo bản demo** |
| Ước tính | Hồ sơ ứng viên → **Lập ước tính cho ứng viên này** | Mở tab Ước tính đã điền sẵn tên, gói, mẫu; chốt rồi áp dụng vào hồ sơ khách khi đã vào Bán hàng |
| Bản gửi khách | Hồ sơ ứng viên | **Tạo bản nháp** (HTML + PDF, không giá). Anh/chị tự gửi |
| CRM | Hồ sơ ứng viên → Bán hàng | Đổi giai đoạn, hẹn ngày theo dõi, ghi lần liên hệ |
| Ước tính | Bán hàng → mở cơ hội → **Lập ước tính** | Điền sẵn khách, gói, mẫu; chốt; áp dụng vào hồ sơ khách khi ký |
| Theo dõi | Nhắc việc, Khách hàng | Hẹn liên hệ, thanh toán, gia hạn, chi phí, lợi nhuận |

Điểm cơ hội là **thứ tự ưu tiên liên hệ**, không phải xác suất mua. “Chưa tìm thấy website” không có nghĩa là doanh nghiệp không có website.

## 4. Dữ liệu và sao lưu

- Toàn bộ dữ liệu nằm trong thư mục **`data\`** (kết quả quét, phân tích, CRM, ước tính, hợp đồng). Không đưa lên GitHub.
- Sao lưu: nén thư mục `data` định kỳ (ví dụ mỗi tuần) và lưu nơi an toàn.
- Cập nhật code không xoá `data`. Khi tải ZIP mới: giải nén đè, giữ nguyên thư mục `data`.

## 5. Xử lý lỗi

| Hiện tượng | Cách sửa |
|---|---|
| “Chưa cài Node.js” | Cài Node.js LTS, đóng và mở lại `BizForge.cmd` |
| Cài thư viện thất bại | Kiểm tra Internet; tắt VPN/proxy công ty; chạy lại `BizForge.cmd` |
| Tải Chromium thất bại | Chạy lại; thử mạng khác (một số mạng công ty chặn) |
| “Cổng 4300 đang bị dùng” | Có thể Console đã mở ở cửa sổ khác; hoặc chạy `BizForge.cmd --port 4310` |
| Trình duyệt không tự mở | Mở tay `http://localhost:4300` |
| Quét báo lỗi 429 / quá tải | Máy chủ OpenStreetMap miễn phí đang bận: đợi vài phút rồi quét lại, khu vực nhỏ hơn |
| Website hiện “Chưa mở được” | Website chậm/hỏng hoặc chặn truy cập tự động; không vượt chặn. Mở thử bằng trình duyệt rồi nhập ở *Founder xác nhận website* |
| Lighthouse rất chậm | Bỏ chọn Lighthouse khi xác minh nhiều ứng viên; đo riêng cho vài khách quan trọng |
| Antivirus chặn Chromium | Cho phép thư mục `%USERPROFILE%\AppData\Local\ms-playwright` |
| Lỗi khác | Chạy `BizForge-kiemtra.cmd`, chụp màn hình cửa sổ đen gửi lại |

## 6. Giới hạn

- Chỉ đọc trang công khai như người xem bình thường, từng trang một; không đăng nhập, không gửi form, không vượt CAPTCHA.
- Không dùng Google Places/Search API trả phí. Muốn tìm thêm, anh/chị tự tìm trên Google/Maps rồi nhập vào hồ sơ.
- Prototype chỉ lưu trên máy (ảnh, .mhtml); không đăng công khai như website chính thức của doanh nghiệp.
