# Business Scanner V1 (Luồng B)

**Mục tiêu:** tìm doanh nghiệp theo ngành và khu vực, có bằng chứng, để Founder chọn người liên hệ trước. Free-first, sẵn sàng thêm API trả phí sau.

## Pipeline (`tools/scan/scan.mjs`)
1. **Khu vực**: tên khu vực → bbox (Nominatim, ≤ 1 yêu cầu/giây) hoặc `--bbox`.
2. **Tìm**: provider `osm` (Overpass, thẻ OSM theo `config/industries.json`), `csv` (Founder nhập tay), `places` (trả phí, **tắt**).
3. **Chuẩn hóa + gộp trùng**: cùng SĐT; cùng tên miền trong 300 m; tên gần giống trong 80 m. Chuỗi cùng tên được đếm (`branches`), không gộp.
4. **Xác minh hoạt động** (`ACTIVE_EVIDENCE` chỉ khi có bằng chứng có ngày ≤ 12 tháng; `SOME_SIGNS`; `UNVERIFIED`; `POSSIBLY_CLOSED`).
5. **Tìm website**: `FOUND` / `SOCIAL_ONLY_IN_SOURCES` / `NOT_FOUND_IN_SOURCES` (= *chưa tìm thấy*, không phải *không có*). `NONE_CONFIRMED` chỉ Founder đặt.
6. **Kiểm tra website** (`--check-web`, 1 GET/trang, tuần tự): khớp tên/SĐT, lấy tel/mailto/mạng xã hội, năm ©. Sau proxy (cloud) mọi lỗi = `NOT_CHECKED`.
7. **Chấm điểm** bằng `lib/opportunity.mjs` (chưa tìm thấy website: 14/20 thay vì 20/20; có dấu hiệu đóng cửa: 0 điểm hoạt động).
8. **Xuất** `data/scans/<ngày>-<ngành>-<khu-vực>/`: `prospects.csv`, `top20.csv`, `evidence.jsonl`, `duplicates.json`, `summary.json`.
9. **Đề xuất** `proposal.mjs`: bản nháp nội bộ cho top N, chỉ từ bằng chứng đã lưu, không giá, không cam kết thứ hạng.

## Quy tắc
- Không vượt CAPTCHA, không vượt giới hạn truy cập, không gửi tin nhắn/email. Founder liên hệ và ghi kết quả.
- Không suy đoán doanh nghiệp làm ăn tốt hay có khả năng trả tiền khi chưa có bằng chứng: thiếu dữ liệu → nửa điểm + ghi vào `unverified_info`.
- Dữ liệu khách nằm trong `data/` (gitignore). Ghi nguồn © OpenStreetMap contributors (ODbL).

## Bổ sung dữ liệu bằng tay (để điểm phân biệt rõ hơn)
Founder mở `prospects.csv` bằng Google Sheets, xem Google Maps bằng trình duyệt như người dùng bình thường, điền `review_count`, `last_review_date`, `price_level`, `founder_check`; sau đó `node score.mjs prospects.csv` để xếp hạng lại.

## Chạy trên máy Founder (khuyến nghị)
```bash
cd tools/scan && npm install && npx playwright install chromium
node scan.mjs --industry nha-hang --area "Hoàn Kiếm, Hà Nội" --limit 100 --check-web
node analyze.mjs --csv ../../data/scans/<run>/top20.csv
node score.mjs ../../data/scans/<run>/prospects.csv ../../data/audits/website_audit.csv
node proposal.mjs ../../data/scans/<run>/prospects.csv --top 5
```
