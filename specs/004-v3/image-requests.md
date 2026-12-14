# Yêu cầu ảnh cho Founder tạo bằng ChatGPT (V3)

Cách giao: thả file vào `assets/library/inbox/` (hoặc gửi trong chat), Claude sẽ chạy `assets/library/ingest.py` để ghi metadata và đưa vào site.
Quy ước chung cho mọi prompt: *photorealistic editorial product/food photography, natural daylight, clean and airy, no text, no logo, no watermark, no people's faces*. Xuất PNG hoặc JPG chất lượng cao nhất có thể.

## Ưu tiên 1: hoàn thiện concept Sương (concept được chọn để duyệt trước)

### 1. `suong-cream.png`
- **Mục đích:** thẻ sản phẩm "Kem dưỡng Ẩm mượt" trong lưới sản phẩm (ảnh hiện tại là bản cắt tạm, độ phân giải thấp).
- **Ngành:** mỹ phẩm thiên nhiên. **Creative direction:** tối giản, sáng, cao cấp kiểu Aesop/Byredo nhưng ấm hơn.
- **Tỷ lệ / kích thước:** 4:5, tối thiểu 1600×2000.
- **Chủ thể:** hũ kem ở giữa, chiếm khoảng 45% chiều cao khung, đặt hơi thấp hơn tâm.
- **Khoảng trống cho chữ:** không cần (chữ nằm dưới ảnh).
- **Màu & ánh sáng:** nền đá travertine kem nhạt #EEEDE8, nắng xiên qua lá tạo bóng mềm, nắp màu đồng mờ (brushed brass), không bóng loáng.
- **Prompt:** `Photorealistic product photo of a minimal frosted white glass cream jar with a brushed brass lid, standing on a pale travertine stone block, soft morning sunlight casting delicate leaf shadows across a warm off-white wall, airy, calm, premium skincare editorial, muted cream and sage tones, shallow depth of field, no text, no logo, 4:5 vertical composition, product centered slightly low`

### 2. `suong-mist.png`
- **Mục đích:** thẻ sản phẩm "Xịt khoáng Sương sớm".
- **Tỷ lệ / kích thước:** 4:5, tối thiểu 1600×2000. **Chủ thể:** chai xịt thuỷ tinh mờ cao, ở giữa, chiếm khoảng 60% chiều cao.
- **Màu & ánh sáng:** giống ảnh 1 để đồng bộ bộ sản phẩm; thêm vài giọt sương nhỏ trên thân chai.
- **Prompt:** `Photorealistic product photo of a tall frosted glass facial mist spray bottle with a brushed brass pump, tiny water droplets on the glass, on a pale travertine block, soft natural morning light with leaf shadows on an off-white wall, clean minimal premium skincare editorial, cream and soft sage palette, no text, no logo, 4:5 vertical, product centered`

### 3. `suong-ritual.png` (tuỳ chọn)
- **Mục đích:** ảnh khu "Nghi thức hai phút". **Tỷ lệ:** 4:5, tối thiểu 1600×2000.
- **Chủ thể:** tay người (không lộ mặt) nhỏ 2–3 giọt serum lên mu bàn tay, ở nửa dưới khung. Nửa trên để trống nền sáng.
- **Prompt:** `Close-up of a hand gently applying a drop of golden serum from a glass dropper onto the back of the other hand, soft daylight by a window, linen sleeve, warm neutral tones, clean airy skincare editorial, no face, no text, 4:5 vertical`

## Ưu tiên 2: thay toàn bộ ảnh nhà hàng Mộc (ảnh Blender hiện tại chưa đạt)

### 4. `moc-hero.png`
- **Mục đích:** hero bên phải trang Mộc (khung dọc chiếm 58% bề ngang màn hình).
- **Ngành:** fine dining Việt. **Creative direction:** biên tập, ấm, hấp dẫn, như ảnh tạp chí ẩm thực.
- **Tỷ lệ / kích thước:** 4:5, tối thiểu 1600×2000.
- **Chủ thể:** bát cơm gạo mới bốc hơi nhẹ cạnh đĩa cá kho tộ và chén nước mắm ớt, ở 2/3 dưới khung.
- **Khoảng trống:** góc trên trái nên tương đối trống.
- **Màu & ánh sáng:** khay sơn mài đỏ son sâu #7A1A14, bát men ngọc (celadon), nắng chiều xiên từ trái, tương phản mềm, màu trong không đục.
- **Prompt:** `Editorial food photography of a modern Vietnamese tasting menu: a celadon bowl of freshly cooked jasmine rice with gentle steam, a small clay pot of caramelized braised fish, a dish of fish sauce with sliced red chili, on a deep red lacquer tray, warm late-afternoon side light, appetizing, rich but clean colors, shallow depth of field, premium restaurant magazine style, no text, 4:5 vertical, subject in lower two-thirds`

### 5. `moc-course.png`
- **Mục đích:** ảnh full-bleed khu "Món thứ chín" (có hộp chữ đè ở góc dưới trái).
- **Tỷ lệ / kích thước:** 16:9, tối thiểu 2400×1350. **Chủ thể:** nằm ở 1/2 bên phải; nửa trái và góc dưới trái trống, tối hơn một chút.
- **Prompt:** `Overhead three-quarter view of an elegant plated Vietnamese dish: grilled prawns on pomelo salad with herbs and toasted peanuts on a handmade ceramic plate, chopsticks on a ceramic rest, linen napkin, warm natural window light, restaurant editorial photography, appetizing fresh colors, subject on the right half, calm negative space on the left, no text, 16:9`

## Ưu tiên 3: bổ sung cho Lặng (hoãn được)

### 6. `lang-room.png`
- **Mục đích:** ảnh không gian phòng trị liệu. **Tỷ lệ:** 16:9, tối thiểu 2400×1350.
- **Chủ thể:** giường trị liệu phủ linen ở 2/3 phải. Bên trái là cửa sổ mành gỗ.
- **Prompt:** `Serene private spa treatment room in Da Lat, massage bed with natural linen, warm wood slatted window blinds casting striped sunlight, pine forest visible outside, stone and clay textures, calm warm neutral palette, architectural interior photography, no people, no text, 16:9`

## Không cần ảnh cho Homepage BizForge
Homepage V3 dùng ảnh chụp màn hình thật của các concept site, nên không cần tạo thêm ảnh.

## Nếu muốn dùng ChatGPT cho logo
Logo V3 đã vẽ vector (`brand/v3/logo/board.png`). Nếu Founder muốn so sánh với một bản mascot do ChatGPT tạo, hãy xuất ở dạng ảnh tham khảo. Claude sẽ vẽ lại thành vector sạch, vì ảnh bitmap từ AI không dùng trực tiếp được làm logo.
