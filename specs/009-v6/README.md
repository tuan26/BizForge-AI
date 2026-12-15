# BizForge V6 · Giai đoạn 1: Art Direction và Typography

Trạng thái giai đoạn 1: **đã xong**. Founder chọn hướng C + A (70/30) và hệ chữ C. Giai đoạn 2 (trang chủ `/vi/v6`): xem `phase2.md` và `design-system.md`. V5 giữ nguyên để so sánh. File V5 duy nhất được sửa là `LivePreview.tsx`: thêm tham số `home` (mặc định `v5`), V5 vẫn chạy như cũ.

## Trang xem trực tiếp (preview, có mật khẩu như V3/lab, noindex)

| Trang | Nội dung |
|---|---|
| `/vi/v6` | **Trang chủ V6 (giai đoạn 2)** |
| `/vi/v6/mau/[mã]` | Trang chi tiết mẫu V6 |
| `/vi/v6/typography` | Typography Lab: 5 phương án A–E trên cùng nội dung, ảnh, bố cục. Chọn bằng nút A–E (hoặc `#a`…`#e` trên URL). |
| `/vi/v6/typography/compare` | 5 phương án xếp chồng trên cùng 3 dòng để so nhanh. |
| `/vi/v6/direction/a` | Direction A: Swiss Creative Studio |
| `/vi/v6/direction/b` | Direction B: Human Editorial |
| `/vi/v6/direction/c` | Direction C: Expressive BizForge |

Ảnh chụp desktop 1440 và mobile 390 (toàn trang và màn đầu): `screens/`. Nghiên cứu: `research.md`. Typography chi tiết: `typography.md`.

## 1. Điều tra Showroom trống (V5-001, P1)

**Kết luận: Showroom không trống với người dùng thật. Ảnh toàn trang trống vì ảnh mẫu được tải lười (`loading="lazy"`) và công cụ chụp toàn trang không cuộn trang.**

Cách kiểm tra: mở `/vi/v5` mới hoàn toàn (không có trạng thái cũ), không cuộn, chụp toàn trang, đếm trong DOM.

| Kiểm tra | 1440px | 390px | Ghi chú |
|---|---|---|---|
| Số thẻ mẫu được render | 8/8 | 8/8 | Dữ liệu catalog có đủ |
| Bộ lọc mặc định | “Tất cả · 8 mẫu” | như trên | Không có bộ lọc rỗng |
| Empty state hiển thị | Không | Không | |
| Độ mờ (scroll reveal) | opacity 1 | opacity 1 | Không có hiệu ứng ẩn chờ cuộn |
| Trạng thái lưu từ lần trước | Không có | Không có | Showroom không dùng localStorage/URL |
| **Ảnh mẫu đã tải khi không cuộn** | **3/8** | **0/8** | **Nguyên nhân** |

Ảnh `investigation/v5-showroom-noscroll-1440.jpg`: tiêu đề, bộ lọc, tên mẫu đều có, nhưng TSUGU và Hạt Chữ chỉ còn ô xám `#EDECE7`. Ở 390px cả 8 ô đều xám. Khi cuộn thật, trình duyệt tải ảnh trước khi thẻ vào màn hình, nên người dùng thấy đủ.

Tuy vậy, ô xám trống **trông như trang chưa tải xong**. Đó vẫn là lỗi thiết kế. Đề xuất sửa trong giai đoạn 2:
1. 3–4 thẻ đầu tải ngay (`loading="eager"`, `fetchpriority="low"`), các thẻ sau vẫn tải lười.
2. Thay ô xám bằng placeholder có nội dung: dải màu palette của mẫu và tên thương hiệu. Khi ảnh chưa kịp tải, thẻ vẫn có hình.
3. Thêm vào bộ QA: chụp không cuộn phải thấy ≥ 4 ảnh thật hoặc placeholder có màu.

## 2. Điều tra Quy trình (V5-004, P1)

| Đo trên V5 | 1440×900 | 390×844 |
|---|---|---|
| Chiều cao section Quy trình | 3.128px (3,5 màn hình) | 3.090px (3,7 màn hình) |
| Mỗi bước | 702px (`min-h: 78vh`) | 592–773px (`min-h: 60vh` + hình minh hoạ riêng) |

- **Desktop:** cột chữ mỗi bước chỉ khoảng 200px nội dung, còn lại là khoảng trắng để hình minh hoạ sticky bên trái kịp đổi. Trong ảnh chụp toàn trang, phần sticky chỉ hiện một lần ở đầu, nên ba bước sau trông như khoảng trắng trống. Khi cuộn thật, hình có đổi theo bước, nhưng 3,5 màn hình cho 4 bước vẫn quá dài.
- **Đo thử:** giảm `min-h` xuống 50vh thì section còn 2.120px, ngắn hơn **32%**. Mỗi bước vẫn đủ chỗ cho hình sticky đổi trạng thái.
- **Mobile:** chiều cao đến từ nội dung (mỗi bước có hình minh hoạ cao ~300px), không phải `min-h`. Bỏ `min-h` không ngắn đi (0%). Cần thiết kế lại: hình minh hoạ nhỏ hơn hoặc một hình sticky trên cùng đổi theo bước. Sẽ đo lại trong giai đoạn 2.
- Mỗi bước đã có hình minh hoạ riêng (phiếu phân tích, khung → thiết kế, điện thoại có nút duyệt, checklist bàn giao). Giai đoạn 2 giữ ý này, chỉ rút ngắn nhịp.

## 3. Ba hướng Art Direction

Cả ba giữ Hero A+C của V5 (dải mẫu CSS 3D kéo được, không WebGL), cùng nội dung đề xuất. Khác nhau ở bố cục, nhịp, hệ chữ và chi tiết đồ hoạ, không chỉ font và màu.

| | A · Swiss Creative Studio | B · Human Editorial | C · Expressive BizForge |
|---|---|---|---|
| Ý tưởng | Lưới 12 cột hiện ra mờ, chữ to nhưng weight 400–500, lệch có chủ đích, cam chỉ làm tín hiệu | Như một tạp chí: masthead, tiêu đề căn giữa, cụm serif nghiêng, chữ cái đầu lớn, hình có chú thích, colophon | Đuôi sóc thành hệ đồ hoạ: gạch chân xoắn, con dấu xoay, loader, khung icon, chú sóc nhìn theo con trỏ |
| Hệ chữ đang thử | Manrope + Be Vietnam Pro | Be Vietnam Pro + Fraunces | Bricolage Grotesque (trục wdth) + Be Vietnam Pro |
| Nền | Trắng, kẻ đen | Giấy ấm #F7F4EE | Trắng → section đen như Footer V5 |
| Hợp với | Cảm giác studio chuyên nghiệp, chính xác | Cảm giác gần gũi, có người viết | Thương hiệu khách nhận ra ngay, giọng riêng |
| Rủi ro | Dễ lạnh, giống nhiều studio châu Âu | Nhẹ phần “công nghệ”, Fraunces nặng (xem bên dưới) | Dùng quá tay thành hoạt hình; cần tiết chế |
| Nhận diện con sóc | Chỉ logo | Logo + chữ ký colophon | Hệ motif đầy đủ |
| CLS (1440 / 390) | 0 / 0 | 0 / 0 | 0,0005 / 0 |

## 4. Typography Lab: tóm tắt (chi tiết trong `typography.md`)

| Phương án | Cặp chữ | Font tải trong lab* | Nhận xét ngắn |
|---|---|---|---|
| A | Be Vietnam Pro + Inter | 316 KB | Dấu chuẩn nhất, nhưng ít cá tính; Inter làm phần đọc không hơn Be Vietnam Pro |
| B | Manrope + Be Vietnam Pro | **121 KB** | Nhẹ nhất, gọn, sạch; ở cỡ 100px hơi trung tính, “SaaS” |
| C | Bricolage + Be Vietnam Pro | 276 KB | Cá tính nhất trong nhóm sans; số hẹp (wdth 75) là chi tiết riêng |
| D | Be Vietnam Pro + Fraunces | 606 KB | Ấm, editorial; Fraunces đủ dấu Việt nhưng rất nặng khi giữ đủ trục |
| E (đề xuất thêm) | Bricolage + Fraunces + Be Vietnam Pro | 808 KB | Gộp C và D; đẹp nhất trên ảnh nhưng nặng nhất |

\* Tổng woff2 đo thật trên trình duyệt (Chromium, lab tải đủ trục biến thiên và các subset latin, latin-ext, vietnamese). Bản chính thức sẽ cắt trục và weight không dùng, nên nhẹ hơn. Ví dụ Fraunces chỉ giữ italic với một weight. Số sau khi cắt sẽ đo trong giai đoạn 2, chưa có ở đây.

Phát hiện quan trọng: **V5 vốn đã dùng Bricolage Grotesque.** Phương án C dùng cùng họ chữ đó nhưng khác cách dùng: weight 600 cho Hero, 450 + trục hẹp cho section, 300 cho cụm câu nhấn, số hẹp. Trên lab nó đã khác V5 rõ rệt. Điều này xác nhận nhận định của Founder: vấn đề là cách dùng chữ (một công thức đậm, hai dòng cho mọi tiêu đề), không phải tên font.

## 5. Đề xuất (để Founder quyết định)

**Hướng: C · Expressive BizForge làm nền**, lấy kỷ luật lưới của A cho Showroom và Bảng giá, và chỉ một hai chỗ có giọng editorial của B (câu triết lý, Footer).
- Footer V5 là phần Founder chấm cao nhất (92). Hướng C kéo tinh thần đó lên đầu trang, đúng yêu cầu “lấy Footer làm tiêu chuẩn”.
- Đuôi sóc là chi tiết đồ hoạ độc quyền duy nhất BizForge đang có (V5-005, V5-007). A và B không khai thác nó.

**Hệ chữ: C (Bricolage + Be Vietnam Pro) làm hệ chính.** Thêm Fraunces Italic (như E) chỉ khi Founder muốn chất editorial, giới hạn ở câu triết lý và chữ số trang trí, sau khi cắt còn một style. Đổi chữ đọc từ Inter Tight (V5) sang Be Vietnam Pro, vì font này được thiết kế cho tiếng Việt, dấu thanh đặt cân và rõ hơn ở cỡ 16–17px.

Đây là đề xuất, không phải quyết định. Founder xem trực tiếp 3 direction và 5 phương án chữ rồi chọn.

## 6. Nội dung đề xuất (chưa duyệt)

Các câu dưới đây chỉ dùng trong trang thử nghiệm, chưa thay vào V5.
- Hero: “Bấm thử website trước khi bạn quyết định.” Thay “Website khác biệt. Kinh doanh bứt phá.”, vì câu cũ dùng hai từ Founder muốn tránh.
- Triết lý (lấy từ Founder): “Website đẹp là điểm bắt đầu. Website mang lại khách hàng mới là mục tiêu.”
- Ba nguyên tắc: “Hỏi về khách hàng của bạn trước khi hỏi về màu sắc.” / “Mỗi trang có một việc.” / “Thấy bản mẫu chạy thật trước khi trả tiền.” Cả ba mô tả quy trình đã có trên V5, không thêm cam kết mới.
- Liên hệ: “Hãy kể cho chúng tôi về doanh nghiệp của bạn.”
- Không có số liệu, khách hàng, testimonial hay thành tích nào. Giá lấy từ cấu hình, không đổi, vẫn ghi “đề xuất, chờ duyệt”.

## 7. QA đã chạy (giai đoạn 1)

| Kiểm tra | Kết quả |
|---|---|
| Trang mới × 7 khổ (1920/1440/1280/1024/768/390/360): status, tràn ngang, lỗi console | 35/35 PASS |
| Hồi quy V3, V4, V5, trang chi tiết V5 × 7 khổ | 28/28 PASS (V5 không đổi file nào) |
| V3 interact | 14/14 PASS |
| axe-core (lab #c, #d, compare, 3 direction × 1440/390; 390 chạy với reduced motion) | 0 vi phạm |
| CLS khi font tải xong: 3 direction | 0–0,0005 (preload đúng font của từng route) |
| CLS lab | 0,005–0,2. Lab cố ý không preload để đo dung lượng từng phương án, và đổi phương án sau khi tải. Không phải số của trang thật. |
| Bàn phím | Tab đi qua nút chọn phương án / direction, có focus ring |
| Business Engine (`tools/scan` npm test) | 17/17 PASS |
| tsc, eslint | Sạch |

Chưa làm hoặc không làm được:
- Firefox và WebKit chưa cài trong môi trường. Em không cài thêm vì quy định dùng đúng Playwright có sẵn. Chưa kiểm thử Safari thật hay điện thoại thật.
- Chưa đo FPS animation và Lighthouse cho các trang thử nghiệm. Sẽ đo trên bản V6 thật ở giai đoạn 2.
- Typography tiếng Nhật mới ở mức đề xuất (Noto Sans JP), chưa dựng trang thử.
