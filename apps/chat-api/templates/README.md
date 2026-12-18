# Mẫu dữ liệu chatbot theo ngành

File CSV để khách điền rồi nhập ở Quản trị → Nhập CSV. Mọi chỗ `[[...]]` phải thay bằng thông tin thật của doanh nghiệp. Mục nào chưa có thông tin thì xoá dòng đó: bot sẽ chuyển nhân viên thay vì đoán.

- `kind=faq`: trả lời nguyên văn, không gọi AI, không tính phí.
- `kind=fact`: dữ liệu để AI trả lời (giá, chính sách); con số nào không có ở đây thì AI không được nói.
- `keys`: các cách khách hay hỏi, ngăn bằng `|`.

Nhập xong mọi dòng là bản nháp. Hệ thống **không cho duyệt** mục còn `[[...]]`.
