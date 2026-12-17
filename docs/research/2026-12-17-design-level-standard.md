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
