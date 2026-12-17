# Design Level Quality Standard + audit 33 mẫu (17/12)

Mục đích: khách nhìn và trải nghiệm được khác biệt giữa Starter 2.990.000đ, L1 5.990.000đ, L2 8.990.000đ, L3 12.990.000đ, L4 từ 19.990.000đ. Giá giữ nguyên.

## 1. Tiêu chuẩn từng cấp

| Cấp | Phải có | Không đủ để xếp vào cấp này |
|---|---|---|
| Starter | Bố cục rõ, chữ dễ đọc, responsive tốt, hình minh hoạ sạch, hiệu ứng cơ bản, chức năng kinh doanh chạy được | — (không cố tình làm xấu) |
| L1 Premium Design | Art direction riêng; hình ảnh sản phẩm/không gian thật hoặc render chất lượng ảnh chụp; hệ màu và typography riêng (cặp chữ có chủ đích, cỡ chữ lớn, nhịp editorial); chi tiết nhỏ (đường kẻ, số liệu, chú thích ảnh) | Starter thêm trang/section; hình minh hoạ vector phẳng dạng icon |
| L2 Creative Motion | Chất lượng L1 + chuyển động kể chuyện: cuộn điều khiển câu chuyện (pin/scrub), chữ động, chuyển cảnh, cuộn ngang, parallax nhiều lớp, hé lộ ảnh, trình diễn sản phẩm tương tác, micro-interaction có lý do | Fade-in, hover, smooth scroll, marquee, parallax một lớp |
| L3 Selective 3D | Chất lượng L1/L2 + 3D có giá trị bán hàng: xem 360°, đổi màu/vật liệu, camera dẫn tới chi tiết, khám phá sản phẩm. Mô hình đủ chi tiết (vát cạnh, đường may, vân gỗ), ánh sáng HDRI, bóng tiếp xúc, tone mapping, bố cục như ảnh sản phẩm | Khối hộp bo góc + màu trơn; 3D đặt trong ô không có câu chuyện |
| L4 Immersive 3D | Toàn trang là một không gian 3D thống nhất: camera theo cuộn qua nhiều cảnh, chuyển cảnh liền mạch, shader riêng, chữ kết hợp không gian, tương tác với môi trường; bản dự phòng cho máy yếu và giảm chuyển động | Nhiều mô hình hơn L3; một canvas cố định phía sau nội dung thường |

## 2. Quality Gate

**Điều kiện kỹ thuật (bắt buộc, không đủ để nghiệm thu):** build, 0 lỗi console, axe 0, không tràn ngang 390px, test tự động pass, Lighthouse.

**Visual Quality Gate (nghiệm thu thật):** chấm 1–5 trên website chạy thật + video cuộn, không chấm từ ảnh tĩnh cho L2–L4.

| Tiêu chí | Câu hỏi kiểm |
|---|---|
| Art direction | Có ý tưởng hình ảnh một câu nói được không? |
| Hình ảnh | Có ảnh/render sắc nét, cùng ánh sáng, cùng tông? |
| Typography | Cặp chữ có chủ đích, có khoảnh khắc chữ lớn, nhịp đều? |
| Bản sắc | Đổi logo sang thương hiệu khác thì còn hợp không? (nếu còn → chung chung) |
| Không “AI template” | Không phải hero trái-chữ/phải-hình + 3 thẻ + form |
| Khác biệt với cấp dưới | Đặt cạnh mẫu cấp dưới, khách thấy khác ngay trong 5 giây? |
| Tương tác có giá trị | Tương tác giúp hiểu/chọn sản phẩm, không chỉ trang trí |
| WOW | Có ít nhất một khoảnh khắc khách muốn quay lại xem? |
| Mobile | Trải nghiệm điện thoại được thiết kế riêng, không chỉ co lại |
| Dùng để quảng bá | Founder có dám gửi link này cho khách thật? |

Người chấm theo vai: Designer, Art Director, Motion Designer, 3D Specialist, UX, khách mục tiêu. **Điểm trong bảng dưới là AI tự chấm trên ảnh chụp và video headless; chưa phải nghiệm thu. Founder là người duyệt cuối.**

## 3. Website tham khảo đã mở thật (17/12, Chromium headless, swiftshader)

| Website | Mở được | Quan sát | Hạn chế |
|---|---|---|---|
| locomotive.ca | Có (desktop, mobile, video) | Ảnh chân dung đỏ toàn khung + chữ serif mảnh; khối chữ editorial lớn; ký hiệu inline trong câu; footer là “poster” địa chỉ. 4 MB | Analytics bị chặn (không ảnh hưởng) |
| immersive-g.com | Có một phần | Nền xám nhạt, chữ serif nhỏ giữa trang, preloader 0→100, lớp WebGL mờ như vải; 12 canvas, 16–19 MB | Ảnh/video dự án ở DigitalOcean Spaces bị mạng chặn → không thấy phần dự án |
| lusion.co | Không qua preloader | 3 canvas, font Aeonik + mono | Dừng ở “000” sau 30 giây (WebGL nặng trên swiftshader) |
| activetheory.net | Không | Trả “Your browser is not supported” với headless | Cần trình duyệt thật |
| tympanus.net/codrops | Có | Bài/Demo mới: 3D chess (Three.js + WebGPU), portfolio “Worlds for Dreaming” | Demo dùng unpkg bị chặn |
| gsap.com/showcase | Có | Site of the Day dùng ScrollTrigger: Interaction Library (phòng 3D), MORIMICHI, Plastic Human | Video Vimeo bị chặn |
| cssdesignawards.com | Có | Danh sách nhận giải, dùng OGL | — |
| threejs.org/examples | Có | Danh mục ví dụ | — |
| awwwards.com, thefwa.com, studiofreight.com, unseen.co, pmnd.rs | Không | — | Mạng môi trường không cho phép host |
| godly.website, land-book.com, siteinspire.com | Không | — | DNS lỗi / 403 / 429 |

Ảnh và video: `scratchpad/ref/` (không commit; chỉ để phân tích). Bài học rút ra áp dụng vào mẫu mới:
1. Một hình ảnh chủ đạo lớn, ánh sáng có chủ đích (Locomotive) thắng nhiều hình nhỏ.
2. Chữ là một phần của bố cục (khối chữ lớn, ký hiệu inline), không phải nhãn đặt cạnh hình.
3. Preloader + chuyển cảnh giữ cảm giác “một trải nghiệm” (Immersive Garden, Lusion).
4. Studio hàng đầu chấp nhận trang 4–19 MB; BizForge giữ dưới 3 MB cho L3, tải 3D sau khi trang hiện.

## 4. Thư viện và tài nguyên dùng được

| Tên | Giấy phép | Dùng cho | Quyết định |
|---|---|---|---|
| three 0.187, @react-three/fiber 9, drei 10 | MIT | 3D | Đang dùng |
| motion 15 | MIT | Chuyển động React, scroll | Đang dùng |
| lenis | MIT | Cuộn mượt | Đang dùng |
| gsap 3.15 (+ScrollTrigger, SplitText) | Standard “no charge” license (miễn phí cả plugin, cấm dùng trong công cụ cạnh tranh Webflow) | Timeline phức tạp | Dùng khi motion cần timeline dài; chưa bắt buộc |
| postprocessing / @react-three/postprocessing | Zlib / MIT | AO, bloom, tone mapping | Dùng cho L3/L4 |
| ogl | Unlicense | WebGL nhẹ | Dự phòng cho hiệu ứng ảnh 2D |
| @theatre/core | Apache-2.0 | Biên tập camera | Chưa cần |
| @pmndrs/assets | CC0 | HDRI (studio, apartment, lobby…) nén sẵn | Dùng cho ánh sáng L3/L4 |
| Poly Haven (mô hình, texture, HDRI) | CC0 | Nội thất, vật liệu | Mạng đang chặn api.polyhaven.com, dl.polyhaven.org |
| React Bits | MIT + Commons Clause | Component | Chỉ tham khảo kỹ thuật, không bán lại nguyên component |
| Magic UI | MIT | Component | Dùng được; ít hợp phong cách |
| Aceternity UI | Giấy phép riêng | Component | Không dùng khi chưa đọc rõ điều khoản |
| Mô hình Sketchfab, TurboSquid | Theo từng mô hình | — | Không dùng khi chưa duyệt từng giấy phép |

Không sao chép mã, thiết kế hay hình ảnh từ các website tham khảo; chỉ phân tích kỹ thuật.

## 5. Audit 33 mẫu (điểm 1–5)

| Mẫu | Level cũ | Visual | Motion | 3D | WOW | Level phù hợp | Cần cải thiện |
|---|---|---|---|---|---|---|---|
| Mía Mía | L2 | 4 | 2 | – | 3 | L1 → nâng lên L2 | Motion chỉ là hover + marquee; cần kể chuyện khi cuộn |
| Hekura Precision | L3 | 3 | 1 | 2 | 2 | L1 → nâng lại L3 | Mặt bích đơn giản; chưa dẫn camera tới chi tiết |
| TSUGU 継 | L1 | 4 | 1 | – | 3 | L1 | Thêm ảnh văn phòng/người |
| Hạt Chữ | Starter | 3 | 1 | – | 2 | Starter | — |
| Ghế Lá | L3 | 3 | 1 | 2 | 2 | L1 → nâng lại L3 | Ghế như đồ chơi; ánh sáng phẳng; chỉ đổi màu |
| Sương | L1 | 4 | 1 | – | 3 | L1 | — |
| Lặng | L1 | 4 | 1 | – | 3 | L1 | — |
| Mộc | L1 | 4 | 1 | – | 3 | L1 | Ảnh bát cơm hơi nhiễu |
| Gốm Lam | Starter | 3 | 1 | – | 2 | Starter | — |
| Mái Studio | L1 | 3 | 1 | – | 2 | Starter | Hình nét đơn, không có ảnh công trình |
| Mạ Dental | Starter | 3 | 1 | – | 2 | Starter | — |
| Vải Thô | L1 | 3 | 1 | – | 2 | Starter | Thời trang không có ảnh sản phẩm |
| Nhà Mây | L2 | 3 | 2 | – | 2 | L1 → nâng lên L2 | Parallax một lớp |
| Sổ Gọn, Ngõ Nắng, Chảo Nhỏ, Kho Nhỏ, Gara Bền, Lông Mượt, Lề Luật, Vườn Sáu, Nhà Gọn | Starter | 3 | 1 | – | 2 | Starter | Đạt chuẩn Starter |
| Lối Mòn | L1 | 3 | 1 | – | 2 | Starter | Núi vector phẳng |
| Bột & Bơ | L1 | 3 | 1 | – | 2 | Starter | Bánh vector |
| Nhịp | L1 | 3 | 1 | – | 2 | Starter | Chữ mạnh nhưng không có hình ảnh |
| Hoa Ngõ | L1 | 3 | 1 | – | 2 | Starter | Hoa vector |
| Hỷ Sự | L1 | 3 | 1 | – | 2 | Starter | Không có hình ảnh |
| Khung Sáng | L1 | 3 | 1 | – | 3 | Starter | Studio ảnh nhưng không có ảnh |
| Mực Tươi | L1 | 4 | 1 | – | 3 | L1 | Bản sắc in ấn rõ, xem trước danh thiếp |
| Phím Gỗ | L1 | 3 | 1 | – | 2 | Starter | Đàn vector |
| Mạch Trầm | L4 | 4 | 4 | 3 | 4 | L4 | Chai còn đơn giản |
| Vân Lĩnh | L4 | 3 | 4 | 3 | 3 | L4 (giữ, không đưa lên đầu hero) | Cây và villa low-poly, cảm giác game |
| Hạt Mây | L4 | 4 | 4 | 4 | 4 | L4 | — |

Kết luận: nhóm L1 có 9 mẫu dùng hình vector phẳng, không đạt định nghĩa L1 mới → chuyển về Starter (vẫn là Starter tốt). L2 và L3 hiện tại chỉ đạt L1 → nâng cấp chứ không giữ nhãn. Không ẩn mẫu nào.

## 6. Kế hoạch thực hiện

1. Nâng Mía Mía, Nhà Mây (L2), Ghế Lá, Hekura (L3).
2. Bộ so sánh cùng thương hiệu nội thất “Ghế Lá”: Starter, L1, L2, L3, L4 cùng sản phẩm, cùng nội dung lõi.
3. L4 flagship trong bộ so sánh (nội thất: phòng trưng bày 3D).
4. Showroom: thẻ cấp độ có ảnh, giá, số mẫu, khác biệt, video xem trước tải khi cần, trang “So sánh cấp độ”.
5. Founder duyệt preview → mới mở rộng 50–100–200.

## 7. Sau nâng cấp (17/12, cuối ngày)

Điểm do AI tự chấm trên ảnh chụp headless (swiftshader) và video cuộn trang. Chưa phải nghiệm thu: cần Founder xem trên máy thật.

| Mẫu | Level | Visual | Motion | 3D | WOW | Đã làm | Còn yếu |
|---|---|---|---|---|---|---|---|
| Mía Mía | L2 | 4 | 4 | – | 3 | Cảnh ghim “từ cây mía đến chai”: mía trượt vào, bị ép, chai đầy dần, nắp đóng, đồng hồ cuộn; dải ba vị cuộn ngang đổi màu nền | Cây mía vẽ đơn giản |
| Nhà Mây | L2 | 3 | 4 | – | 3 | Đồi núi sống qua một ngày: màu trời, mặt trời theo cung, sương tan, trăng sao, đèn nhà bật | Hình phẳng, chưa có ảnh phòng thật |
| Ghế Lá (BF-3D-001) | L3 | 4 | 4 | 4 | 3 | Ghế dựng chi tiết (khung uốn, đệm viền, bouclé, vân gỗ), HDRI + AO, camera theo cuộn, tách lớp, đo kích thước, cấu hình vải/gỗ/gối/đôn | Vải vẫn hơi “sạch” so với ảnh chụp |
| Hekura (BF-CORP-001) | L3 | 4 | 4 | 4 | 3 | Bích nối có lỗ bulông thật, vân tiện, bulông có ren, gioăng, trục; mặt cắt màu CAD, chú thích dung sai, tách lắp ráp, đầu dò CMM, vật liệu/bề mặt/số lượng → thời gian | Inox hơi bóng như gương |
| Ghế Lá · Starter | Starter | 3 | 1 | – | 2 | Trang một cột gọn, thẻ sản phẩm, đổi màu vải, form hẹn | Đúng chuẩn Starter, không cố làm xấu |
| Ghế Lá · L1 | L1 | 4 | 1 | – | 3 | Art direction biên tập: ảnh full-bleed, chú thích, bảng thông số tối, wordmark lớn | — |
| Ghế Lá · L2 | L2 | 4 | 4 | – | 3 | Mask mở phòng, tách lớp, dải vải ngang, đồng hồ một ngày, wipe ảnh, nút từ tính | — |
| Ghế Lá · Một ngày (L4) | L4 | 4 | 4 | 4 | 4 | Toàn trang là phòng 3D sống qua một ngày, nắng theo giờ, tháo lớp, cấu hình trong phòng, DoF/AO, camera riêng cho điện thoại, bản tĩnh | Cần xem trên GPU thật |

Ảnh trong các trang Starter/L1/L2 của Ghế Lá là ảnh render từ chính bộ 3D (ghi rõ trên trang), không phải ảnh chụp.

### Công sức và tái sử dụng

Không có giờ công người thật để đo (mẫu do AI dựng). Bảng dưới là ước tính giờ công tương đương nếu người làm, dùng cho báo giá nội bộ, không công bố cho khách.

| Hạng mục | Ước tính giờ công | Tái sử dụng |
|---|---|---|
| Bộ 3D Ghế Lá (Furniture kit, vật liệu, HDRI, AO) | 30–45 giờ | Cao: thay kích thước, vải, gỗ cho ghế/sofa/đôn khác |
| Trang L3 cuộn + cấu hình (ChairStage, PartStage) | 15–25 giờ mỗi trang | Cao: khung chương + camera dùng lại cho mọi sản phẩm 3D |
| Phòng L4 theo giờ (Room, keys) | 40–60 giờ | Trung bình: khung phòng/ánh sáng dùng lại, đồ vật phải dựng lại |
| Cụm bích nối Hekura | 15–25 giờ | Trung bình: mặt cắt, dung sai, CMM dùng cho mọi chi tiết cơ khí |
| Cảnh L2 kể chuyện (Mía Mía, Nhà Mây, Ghế Lá L2) | 10–18 giờ mỗi cảnh | Cao: mẫu ghim + đồng hồ + dải ngang dùng lại |
| Trang Starter/L1 cùng thương hiệu | 4–10 giờ | Cao |

### Tách chi phí khi báo giá

- **Đầu tư flagship (Ghế Lá · Một ngày):** là mẫu trình diễn năng lực, không tính vào giá L4 của khách. Không sinh lời trực tiếp.
- **Giá L3/L4 hiện hành** chỉ áp dụng cho phạm vi chuẩn dùng lại khung có sẵn (khung chương, camera, ánh sáng, cấu hình).
- **Tính riêng khi khách cần:** cá nhân hoá nội dung; dựng mô hình 3D mới cho sản phẩm của khách; tích hợp (giỏ hàng, CRM, thanh toán); bảo trì. Đây là phần báo giá riêng, không đổi bảng giá.
- Bảng giá giữ nguyên: Starter 2.990.000đ, L1 5.990.000đ, L2 8.990.000đ, L3 12.990.000đ, L4 từ 19.990.000đ.
