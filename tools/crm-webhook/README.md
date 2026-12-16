# Form liên hệ → Google Sheet (CRM)

Khách gửi form trên website. Server của website chuyển dữ liệu sang Google Apps Script (`Code.gs`). Script ghi thêm một dòng vào tab `Inbound_Leads` của Google Sheet. Console đọc lại tab này ở mục **Khách liên hệ**.

- Miễn phí: Google Sheet và Apps Script dùng tài khoản Google của Founder, không cần bật thanh toán.
- Không tự gửi gì cho khách. Email (nếu bật) chỉ gửi cho Founder.
- Cột của tab giống `crm/schema.md` → `Inbound_Leads`.

## Cài đặt (Founder làm, khoảng 10 phút)

1. **Tạo Sheet.** Tạo Google Sheet mới. Có thể nhập file `crm/BizForge-CRM.xlsx` nếu muốn có đủ các tab CRM. Chỉ chia sẻ Sheet với người cần xem: Sheet chứa thông tin liên hệ của khách.
2. **Dán script.** Trong Sheet: *Tiện ích mở rộng → Apps Script*. Xoá nội dung mẫu, dán toàn bộ `Code.gs`, bấm Lưu.
3. **Đặt khoá bí mật.** *Cài đặt dự án (biểu tượng bánh răng) → Thuộc tính tập lệnh → Thêm*:
   - `TOKEN`: một chuỗi ngẫu nhiên dài, ví dụ tạo bằng trình quản lý mật khẩu (40 ký tự trở lên). **Không gửi chuỗi này qua chat.**
   - `NOTIFY_EMAIL` (không bắt buộc): email của Founder để nhận thông báo mỗi khi có khách mới.
   - `ALLOW_READ` (không bắt buộc): ghi `yes` để Console đọc được danh sách. Để trống thì Console không đọc được.
4. **Chạy `setup` một lần.** Chọn hàm `setup` → ▶ Chạy → cấp quyền cho tài khoản của mình. Tab `Inbound_Leads` được tạo với dòng tiêu đề.
5. **Triển khai.** *Triển khai → Tác vụ triển khai mới → Loại: Ứng dụng web*. Thực thi với tư cách: **Tôi**. Người có quyền truy cập: **Bất kỳ ai**. Sao chép URL kết thúc bằng `/exec`.
   Mỗi khi sửa `Code.gs`: *Quản lý tác vụ triển khai → Sửa → Phiên bản mới*. URL giữ nguyên.
6. **Website** (khi đã có hosting production, cần Founder duyệt): đặt hai biến môi trường phía server
   `CONTACT_WEBHOOK_URL` = URL `/exec`, `CONTACT_WEBHOOK_TOKEN` = giá trị `TOKEN`.
   Thiếu một trong hai thì form báo "chưa kết nối" và không lưu gì. Bản preview trên workers.dev là trang tĩnh, không gửi được form.
7. **Console** (máy của Founder): tạo file `data/console/leads-config.json` (thư mục `data/` không được commit):
   ```json
   { "url": "https://script.google.com/macros/s/…/exec", "token": "…" }
   ```
   hoặc chạy với biến môi trường:
   ```bash
   LEADS_URL="https://script.google.com/macros/s/…/exec" LEADS_TOKEN="…" node tools/console/server.mjs
   ```

## Script làm gì

- Từ chối nếu sai token, thiếu tên hoặc liên hệ, hoặc khách chưa đồng ý.
- Cắt độ dài từng trường. Thêm dấu `'` trước nội dung bắt đầu bằng `= + - @` để Sheet không chạy nó như công thức.
- Cùng liên hệ và cùng lời nhắn trong 10 phút chỉ ghi một dòng (khách bấm hai lần).
- Dòng mới có `pipeline_stage = RESPONDED` (khách chủ động liên hệ). Founder cập nhật trạng thái và `founder_notes` ngay trong Sheet.

## Kiểm thử không cần mạng

```bash
node tools/crm-webhook/test.mjs
```

Chạy `Code.gs` thật với Google giả lập trong bộ nhớ (8 bài). Muốn thử toàn bộ đường đi trên máy:

```bash
MOCK_TOKEN=thu node tools/crm-webhook/mock-server.mjs 4310
```

Sau đó chạy website với `CONTACT_WEBHOOK_URL=http://127.0.0.1:4310/exec CONTACT_WEBHOOK_TOKEN=thu`. Server giả không gửi gì ra ngoài.

Sau khi triển khai thật, Founder tự gửi một form để thử rồi xoá dòng đó trong Sheet.
