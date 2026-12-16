# tools/scan: Business Engine (luồng B)

Đặc tả và benchmark: `specs/006-business-scanner/`.

Chạy trên máy Founder hoặc trên cloud. Cần Node 20+ và Playwright Chromium (`npx playwright install chromium` nếu máy chưa có).

```bash
cd tools/scan && npm install
node scan.mjs --industry nha-hang --area "Hoàn Kiếm, Hà Nội" --limit 100 --check-web   # quét OSM (miễn phí)
node scan.mjs --industry spa --provider csv --file danh-sach-tay.csv                       # nhập tay
node proposal.mjs ../../data/scans/<run>/prospects.csv --top 5                             # bản nháp đề xuất nội bộ
node creators.mjs --query "nấu ăn" [--limit 50]                                         # creator YouTube (cần YOUTUBE_API_KEY miễn phí)
node prototype.mjs ../../data/scans/<run>/prospects.csv --id P-1 --sample BF-FOOD-001 [--brand "Tên"] [--accent #8A3B12]  # bản demo theo tên/màu khách
node contract.mjs --key <scan>/<prospect_id>                                              # hợp đồng nháp từ hồ sơ khách trong Console
node offer.mjs ../../data/scans/<run>/prospects.csv --ids P-1 [--final]                  # bản gửi khách HTML + PDF (cần data/console/contact.json cho --final)
node analyze.mjs https://website-khach.vn                   # audit 1 website
node analyze.mjs --csv danh-sach.csv                         # audit theo danh sách (cột website_url, prospect_id)
node score.mjs danh-sach.csv ../../data/audits/website_audit.csv   # chấm điểm cơ hội, xếp hạng
npm test
```

**Kết quả** nằm trong `data/` (không commit, vì chứa dữ liệu khách):
- `data/audits/<tên-miền>/`: `desktop.jpg`, `mobile.jpg`, `mobile-full.jpg`, `audit.json`.
- `data/audits/website_audit.csv`: dán vào sheet `Website_Audit` của CRM.
- `data/opportunity_scoring.csv`: dán vào sheet `Opportunity_Scoring`.

**Nguyên tắc:**
- Chỉ đọc trang công khai như một người xem bình thường, từng site một.
- Không gửi form, không đăng nhập, không vượt kiểm tra bot.
- `visual_score` (0–20) do người xem ảnh chụp chấm. Chưa chấm thì `total_quality_score` để trống.
- Điểm cơ hội là **thứ tự ưu tiên liên hệ**, không phải xác suất mua. Trọng số nằm ở `config/scoring.json`.
- Thiếu dữ liệu thì tính nửa điểm và ghi vào `unverified_info`.

**File mẫu:** `examples/prospects.sample.csv` (dữ liệu giả, chỉ để thử).
