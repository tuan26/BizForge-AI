# V6 · Typography Lab: thông số, giấy phép, hiệu năng

Trang: `/vi/v6/typography` (chọn A–E) và `/vi/v6/typography/compare`. Ảnh: `screens/type-<a…e>-<1440|390>.jpg`, `screens/type-compare-*.jpg`.

## Cùng một bố cục cho mọi phương án

Hero heading, câu triết lý (section heading), subheading, body, 2 nút, 4 số trang trí 01–04, 3 dòng bảng giá lấy từ `src/config/pricing.ts` (giá không đổi), 1 câu FAQ, kiểm tra dấu tiếng Việt (chữ hoa ở cỡ Hero, câu dài ở cỡ section, toàn bộ nguyên âm có mũ và dấu hoa/thường), footer lockup với logo.

Không dùng một công thức tiêu đề cho mọi nơi:
- Hero: weight 500–600, cụm thứ hai nhẹ hơn (300, xám) hoặc serif nghiêng.
- Câu triết lý: cùng cỡ, câu đầu xám thường, câu sau đen (D/E: serif nghiêng).
- Subheading: weight 500, cỡ 24–28px, có một cụm nhấn.
- Bảng giá: tên gói ở subheading, giá dùng font số trang trí.
- Số trang trí: weight 300. Phương án C dùng trục hẹp wdth 75, D/E dùng Fraunces.

## Thông số (desktop 1440)

| | Hero | Section | Accent | Số trang trí | Body |
|---|---|---|---|---|---|
| A | Be Vietnam Pro 600 · 96px · lh 1.04 · −3% | BVP 500 · 60px · −2,5% | cùng họ 300, xám | BVP 300 | Inter 400 · 17/1.62 |
| B | Manrope 600 · 100px · lh 1.02 · −4,2% | Manrope 500 · 60px · −3,2% | cùng họ 300, xám | Manrope 300 | BVP 400 · 17/1.66 |
| C | Bricolage 600 · opsz 96 · 104px · lh 1.0 · −3,5% | Bricolage 450 · wdth 88 · 60px | cùng họ 300, xám | Bricolage 300 · wdth 75 | BVP 400 · 17/1.66 |
| D | BVP 500 · 96px · −3,2% | BVP 500 · 56px | Fraunces Italic 380 · opsz 144 · SOFT 60 | Fraunces 300 | BVP 400 · 17/1.66 |
| E | Bricolage 600 · 104px · lh 1.0 | Bricolage 450 · wdth 88 · 60px | Fraunces Italic 360 · opsz 144 · SOFT 60 | Fraunces 300 | BVP 400 · 17/1.66 |

Caption 13,5px. Nút 15px weight 600. Mobile thu nhỏ bằng `clamp()`. Tiêu đề dùng `text-wrap: balance` để tránh chữ mồ côi.

Line-height tiêu đề không dưới 1.0. Ở 0,9 như V5, dấu hỏi và dấu ngã của chữ hoa (Ẩ, Ỗ, Ữ) dễ chạm phần chân chữ của dòng trên. Xem dòng chữ hoa “ĐẶT LỊCH • ƯU ĐÃI • NỘI THẤT Ở HUẾ” ở mỗi phương án.

## Giấy phép và tự host

| Font | Giấy phép | Tiếng Việt | Tự host |
|---|---|---|---|
| Be Vietnam Pro | SIL OFL 1.1 | Có (thiết kế cho tiếng Việt) | Có, next/font tải lúc build, không gọi Google khi chạy |
| Inter | SIL OFL 1.1 | Có | Có |
| Manrope | SIL OFL 1.1 | Có (đã kiểm tra subset `vietnamese` trong dữ liệu next/font) | Có |
| Bricolage Grotesque | SIL OFL 1.1 | Có | Có |
| Fraunces | SIL OFL 1.1 | Có | Có |

OFL cho phép dùng thương mại, nhúng vào website, không phải trả phí và không cần ghi công trên giao diện.

## Dung lượng font (đo thật trong Chromium, đơn vị KB woff2)

| Phương án | Tổng | Chi tiết |
|---|---|---|
| A | 316 | BVP 99 · Inter 217 |
| B | 121 | BVP 74 · Manrope 47 |
| C | 276 | BVP 74 · Bricolage 202 |
| D | 606 | BVP 74 · Fraunces 532 |
| E | 808 | BVP 74 · Bricolage 202 · Fraunces 532 |

Lab giữ đủ trục biến thiên (Inter opsz; Bricolage opsz và wdth; Fraunces opsz, SOFT, cả thường và nghiêng) để thử. Bản chính thức nên:
- Fraunces: chỉ giữ italic, bỏ trục SOFT, cố định một hai weight.
- Bricolage: giữ wdth chỉ khi dùng số hẹp; nếu không, bỏ trục này.
- Chỉ preload font của tiêu đề Hero. Các font khác dùng `display: swap` với fallback đã chỉnh metrics (next/font tự làm).

Giai đoạn 2 (trang `/vi/v6`, Lighthouse): font tổng khoảng 200 KB. Bricolage biến thiên (wght + opsz) khoảng 119 KB gồm Latin, Latin mở rộng và tiếng Việt; Be Vietnam Pro 400/500/600 khoảng 68 KB; Fraunces nghiêng 16 KB.

### Bản cắt Fraunces Italic

Bản Google của Fraunces nghiêng là font biến thiên (khoảng 185 KB cho Latin + tiếng Việt), dù chỉ dùng một độ đậm. V6 dùng bản tự cắt `src/components/v6/site/font/fraunces-italic-vi.woff2` (16 KB):
- fontTools 4.69: `instantiateVariableFont` tại opsz 96, wght 400, SOFT 50, gộp file Latin và tiếng Việt, rồi subset.
- Giữ: a–z, A–Z, 0–9, dấu câu, mọi chữ tiếng Việt hoa và thường (kể cả Đ đ). Tính năng: kern, liga, ccmp, locl, mark, mkmk.
- Giấy phép OFL 1.1 cho phép sửa đổi; ghi chú trong `font/README.md`. Nếu thêm ký tự mới, cắt lại bằng cách trên.

CLS: ba trang direction preload đúng font của route nên CLS = 0. Lab cố ý không preload, nên CLS cao hơn (0,005–0,2). Không lấy số này làm số của trang thật.

## Sẵn sàng cho tiếng Nhật

Không font nào ở trên có chữ Nhật (kana, kanji).
- Đề xuất: Noto Sans JP (OFL, có trong next/font) cho phần thân chữ Nhật ở trang `/ja`. Tiêu đề Latin vẫn dùng họ chữ đã chọn.
- Chỉ tải ở `/ja`: font Nhật nặng hơn nhiều so với Latin. Chia subset theo unicode-range để mỗi trang chỉ tải ký tự cần.
- Line-height chữ Nhật cần 1,7–1,8. Tiếng Nhật không nên dùng tracking âm như tiêu đề Latin.
- Chưa dựng trang thử tiếng Nhật (V5-014 vẫn mở).
