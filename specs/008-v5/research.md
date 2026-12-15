# V5 · Nghiên cứu website tham khảo (2026-12-15)

**Cách làm:** mở trực tiếp từng trang bằng Chromium (Playwright), chụp desktop 1440×900 (màn đầu và sau khi cuộn ~1800px) và mobile 390×844. Đọc font, cỡ h1 và số canvas WebGL trong trang. Ảnh lưu ở `research/shots/<site>-d.jpg | -d2.jpg | -m.jpg`.

- Tất cả chỉ để học bố cục, nhịp, cách trình diễn.
- Không sao chép mã, logo, ảnh hay nội dung.
- Không vượt CAPTCHA hay bước kiểm tra chống bot.

## Trang đã chụp được (19)

| Trang | Font chính | Quan sát | BizForge áp dụng gì ở V5 |
|---|---|---|---|
| Locomotive (locomotive.ca) | Helvetica Now Display + logo serif riêng | Ảnh full-bleed đỏ, chữ thương hiệu cực lớn ở góc dưới, nav tối giản | Footer kết bằng wordmark tràn ngang màn hình |
| Clay (clay.global) | Universal Sans | Một vật thể 3D duy nhất, tiêu đề 74px, rất nhiều khoảng trống | Hero chỉ giữ một điểm nhấn thị giác, không thêm hình trang trí |
| Instrument (instrument.com) | Instrument Sans/Serif | Wordmark chiếm trọn chiều ngang, video ngay dưới | Ý tưởng chữ cực lớn cho Hero B và footer |
| makemepulse | Biotif + Beatrice Display | Chữ mảnh cỡ 105px xếp bậc thang, nền tối | Bố cục bất đối xứng của Hero B (dòng 1 trái, dòng 2 phải) |
| Cuberto | Suisse Intl | Tiêu đề giữa 81px, ngay dưới là khung video lớn bo góc | Showroom: mẫu lớn đi trước, chữ đi sau |
| GSAP (gsap.com) | Mori | Chữ "Animate anything" khổng lồ có nhân vật chen vào chữ | Chuyển động có chủ đích, gắn với nội dung |
| Framer Marketplace | Walsheim, Inter | Mega-filter theo ngành (Portfolio, Agency, Health…), lưới template, giá trên thẻ | Showroom: chip ngành có số lượng, tìm kiếm, lọc gói |
| Studio Showcase (Nhật) | Inter, Domine | Bức tường ảnh website nghiêng nhiều cột, câu giới thiệu ở giữa, lọc theo thể loại ở đáy | Hero C (bức tường mẫu trôi) và phần C trong hero A+C |
| Three.js (threejs.org) | Roboto Mono | Lưới dày đặc các dự án | Showroom phải chịu được 100–200 mẫu: dữ liệu từ catalog, phân trang |
| React Bits | Geist | Demo chạy thật ngay trên trang chủ | Cho bấm thử mẫu thật ngay ở hero, không chỉ ảnh |
| Pentagram | Plain | Slider dự án lớn, chữ rất nhỏ | Tránh: chữ phụ quá nhỏ (V4 bị góp ý điểm này) |
| Apple | SF Pro | Một sản phẩm giữa màn hình, 2 CTA rõ | Mỗi màn hình chỉ một hành động chính |
| Stripe, Linear | (CSS/ảnh nằm trên máy chủ khác, chưa được mở) | Chỉ thấy khung HTML, không đánh giá được giao diện | Không dùng làm căn cứ |
| MONA Media (đối thủ VN) | Be Vietnam Pro | Nền tím không gian, minh hoạ 3D phi hành gia, số liệu "1.740+ dự án" | Khác biệt: BizForge cho bấm thử mẫu chạy thật thay vì minh hoạ và con số. Không dùng số liệu chưa có |
| Resn | Fort | Khối đa giác 3D tối, chữ mảnh | Tham khảo không khí cho Hero A |
| Lusion, Immersive Garden | Aeonik, PS Times | Chỉ chụp được màn hình chờ "000". Mô hình 3D nằm trên máy chủ khác chưa được mở | Ghi nhận, không đánh giá |
| BASIC/DEPT | Scto Grotesk | Ảnh dự án nằm trên cdn.sanity.io (chưa được mở), chỉ thấy chữ | Ghi nhận, không đánh giá |

## Không truy cập được

| Trang | Lý do |
|---|---|
| Awwwards | Từ chối kết nối |
| Godly | Chuyển sang tên miền khác |
| Codrops | Bước kiểm tra chống bot của Cloudflare, không vượt |
| Active Theory | Trả về "Not supported" với trình duyệt headless |
| Dogstudio, Unseen, 14islands, Studio Freight | Proxy hoặc tên miền chuyển hướng chưa được mở |
| OBYS | Tên miền không phân giải được |
| Hello Monday | Trang trống |

Ngoài 19 trang trên, Reference Library (`specs/007-reference-library`) có 111 site đoạt giải CSS Design Awards đã phân loại.

## Kết luận dùng cho V5

1. Site agency hàng đầu đều có một chữ ký thị giác: wordmark khổng lồ, một vật thể 3D, hoặc bức tường dự án. BizForge chọn **bức tường mẫu website chạy thật**, vì đó là chính sản phẩm đang bán.
2. Chữ phụ của họ thường nhỏ (11–13px). Với khách hàng SME Việt Nam, V5 giữ chữ phụ ≥ 14–15px và vùng bấm ≥ 44px.
3. Hiệu ứng nặng (Lusion, Immersive Garden) đổi lấy thời gian tải. V5 dùng 3D bằng CSS cho trang chủ (Lighthouse mobile 98) và để WebGL ở concept A cho anh so sánh.
