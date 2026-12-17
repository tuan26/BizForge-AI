# Bảng giá 17/12: kiểm chứng, công số, lợi nhuận và audit 30 mẫu

Trạng thái: **đề xuất, chưa duyệt.** Giá chỉ hiện trên preview có mật khẩu, kèm nhãn "chưa phải báo giá chính thức".
Nguồn số liệu duy nhất: `apps/website/src/content/pricing.json` (website, Showroom, Proposal, Hợp đồng, Console cùng đọc).
Giả định chi phí: `config/cost-assumptions.json`. Chạy lại mô hình: `node tools/finance/model.mjs --md`.

## 1. Kết luận ngắn

1. **Giá mới cạnh tranh mạnh**: Starter 2,99tr thấp hơn mức "trọn gói" phổ biến ở VN (6–20tr) và ngang gói thuê nền tảng; L3 12,99tr rẻ hơn nhiều so với configurator 3D quốc tế (từ ~4.000 USD).
2. **Không lỗ chỉ khi công số thấp.** Với công số thực tế hôm nay (audit: Starter 16h, L1 32h, L2 56h, L3 80h), **mọi gói đều lỗ ở năm đầu** (−54% đến −75%). Lợi nhuận đến từ gia hạn.
3. **Đạt gần 50% mà không tăng giá** nếu đạt cả 4 điều kiện (phương án "recommended"):
   - dựng từ mẫu có sẵn bằng Prototype Generator + component kit: Starter ≤5h, L1 ≤10h, L2 ≤18h, L3 ≤28h, L4 ≤55h;
   - khách gửi nội dung theo mẫu biểu, đúng số vòng sửa của gói;
   - bảo trì gộp và tự động cho tất cả site (Cloudflare tĩnh): 1–3 giờ/site/năm;
   - chi phí giờ công ~180k (part-time) và 3 giờ bán hàng mỗi hợp đồng (Scanner/Proposal làm phần lớn).
   Khi đó: biên năm đầu 32–45%, **biên 3 năm 44–55%**, gia hạn ~70%, thuê hoàn vốn 5–7 tháng.
4. **Starter và L4 là hai điểm yếu.** Starter năm đầu chỉ ~33% ngay cả khi tối ưu: coi như gói mở cửa, lãi từ gia hạn. L4 "từ 19,99tr" chỉ đủ cho phạm vi tái dùng một trải nghiệm 3D có sẵn; dự án L4 thật cần báo giá theo phạm vi.
5. **Đề xuất trước khi duyệt** (không tăng giá, chỉ chỉnh phạm vi):
   - Starter: chỉ dựng từ mẫu Starter có sẵn, 1 vòng sửa, khách gửi nội dung theo biểu mẫu; nếu khách muốn bố cục riêng → L1.
   - L3: 3D dùng mô hình có giấy phép hoặc mô hình khách cung cấp; dựng mô hình mới = báo giá thêm.
   - L4: ghi rõ "từ 19,99tr cho 1 trải nghiệm 3D xuyên suốt dựa trên thư viện"; ngoài phạm vi báo giá riêng.
   - Thuê (B): giữ tối thiểu 12 tháng; huỷ sớm trả phần còn lại của 12 tháng đầu (đã ghi trong cấu hình).
   - Trả trước 5 năm: biên gia hạn ~70% nên chiết khấu 15% vẫn có lãi, nhưng phần vận hành chưa làm là **nghĩa vụ nợ khách**: không chi tiêu như lợi nhuận, ghi nhận theo năm, và hợp đồng cần điều khoản giới hạn (giờ sửa không cộng dồn, thay đổi công nghệ lớn báo giá riêng).
6. Biên năm đầu mục tiêu 50% chỉ đạt khi công số gần mức "recommended". **Cần đo công số thật ở 3–5 dự án đầu** (Console → Khách hàng ghi chi phí) rồi chạy lại mô hình trước khi công bố.

## 2. Khảo sát giá thị trường (cùng phạm vi)

| Thị trường | Loại dịch vụ | Mức giá tham khảo | So với BizForge |
|---|---|---|---|
| VN | Website "trọn gói" doanh nghiệp nhỏ (blog Sapo 2026) | 6–20 triệu | L1 5,99tr ở đáy khoảng này; Starter 2,99tr thấp hơn |
| VN | Thuê nền tảng (Sapo Web) | 499.000–899.000đ/tháng | Thuê Starter 299k, L2 899k |
| VN | Agency thiết kế riêng (Mona Media…) | Báo giá theo yêu cầu, thường cao hơn khoảng trọn gói | L1–L2 có art direction riêng ở giá thấp hơn nhiều |
| JP | Website nhỏ (制作会社/フリーランス) | ¥50.000–¥300.000 | Starter ¥39.800, L1 ¥79.800: rẻ hơn đáy thị trường |
| JP | Bảo trì website | ¥10.000–¥30.000/tháng (+ server ¥500–2.000) | Gia hạn L1 ¥32.800/năm: rẻ hơn rất nhiều |
| JP | Website thuê bao (サブスク), phí khởi tạo 0 | ¥5.980–¥19.980/tháng | Thuê Starter ¥3.980, L1 ¥7.980 |
| Quốc tế | Freelancer website doanh nghiệp nhỏ | 1.500–7.000 USD | Starter $299, L1 $599: rất rẻ, có thể bị nghi chất lượng |
| Quốc tế | Agency dựa trên template | 2.000–5.000 USD; bảo trì 35–100 USD/tháng | L2 $899, gia hạn $349/năm |
| Quốc tế | 3D product configurator (1 sản phẩm) | 4.000–10.000 USD | L3 $1.299: chỉ khả thi khi dùng lại mô hình/kit |

Lưu ý: các nguồn chủ yếu là trang bán dịch vụ hoặc blog tiếp thị; phạm vi gói khác nhau. Giá JP/quốc tế cho gia hạn, thuê, mua đứt được **suy ra theo tỷ lệ của bảng VN** (không quy đổi tỷ giá), cần kiểm chứng. Bán sang JP/quốc tế phát sinh thêm: phí thanh toán quốc tế 3,6–4,4%, hỗ trợ bằng tiếng Nhật/Anh (thêm giờ), thuế theo nơi đăng ký kinh doanh.

Nguồn: [Sapo: chi phí thiết kế website](https://www.sapo.vn/blog/chi-phi-thiet-ke-website), [Sapo: thiết kế web giá rẻ](https://www.sapo.vn/thiet-ke-web-gia-re.html), [お名前.com: ホームページ作成費用](https://www.onamae.com/column/hp/47/), [atsoho: サブスク型ホームページの相場](https://atsoho.com/blog/web-subscription-website-price), [oflight: サブスク契約の落とし穴](https://www.oflight.co.jp/columns/subscription-homepage-contract-trap-2026), [web-kanji: ホームページのサブスク](https://web-kanji.com/posts/homepage-subscription), [WebFX: website costs](https://www.webfx.com/web-design/pricing/website-costs/), [DesignRush: website pricing](https://www.designrush.com/agency/website-design-development/pricing), [hontran.dev: 3D configurator cost](https://hontran.dev/blog/3d-product-configurator-cost), [Dribbble: 3D product configurator](https://dribbble.com/services/280798-3D-Product-Configurator).

## 3. Vì sao mua đứt (C) đắt hơn phần thiết kế của mua + vận hành (A)

Ví dụ L1: A = 5,99tr gồm 3,5tr thiết kế + 2,49tr vận hành năm đầu; C = 7,99tr.
Chênh 4,49tr so với phần thiết kế vì C gồm: bàn giao toàn bộ mã nguồn kèm quyền tự sửa, tài liệu triển khai và cấu hình, buổi bàn giao (~4 giờ), bảo hành lỗi 60–180 ngày dù BizForge không còn doanh thu vận hành. So với A trong 3 năm (5,99 + 2×2,49 = 10,97tr), C rẻ hơn nhưng khách tự chịu hosting, sao lưu, bảo mật. Biên mua đứt (phương án recommended) 39–56%: hợp lý.

## 4. Mô hình chi phí và lợi nhuận

Giả định chung: thuế ~7% doanh thu (hộ kinh doanh, cần kế toán xác nhận); Claude Pro 20 USD/tháng; Cloudflare Free; InterData 999k/năm chỉ khi cần máy chủ, chia cho ~20 site; khách tự mua tên miền; giữ chân 80% mỗi năm.

#### Phương án "today": 200k/giờ; công dựng starter 16h, l1 32h, l2 56h, l3 80h, l4 140h; bán hàng 5h/hợp đồng; dùng 100% giờ sửa nội dung

| Cấp | Năm đầu (A) | Chi phí năm đầu | Biên năm đầu | Biên gia hạn | Biên 3 năm (A) | Biên thuê năm 1 | Biên thuê 3 năm | Hoàn vốn thuê (tháng) | Biên mua đứt | Giờ dựng tối đa để đạt 50% năm đầu |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| starter | 2,99tr | 5,21tr | -74% | 39% | -27% | -46% | 23% | 20 | -32% | không đạt |
| l1 | 5,99tr | 9,22tr | -54% | 37% | -20% | -29% | 31% | 17 | -10% | 0h |
| l2 | 8,99tr | 14,83tr | -65% | 36% | -29% | -39% | 28% | 19 | -15% | 4h |
| l3 | 12,99tr | 20,76tr | -60% | 36% | -26% | -34% | 30% | 18 | -12% | 8h |
| l4 | 19,99tr | 34,9tr | -75% | 29% | -40% | -47% | 25% | 20 | -17% | 15h |

Kịch bản (cơ cấu starter 40%, l1 35%, l2 15%, l3 8%, l4 2%; A/B/C 70%/25%/5%):

| Khách/năm | Doanh thu năm 1 | Chi phí | Lãi gộp | Biên | Nghĩa vụ vận hành còn phải làm | Giờ công/năm | Người-tháng (120h) | Doanh thu định kỳ năm 2 | Biên định kỳ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 6,48tr | 16,43tr | -9,95tr | -153% | 1,36tr | 47 | 0.4 | 2,88tr | 55% |
| 5 | 32,42tr | 55,99tr | -23,57tr | -73% | 6,78tr | 236 | 2.0 | 14,38tr | 55% |
| 10 | 64,85tr | 105,44tr | -40,6tr | -63% | 13,57tr | 472 | 3.9 | 28,76tr | 55% |
| 20 | 129,69tr | 204,35tr | -74,66tr | -58% | 27,13tr | 943 | 7.9 | 57,52tr | 55% |
| 50 | 324,23tr | 501,66tr | -177,44tr | -55% | 67,83tr | 2358 | 19.6 | 143,8tr | 55% |
| 54 (4–5/tháng) | 350,16tr | 541,23tr | -191,06tr | -55% | 73,26tr | 2546 | 21.2 | 155,3tr | 55% |
| 100 | 648,45tr | 996,79tr | -348,34tr | -54% | 135,66tr | 4715 | 39.3 | 287,6tr | 55% |

#### Phương án "target": 200k/giờ; công dựng starter 6h, l1 12h, l2 20h, l3 32h, l4 60h; bán hàng 5h/hợp đồng; dùng 100% giờ sửa nội dung

| Cấp | Năm đầu (A) | Chi phí năm đầu | Biên năm đầu | Biên gia hạn | Biên 3 năm (A) | Biên thuê năm 1 | Biên thuê 3 năm | Hoàn vốn thuê (tháng) | Biên mua đứt | Giờ dựng tối đa để đạt 50% năm đầu |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| starter | 2,99tr | 3,21tr | -7% | 39% | 12% | 9% | 46% | 11 | 18% | không đạt |
| l1 | 5,99tr | 5,22tr | 13% | 37% | 22% | 26% | 54% | 8 | 40% | 0h |
| l2 | 8,99tr | 7,63tr | 15% | 36% | 23% | 28% | 55% | 8 | 45% | 4h |
| l3 | 12,99tr | 11,16tr | 14% | 36% | 22% | 27% | 55% | 8 | 45% | 8h |
| l4 | 19,99tr | 18,9tr | 5% | 29% | 13% | 20% | 52% | 9 | 42% | 15h |

Kịch bản (cơ cấu starter 40%, l1 35%, l2 15%, l3 8%, l4 2%; A/B/C 70%/25%/5%):

| Khách/năm | Doanh thu năm 1 | Chi phí | Lãi gộp | Biên | Nghĩa vụ vận hành còn phải làm | Giờ công/năm | Người-tháng (120h) | Doanh thu định kỳ năm 2 | Biên định kỳ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 6,48tr | 12,06tr | -5,58tr | -86% | 1,36tr | 25 | 0.2 | 2,88tr | 55% |
| 5 | 32,42tr | 34,15tr | -1,73tr | -5% | 6,78tr | 127 | 1.1 | 14,38tr | 55% |
| 10 | 64,85tr | 61,76tr | 3,08tr | 5% | 13,57tr | 253 | 2.1 | 28,76tr | 55% |
| 20 | 129,69tr | 116,99tr | 12,7tr | 10% | 27,13tr | 506 | 4.2 | 57,52tr | 55% |
| 50 | 324,23tr | 283,26tr | 40,96tr | 13% | 67,83tr | 1266 | 10.5 | 143,8tr | 55% |
| 54 (4–5/tháng) | 350,16tr | 305,35tr | 44,81tr | 13% | 73,26tr | 1367 | 11.4 | 155,3tr | 55% |
| 100 | 648,45tr | 559,99tr | 88,46tr | 14% | 135,66tr | 2531 | 21.1 | 287,6tr | 55% |

#### Phương án "recommended": 180k/giờ; công dựng starter 5h, l1 10h, l2 18h, l3 28h, l4 55h; bán hàng 3h/hợp đồng; dùng 50% giờ sửa nội dung

| Cấp | Năm đầu (A) | Chi phí năm đầu | Biên năm đầu | Biên gia hạn | Biên 3 năm (A) | Biên thuê năm 1 | Biên thuê 3 năm | Hoàn vốn thuê (tháng) | Biên mua đứt | Giờ dựng tối đa để đạt 50% năm đầu |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| starter | 2,99tr | 2,01tr | 33% | 69% | 48% | 43% | 67% | 6 | 39% | 2h |
| l1 | 5,99tr | 3,3tr | 45% | 71% | 55% | 53% | 72% | 5 | 55% | 8h |
| l2 | 8,99tr | 5,22tr | 42% | 70% | 52% | 50% | 71% | 5 | 55% | 13h |
| l3 | 12,99tr | 7,62tr | 41% | 70% | 52% | 50% | 71% | 6 | 56% | 21h |
| l4 | 19,99tr | 13,56tr | 32% | 68% | 44% | 42% | 68% | 7 | 52% | 35h |

Kịch bản (cơ cấu starter 40%, l1 35%, l2 15%, l3 8%, l4 2%; A/B/C 70%/25%/5%):

| Khách/năm | Doanh thu năm 1 | Chi phí | Lãi gộp | Biên | Nghĩa vụ vận hành còn phải làm | Giờ công/năm | Người-tháng (120h) | Doanh thu định kỳ năm 2 | Biên định kỳ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 6,48tr | 10,2tr | -3,71tr | -57% | 0,55tr | 18 | 0.1 | 2,88tr | 78% |
| 5 | 32,42tr | 24,83tr | 7,6tr | 23% | 2,75tr | 89 | 0.7 | 14,38tr | 78% |
| 10 | 64,85tr | 43,11tr | 21,73tr | 34% | 5,5tr | 178 | 1.5 | 28,76tr | 78% |
| 20 | 129,69tr | 79,69tr | 50tr | 39% | 11,01tr | 355 | 3.0 | 57,52tr | 78% |
| 50 | 324,23tr | 190,01tr | 134,21tr | 41% | 27,52tr | 888 | 7.4 | 143,8tr | 78% |
| 54 (4–5/tháng) | 350,16tr | 204,64tr | 145,52tr | 42% | 29,72tr | 959 | 8.0 | 155,3tr | 78% |
| 100 | 648,45tr | 373,48tr | 274,97tr | 42% | 55,03tr | 1777 | 14.8 | 287,6tr | 78% |

Đọc bảng: "Nghĩa vụ vận hành còn phải làm" là giá trị công việc vận hành đã thu tiền nhưng chưa làm trong năm đầu. "Doanh thu định kỳ năm 2" là gia hạn/thuê dự kiến (80% khách ở lại): đây là phần nuôi doanh nghiệp.

**Trường hợp 4–5 website/tháng (54/năm):** cần ~8 người-tháng công (phương án recommended), tức Founder + 1 part-time. Doanh thu năm đầu ~350tr, lãi gộp ~146tr (42%), doanh thu định kỳ năm sau ~155tr với biên ~78%.

**Rủi ro thuê rồi huỷ sớm:** chi phí dựng chưa thu hồi trong 5–7 tháng đầu (recommended) hoặc 8–11 tháng (target). Điều khoản tối thiểu 12 tháng + trả phần còn lại khi huỷ sớm là bắt buộc.

## 5. Audit và phân loại 30 mẫu (17/12)

Tiêu chí: chất lượng art direction, độ phức tạp giao diện, chuyển động, tương tác sáng tạo, 3D thật, công số. **Không** nâng cấp chỉ vì có hover, hiệu ứng đơn giản hay một công cụ tính giá. Nhiều mẫu vẽ minh hoạ đơn giản bằng code nên được xếp Starter dù có chức năng tương tác.
Công số = giờ để chuyển mẫu thành website thật cho một khách (nội dung, thương hiệu, kiểm thử thiết bị, triển khai), mức hiện tại chưa tối ưu.
Chức năng trong mẫu là **demo giao diện**; thanh toán, đồng bộ lịch, quản lý đơn hàng, tài khoản… là chức năng bổ sung báo giá riêng.

| Cấp độ | Số mẫu |
|---|---:|
| Starter | 12 |
| L1 Premium Design | 14 |
| L2 Creative Motion | 2 |
| L3 Selective 3D | 2 |
| L4 Immersive 3D | 0 (chưa có mẫu đạt chuẩn) |
| Tổng | 30 |

| Mã mẫu | Tên mẫu | Ngành nghề | Cấp độ | Lý do phân loại | Chức năng (demo frontend) | Công nghệ | Công số (giờ) | Giá đề xuất năm đầu (A) |
|---|---|---|---|---|---|---|---|---|
| BF-CORP-001 | Hekura Precision | Sản xuất & B2B | L3 Selective 3D | 3D tương tác thật (Three.js/R3F) ở khu vực sản phẩm: xoay, xem chi tiết; phần còn lại là trang doanh nghiệp thường. | Nhận báo giá, Mô hình 3D sản phẩm, Giới thiệu năng lực | Next.js, Three.js, React Three Fiber, Motion | 80–120 | 12.990.000đ |
| BF-3D-001 | Ghế Lá | Nội thất | L3 Selective 3D | Cấu hình sản phẩm 3D (R3F): đổi màu, chất liệu, chân ghế, giá đổi theo, 3D ở một khu vực chính. | Bán sản phẩm online, Cấu hình sản phẩm 3D, Tính giá tức thì | Next.js, Three.js, React Three Fiber | 80–120 | 12.990.000đ |
| BF-DRINK-001 | Mía Mía | Quán cà phê & đồ uống | L2 Creative Motion | Chuyển động gắn với cuộn trang, cả trang đổi màu theo vị, chai nghiêng theo con trỏ, giỏ hàng trượt: motion là trung tâm của trải nghiệm. | Bán sản phẩm online, Giỏ hàng, Đổi vị đổi màu, Đặt sỉ | Next.js, Motion, SVG | 56–80 | 8.990.000đ |
| BF-STAY-001 | Nhà Mây | Khách sạn & resort | L2 Creative Motion | Đồi núi nhiều lớp chuyển động theo cuộn (parallax kể chuyện), kết hợp đặt phòng theo khoảng ngày. | Đặt phòng, Tính giá tức thì, Giới thiệu dịch vụ | Next.js, Motion, SVG | 56–80 | 8.990.000đ |
| BF-JAPAN-001 | TSUGU 継 | Doanh nghiệp Nhật | L1 Premium Design | Typography Nhật dọc, bố cục kiểu Nhật, song ngữ. Art direction riêng, ít hiệu ứng. | Song ngữ, Giới thiệu dịch vụ, Nhận báo giá | Next.js, Motion | 32–48 | 5.990.000đ |
| BF-BEAUTY-001 | Sương | Mỹ phẩm | L1 Premium Design | Art direction sang trọng với ảnh sản phẩm, bố cục editorial. Motion ở mức cơ bản. | Bán sản phẩm online, Giỏ hàng, Thành phần & nồng độ | Next.js, Motion | 32–48 | 5.990.000đ |
| BF-SPA-001 | Lặng | Spa & wellness | L1 Premium Design | Ảnh không gian, typography nhẹ, bảng liệu trình. Motion cơ bản. | Đặt lịch hẹn, Bảng liệu trình, Giới thiệu dịch vụ | Next.js, Motion | 32–48 | 5.990.000đ |
| BF-FOOD-001 | Mộc | Nhà hàng | L1 Premium Design | Art direction tạp chí, ảnh chất lượng cao, typography serif tinh tế. Hiệu ứng chỉ là cuộn mượt và hiện dần. | Đặt bàn, Thực đơn theo mùa, Giới thiệu dịch vụ | Next.js, Motion | 32–48 | 5.990.000đ |
| BF-ARCH-001 | Mái Studio | Kiến trúc & xây dựng | L1 Premium Design | Bố cục Swiss, bản vẽ trục đo bằng code, dòng thời gian dọc. Dựng trên template HTML5 UP có giấy phép. | Nhận báo giá, Giới thiệu năng lực, Giới thiệu dịch vụ | Next.js, Motion, SVG | 32–48 | 5.990.000đ |
| BF-FASHION-001 | Vải Thô | Thời trang | L1 Premium Design | Editorial chữ lớn, đổi màu sản phẩm, giỏ trượt. Chuyển động phục vụ chức năng, chưa phải kể chuyện. | Bán sản phẩm online, Gợi ý size, Giỏ hàng | Next.js, Motion, SVG | 32–48 | 5.990.000đ |
| BF-TRAVEL-001 | Lối Mòn | Du lịch | L1 Premium Design | Phong cách biển chỉ đường, bản đồ vẽ đường đi theo ngày. Hiệu ứng vẽ đường đơn giản. | Lịch trình tour, Tính giá tức thì, Đặt chỗ | Next.js, Motion, SVG | 32–48 | 5.990.000đ |
| BF-BAKERY-001 | Bột & Bơ | Tiệm bánh | L1 Premium Design | Editorial ngọt ngào, bánh vẽ bằng code đổi theo lựa chọn. Tương tác chức năng, motion nhẹ. | Tự thiết kế sản phẩm, Tính giá tức thì, Đặt hàng trước | Next.js, Motion, SVG | 32–48 | 5.990.000đ |
| BF-FIT-001 | Nhịp | Thể thao & fitness | L1 Premium Design | Chữ cô đặc khổ lớn, lịch lớp có lọc. Bố cục có cá tính, motion nhẹ. | Lịch lớp, Đặt lịch hẹn, Bảng giá dịch vụ | Next.js, Motion, SVG | 32–48 | 5.990.000đ |
| BF-FLOWER-001 | Hoa Ngõ | Hoa & quà tặng | L1 Premium Design | Serif mềm, bó hoa vẽ bằng code dựng lại theo lựa chọn. Tương tác chức năng, motion nhẹ. | Tự thiết kế sản phẩm, Tính giá tức thì, Bán sản phẩm online | Next.js, Motion, SVG | 32–48 | 5.990.000đ |
| BF-EVENT-001 | Hỷ Sự | Cưới & sự kiện | L1 Premium Design | Serif cổ điển, bảng màu đỏ son, công cụ chia ngân sách. Motion nhẹ. | Lập ngân sách, Giới thiệu dịch vụ, Nhận báo giá | Next.js, Motion, SVG | 32–48 | 5.990.000đ |
| BF-PHOTO-001 | Khung Sáng | Nhiếp ảnh | L1 Premium Design | Phong cách poster tối, thư viện lọc có hiệu ứng sắp xếp và khung xem lớn, Ảnh là hình minh hoạ: khi làm thật cần ảnh của khách. | Thư viện ảnh, Đặt lịch hẹn, Bảng giá dịch vụ | Next.js, Motion, SVG | 32–48 | 5.990.000đ |
| BF-PRINT-001 | Mực Tươi | In ấn & quảng cáo | L1 Premium Design | Hệ thống màu CMYK, chữ poster, danh thiếp lật 3D bằng CSS. Một tương tác nổi bật, không phải motion xuyên suốt. | Tính giá tức thì, Xem trước thiết kế, Nhận báo giá | Next.js, Motion | 32–48 | 5.990.000đ |
| BF-MUSIC-001 | Phím Gỗ | Âm nhạc & nghệ thuật | L1 Premium Design | Serif trang nhã, đàn piano chơi được (Web Audio). Tương tác thú vị nhưng không phải motion kể chuyện. | Đăng ký học thử, Trải nghiệm tương tác, Giới thiệu dịch vụ | Next.js, Motion, Web Audio | 32–48 | 5.990.000đ |
| BF-EDU-001 | Hạt Chữ | Giáo dục & ngoại ngữ | Starter | Màu sắc vui, bố cục một trang chuẩn, đăng ký học thử. | Đặt lịch hẹn, Đăng ký học thử, Giới thiệu dịch vụ | Next.js, Motion | 16–24 | 2.990.000đ |
| BF-CRAFT-001 | Gốm Lam | Thủ công & workshop | Starter | Dựng trên template HTML5 UP có giấy phép, bố cục chuẩn, gốm vẽ bằng code. | Đặt lịch hẹn, Bán sản phẩm online, Giới thiệu dịch vụ | Next.js, Motion, SVG | 16–24 | 2.990.000đ |
| BF-DENTAL-001 | Mạ Dental | Nha khoa & phòng khám | Starter | Phòng khám gọn gàng, bảng giá công khai, đặt lịch theo khung giờ. Minh hoạ đơn giản. | Đặt lịch hẹn, Bảng giá dịch vụ, Giới thiệu dịch vụ | Next.js, Motion, SVG | 16–24 | 2.990.000đ |
| BF-PRO-001 | Sổ Gọn | Chuyên gia cá nhân | Starter | Trang dịch vụ chuyên gia gọn gàng, máy tính phí đơn giản. | Tính giá tức thì, Đặt lịch hẹn, Giới thiệu dịch vụ | Next.js, Motion | 16–24 | 2.990.000đ |
| BF-REAL-001 | Ngõ Nắng | Bất động sản | Starter | Lọc căn hộ, bản đồ minh hoạ, tính khoản vay. Bố cục chuẩn. | Lọc tin đăng, Tính khoản vay, Đặt lịch hẹn | Next.js, Motion, SVG | 16–24 | 2.990.000đ |
| BF-CREATOR-001 | Chảo Nhỏ | Creator & KOL | Starter | Bố cục vui, tường video và media kit. Minh hoạ đơn giản. | Media kit, Nhận báo giá, Giới thiệu dịch vụ | Next.js, Motion, SVG | 16–24 | 2.990.000đ |
| BF-TECH-001 | Kho Nhỏ | Công nghệ | Starter | Trang SaaS sạch, giao diện sản phẩm bấm thử, bảng giá tháng/năm. Bố cục chuẩn. | Dùng thử phần mềm, Bảng giá dịch vụ, Giới thiệu dịch vụ | Next.js, Motion, SVG | 16–24 | 2.990.000đ |
| BF-AUTO-001 | Gara Bền | Ô tô & xe máy | Starter | Nền tối, minh hoạ xe đơn giản, báo giá nhanh và bảng giờ trống. | Tính giá tức thì, Đặt lịch hẹn, Bảng giá dịch vụ | Next.js, Motion, SVG | 16–24 | 2.990.000đ |
| BF-PET-001 | Lông Mượt | Thú cưng | Starter | Minh hoạ đơn giản, bảng giá theo size, đặt hẹn. Bố cục chuẩn. | Tính giá tức thì, Đặt lịch hẹn, Giới thiệu dịch vụ | Next.js, Motion, SVG | 16–24 | 2.990.000đ |
| BF-LAW-001 | Lề Luật | Luật & tư vấn | Starter | Trang dịch vụ chuyên nghiệp, chọn lĩnh vực, hỏi đáp. Không cần art direction phức tạp. | Giới thiệu dịch vụ, Đặt lịch hẹn, Hỏi đáp | Next.js, Motion | 16–24 | 2.990.000đ |
| BF-FARM-001 | Vườn Sáu | Nông sản & thực phẩm sạch | Starter | Serif kiểu sổ tay nông trại, hộp rau đặt định kỳ. Minh hoạ đơn giản. | Đặt hàng định kỳ, Tính giá tức thì, Bán sản phẩm online | Next.js, Motion, SVG | 16–24 | 2.990.000đ |
| BF-CLEAN-001 | Nhà Gọn | Dịch vụ gia đình | Starter | Trang dịch vụ thân thiện, ước tính giờ công. Bố cục chuẩn. | Tính giá tức thì, Đặt lịch hẹn, Đặt hàng định kỳ | Next.js, Motion, SVG | 16–24 | 2.990.000đ |

**Nhận xét:** L2 và L3 mới có 2 mẫu mỗi cấp, L4 chưa có. Để bán L2–L4 cần thêm mẫu thật sự xuất sắc ở các cấp này (ưu tiên trong đợt mở rộng tiếp theo), dựa trên thư viện Three.js/R3F/Drei/GSAP đã có. Mẫu Sương, Lặng, Mộc dùng ảnh có giấy phép nên đạt L1 về hình ảnh; các mẫu vẽ minh hoạ bằng code cần ảnh thật của khách khi làm thật.
