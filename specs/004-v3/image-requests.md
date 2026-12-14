# Danh sách ảnh cho Founder tạo bằng ChatGPT (V3)

**Cách giao:** lưu đúng tên file vào `assets/library/inbox/` (hoặc gửi trong chat). Claude sẽ ghi metadata bằng `assets/library/ingest.py`, rồi xuất WebP nhiều kích thước vào `apps/website/public/concepts/<tên>-<rộng>.webp`. Ảnh được giữ **đúng tên đang dùng** nên không phải sửa code; chỉ cần build lại và deploy lại preview.

**Áp dụng cho mọi ảnh trên website:** photorealistic, ánh sáng tự nhiên, màu trong (không bệt, không xám đục), có điểm đen sâu, không chữ, không logo, không watermark, không mặt người. Xuất PNG ở độ phân giải cao nhất ChatGPT cho phép. Nếu ảnh ra nhỏ hơn mức tối thiểu, cứ gửi; Claude sẽ báo nếu bị vỡ.

## A. Homepage BizForge (ưu tiên 1)

Hero Homepage đang dùng ảnh chụp màn hình thật của các concept. Vì vậy, khi ảnh Sương đẹp hơn (mục B), Homepage cũng đẹp lên. Các mục dưới đây là **tham khảo thiết kế** để Founder chọn hướng "WOW". Claude sẽ dựng lại theo concept được chọn và không tự redesign trước.

| # | File | Dùng để | Tỷ lệ / kích thước |
|---|---|---|---|
| A1 | `assets/library/inbox/home-hero-concept-1.png`, `-2`, `-3` | Mockup màn hình đầu Homepage (desktop), không đưa lên web | 16:10, 1920×1200 |
| A2 | `assets/library/inbox/home-hero-mobile-concept.png` | Mockup hero trên điện thoại | 9:19.5, 1170×2532 |
| A3 | `assets/library/inbox/logo-squirrel-ref-1.png`, `-2`... | Ý tưởng logo sóc. Claude vẽ lại thành vector, không dùng ảnh bitmap làm logo | 1:1, 1024×1024 |

**Prompt A1** (đổi phần trong ngoặc vuông để có 3 biến thể):
`Website homepage hero design mockup, desktop 1920x1200, for "BizForge", a Vietnamese digital studio that builds websites for small businesses. Pure white background, one strong orange accent #F97316, near-black text. Huge expressive headline in Vietnamese "Website giúp doanh nghiệp bứt phá." set in a bold modern grotesque, tightly tracked, spanning most of the width, [variant 1: headline overlapping a horizontal strip of 3 tilted website screenshots of a skincare shop, a spa and a restaurant | variant 2: editorial asymmetric grid, headline left, tall cropped website screenshots stacked like a collage on the right, small orange labels | variant 3: giant headline full width, below it an infinite marquee of website screenshots in rounded frames]. Small top navigation, one orange call-to-action button. Premium creative-studio feel like Awwwards winners, generous whitespace, crisp, no stock people, no fake client logos, no testimonials.`

**Prompt A2:** dùng lại prompt A1 với biến thể đã chọn, thay `desktop 1920x1200` bằng `mobile phone screen 1170x2532`.

**Prompt A3:**
`Minimal vector logo mark of a squirrel for a tech-and-craft studio called BizForge, geometric, built from a few confident curves, the bushy tail forming a spiral or a "B", single colour orange #F97316 on white, flat, no gradients, no text, works at 16px, centered, plenty of margin`

## B. Concept Sương: mỹ phẩm (ưu tiên 1)

Nhận diện chung cho bộ ảnh Sương:
- Đá travertine kem.
- Tường trắng ngà.
- Bóng lá in mềm trên tường.
- Chai thuỷ tinh mờ, nắp đồng xước (brushed brass).
- Tông kem, xanh xô thơm nhạt.
- Nắng sáng xiên từ phải.

Ba sản phẩm phải giống nhau về chất liệu để thành một bộ.

| # | File (thay ảnh hiện tại) | Vị trí trên trang | Tỷ lệ / kích thước tối thiểu | Bố cục |
|---|---|---|---|---|
| B1 | `assets/library/inbox/cos-hero.png` | Hero tràn màn hình | **16:9**, 2400×1350 (lý tưởng 3000×1688) | **45% bên trái để trống** (tường sáng) cho tiêu đề. Cụm 3 sản phẩm nằm trong khoảng **55–75% chiều ngang**, vì điện thoại chỉ cắt dải ở quanh 62% |
| B2 | `assets/library/inbox/cos-serum.png` | Thẻ sản phẩm Serum và khu "Nghi thức hai phút" | **4:5**, 1600×2000 | Chai serum ở giữa, cao ~55% khung, hơi thấp hơn tâm |
| B3 | `assets/library/inbox/cos-cream.png` | Thẻ sản phẩm Kem dưỡng | **4:5**, 1600×2000 | Hũ kem ở giữa, cao ~40% khung |
| B4 | `assets/library/inbox/cos-mist.png` | Thẻ sản phẩm Xịt khoáng | **4:5**, 1600×2000 | Chai xịt cao ~60% khung, vài giọt sương trên thân |
| B5 | `assets/library/inbox/cos-ritual.png` (tuỳ chọn) | Thay ảnh serum ở khu "Nghi thức" | **4:5**, 1600×2000 | Tay (không lộ mặt) nhỏ serum lên mu bàn tay, nằm ở nửa dưới khung |

**Prompt B1:**
`Photorealistic wide editorial still life for a premium natural skincare brand: a frosted glass serum dropper bottle, a frosted white cream jar and a tall frosted mist bottle, all with brushed brass caps, arranged on stacked pale travertine blocks of different heights, placed in the right-center of the frame (between 55% and 75% from the left), the left 45% of the frame is calm warm off-white wall with soft leaf shadows, morning sunlight from the right, crisp detail, rich but soft contrast with deep shadow accents, cream, sand and pale sage palette, magazine quality, no text, no logo, 16:9`

**Prompt B2 / B3 / B4** (dùng một mẫu, chỉ đổi phần trong ngoặc):
`Photorealistic premium skincare product photo of [a frosted glass serum bottle with a brushed brass dropper | a frosted white glass cream jar with a brushed brass lid | a tall frosted glass facial mist bottle with a brushed brass pump and tiny water droplets], standing on a pale travertine block, warm off-white wall with soft leaf shadows, morning sunlight from the right, crisp product edges, gentle deep shadows, cream and pale sage palette, shallow depth of field, editorial like Aesop or Byredo campaigns, no text, no logo, vertical 4:5, product centered slightly below middle`

**Prompt B5:**
`Close-up of a hand applying one drop of golden serum from a frosted glass dropper with a brass collar onto the back of the other hand, linen sleeve, soft window daylight from the right, warm neutral tones, crisp, premium skincare editorial, no face, no text, vertical 4:5, hands in lower half, calm light background above`

## C. Concept Mộc: nhà hàng (ưu tiên 2, làm sau khi duyệt A và B)

Ảnh Mộc hiện tại là render Blender và chưa đạt chất lượng thương mại. Cần ảnh món ăn thật, hấp dẫn.

| # | File | Vị trí | Tỷ lệ / kích thước | Bố cục |
|---|---|---|---|---|
| C1 | `assets/library/inbox/res-hero.png` | Hero tràn màn hình | 16:9, 2400×1350 | Món chính nằm trong **25–45% chiều ngang**, vì điện thoại cắt quanh 35% |
| C2 | `assets/library/inbox/res-bowl.png` | Ảnh tràn ngang có hộp chữ đè ở **góc dưới trái** | 16:9, 2400×1350 | Món nằm ở nửa trên và bên phải. Góc dưới trái tối, trống |

**Prompt C1:**
`Editorial food photography for a modern Vietnamese fine-dining restaurant: a celadon bowl of steaming jasmine rice, a small clay pot of caramelized braised fish, fish sauce with sliced red chili, fresh herbs, on a deep red lacquer tray on dark wood, warm late-afternoon side light from the left, appetizing glossy textures, rich clean colors, main dishes between 25% and 45% from the left, darker calm space on the right, magazine quality, no text, 16:9`

**Prompt C2:**
`Three-quarter overhead editorial photo of an elegant plated Vietnamese dish: grilled prawns on pomelo salad with herbs and toasted peanuts on a handmade dark ceramic plate, chopsticks on a ceramic rest, linen napkin, warm window light, appetizing fresh colors, dish in the upper right, darker empty area in the lower left, no text, 16:9`

## D. Concept Lặng: spa (hoãn)
Giữ ảnh hiện tại cho đến khi Founder quyết định.
