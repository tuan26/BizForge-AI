# BizForge V4 — Đề xuất trước khi triển khai (chờ Founder duyệt)

> Trạng thái: **đề xuất**. V3 giữ nguyên để rollback. Phòng thử nghiệm V4 đã có trên preview (có mật khẩu, noindex):
> `/vi/v4-lab/a` · `/vi/v4-lab/b` · `/vi/v4-lab/c` · `/vi/v4-lab/3d`. Chưa đổi bảng giá, chưa deploy production, không phát sinh chi phí.
> Bằng chứng: `research/shots/*.jpg` (ảnh chụp site tham khảo), `research/facts.json` (dữ liệu trích tự động), `evidence/lab-*.jpg` (ảnh lab).

## 1. Audit V3 (ngắn)

| Founder nhận xét | Nguyên nhân thật trong V3 | Hướng V4 |
|---|---|---|
| Hero phổ thông | Bố cục "chữ trái, 1 ảnh web phải": đúng khuôn template SaaS | Hero do chữ dẫn dắt + nhiều mẫu xuất hiện ngay màn hình đầu (lab A/B/C) |
| Typography nặng | Bricolage SemiBold dùng cho mọi tiêu đề, cùng cỡ chữ và độ đậm | Một mặt chữ chính mảnh hơn + một chữ nghiêng có cá tính làm điểm nhấn (lab A: Inter Tight + Fraunces Italic) |
| Cam hơi nâu | Nút dùng `#C2410C` (accent-ink), không dùng cam thương hiệu `#F97316` | Đề xuất cam tươi `#FF5B1F` làm màu thương hiệu. **Lưu ý:** chữ trắng trên `#FF5B1F` chỉ đạt 3,1:1, dưới chuẩn AA 4,5:1 cho chữ nhỏ (V3 dùng `#C2410C` để đạt 5,2:1, đó là lý do màu ngả nâu). Hướng xử lý: nút cam dùng **chữ đen** (6,8:1), hoặc chữ trắng ≥ 18px đậm. |
| Portfolio như báo cáo kỹ thuật | Mỗi mẫu đi kèm tên font, mã màu, danh sách tính năng | Showroom: ảnh lớn, bộ lọc, xem desktop/mobile, "Mở thử". Thông số kỹ thuật chuyển xuống trang chi tiết. |
| Dịch vụ, quy trình nhiều chữ | Lưới 6 ô chữ và dải 6 bước chữ | Ô dịch vụ có minh hoạ sống (widget đặt lịch, giỏ hàng, xem trước Google). Quy trình kể bằng hình. |
| Bảng giá như báo giá nội bộ | Bảng 5 dòng nhiều số, chia 3 tab mô hình | Chọn nhu cầu → gợi ý gói. Thẻ gói nói rõ phù hợp với ai, nhận gì, chi phí đầu, chi phí định kỳ, ai lo hosting/domain, quyền mã nguồn. **Giữ nguyên số.** |
| Form, footer đơn điệu | Form 3 ô trên nền xám | Form ngắn có các lựa chọn bấm nhanh; footer có thông điệp thương hiệu (chờ Founder cung cấp thông tin liên hệ) |
| Khoảng trắng bất thường | Ảnh trong `specs/004-v3/evidence` chụp **trước** khi sửa Reveal. Bản preview hiện tại không còn (đã chụp lại 24 ảnh mới). | Đã thay ảnh chứng cứ |
| Mẫu ít đa dạng | Cả 3 concept cùng nền kem, chữ serif, ảnh Blender tông be | Ma trận đa dạng (mục 6). Mỗi mẫu có màu, chữ, bố cục và chức năng riêng. |

## 2. Nghiên cứu: những gì đã kiểm tra trực tiếp

**Truy cập được và có ảnh chụp:**
- MONA: 6 trang.
- Studio: trang chủ và Showcase.
- Pentagram.
- Apple.
- CSS Design Awards.

**Không truy cập được từ cloud** (không viết kết luận về các site này):
- Awwwards: lỗi 502.
- Codrops, Land-book: bị chặn kiểm tra bot của Cloudflare.
- SiteInspire: bị chặn bởi Vercel checkpoint (lỗi 429).
- Godly: không phân giải được tên miền.
- Pentagram và Apple chỉ tải được một phần ảnh (CDN ảnh bị chặn).

**Cách bù:**
- Founder chạy `tools/moodboard/capture.mjs` trên máy cá nhân, hoặc gửi screenshot như 12 ảnh vừa gửi.
- 12 ảnh đó đã được dùng làm "neo phong cách" trong ma trận ở mục 6. Chỉ lấy tinh thần, không chép bố cục.

**MONA Media** (`research/shots/mona-*.jpg`; facts.json `mona-*`):
- **Định vị bằng quy mô và niềm tin số lượng:**
  - Hero có ảnh đội ngũ.
  - Gạch đầu dòng "900+ doanh nghiệp".
  - Câu "12.000+ khách hàng".
  - Hotline nổi bật.
- **Giá công khai ngay sau hero:**
  - Theo mẫu: 12–20 triệu.
  - Độc quyền: từ 35 triệu.
  - Kho mẫu: từ 3.990.000đ.
  - Bài bảng giá nêu bảo trì 2–5 triệu/năm.
- **Kho mẫu 252 giao diện** chia 10 nhóm (bán hàng 103, giới thiệu 60, khách sạn–resort 22, giáo dục 20, bất động sản 16, du lịch 11, tin tức 10, landing 8, nhà hàng 2):
  - Mỗi thẻ có mockup laptop+điện thoại, "Xem demo", "Đặt ngay" và tag.
  - Có phân trang (32 trang).
- **Dự án:** lưới ảnh chụp dài cả trang, nút "Xem live", câu "1000+ dự án".
- **SEO:**
  - Mỗi ngành một landing page (ví dụ nha khoa) với bài dài.
  - JSON-LD FAQPage, CollectionPage, BreadcrumbList, Article.
  - Chạy WordPress.
  - Toàn site dùng một font (Mulish).
- **Nhận định:**
  - MONA mạnh về khối lượng, giá minh bạch, nội dung SEO và tín hiệu tin cậy.
  - MONA yếu về art direction: trang dày đặc, banner kiểu quảng cáo, mockup đồng dạng.
  - BizForge **không cạnh tranh bằng số lượng** (và không được dùng số liệu giả). BizForge cạnh tranh bằng chất lượng thiết kế, bản mẫu chạy thật, phân cấp gói rõ ràng và showroom chọn lọc.

**Studio (Nhật)** (`studio-*.jpg`):
- Trang chủ cho 3 lối khám phá:
  - theo **loại site** (doanh nghiệp, tuyển dụng, dịch vụ);
  - theo **ngành** (ẩm thực, lưu trú, giải trí, chính quyền);
  - theo **vấn đề** (vận hành LP, chuyển đổi nền tảng).
- Logo khách hàng thật làm tín hiệu tin cậy.
- Trang Showcase:
  - Hero là collage ảnh chụp các site thật.
  - Chip lọc theo thể loại.
  - Mục "Editor's pick".
  - Thẻ có ngành, URL, người làm.
- **Bài học:** cho khách tìm mẫu theo ngành **và** theo vấn đề; showroom là một sản phẩm riêng.

**Pentagram** (`pentagram-*.jpg`):
- Hero là một **câu có thể chọn**: "We design [Everything ▾] for [Everyone ▾]".
- Đây là nguồn cảm hứng cho phương án B: biến bộ lọc thành câu nói tự nhiên.

## 3. BizForge cần cải thiện để cạnh tranh (ưu tiên)
1. Màn hình đầu phải cho thấy **nhiều phong cách** ngay, không để một mẫu mỹ phẩm đại diện cho toàn bộ.
2. **Showroom** lọc theo ngành, phong cách, cấp độ; xem desktop/mobile; mở bản chạy thật; nút "Làm mẫu tương tự".
3. **Ít nhất 6–8 mẫu thật** khác nhau về màu, chữ và bố cục. Đây là điểm yếu lớn nhất hiện nay.
4. **Trang ngành** cho SEO (`/thiet-ke-website-nha-hang`…) có nội dung thật: vấn đề, chức năng, mẫu, chi phí tham khảo, FAQ. MONA đang thắng ở đây.
5. **Bảng giá dễ hiểu** theo nhu cầu. Số giữ nguyên.
6. **Tín hiệu tin cậy thật**:
   - quy trình;
   - cam kết hoàn tiền nếu Founder duyệt chính sách;
   - bản mẫu chạy thật;
   - thông tin pháp nhân khi Founder cung cấp.
   - Không dùng số liệu giả.
7. **Song ngữ Việt–Nhật** cho mẫu doanh nghiệp Nhật. Đây là lợi thế MONA không nhấn mạnh.

## 4. Ba creative direction (đã dựng thật, xem trên preview)

| | A · Showroom | B · Chọn mẫu | C · Playground |
|---|---|---|---|
| Ý tưởng | Chữ cực lớn, chính xác + một chữ nghiêng cam; dải mẫu nghiêng chạy ngang; showroom có bộ lọc | Một câu tương tác "Tôi cần website cho [ngành] mang phong cách [ ]" → mẫu phù hợp hiện ngay (desktop+mobile); danh mục kiểu studio Nhật, rê chuột ra ảnh | Mẫu như sticker kéo thả quanh tiêu đề; gallery cuộn ngang ghim màn hình |
| Cảm giác | Studio sáng tạo cao cấp, tự tin | Tinh tế, biên tập, Nhật Bản, nhiều khoảng trắng | Trẻ, nhiều màu, vui |
| Chữ | Inter Tight + Fraunces Italic | Noto Serif Display (mảnh) + Hanken Grotesk | Geologica |
| Công nghệ đã thử | Motion (layout filter), CSS marquee | Motion (presence), popover | Motion drag + **GSAP ScrollTrigger** |
| Điểm mạnh | WOW ngay, dễ mở rộng, chuyển đổi tốt | Giúp khách tự tìm đúng mẫu nhanh nhất; hợp thị trường Nhật | Đáng nhớ, thể hiện năng lực tương tác |
| Rủi ro | Cần nhiều mẫu đẹp để dải chạy ngang không lặp | Chỉ đẹp khi chữ serif hiển thị tốt; kém WOW hơn A | Dễ bị xem là "đồ chơi"; khó cho khách lớn tuổi |
| Ảnh | `evidence/lab-a-*.jpg` | `evidence/lab-b-*.jpg` | `evidence/lab-c-*.jpg` |

**Khuyến nghị:**
- Lấy **A làm nền**.
- Ghép **câu chọn mẫu của B** làm section thứ hai.
- Dùng **gallery ngang của C** cho trang `/mau-website`.
- Founder quyết định cuối cùng.

**Lưu ý trung thực:**
- Lab mới dựng **hero và showroom**.
- 5 ô màu ("Thời trang", "Nội thất"…) là **poster chữ cho hướng chưa làm**, có nhãn "Đang thực hiện". Đó không phải website.

## 5. Bố cục homepage đề xuất (theo khuyến nghị A+B)
1. **Header:**
   - logo;
   - 4 mục điều hướng;
   - CTA cam "Nhận thiết kế mẫu";
   - menu mobile toàn màn hình.
2. **Hero:** "Website khác biệt. Kinh doanh *bứt phá.*", "Trải nghiệm trước. Quyết định sau.", dải mẫu chạy ngang.
3. **Chọn mẫu cho ngành của bạn:** câu tương tác, mẫu hiện ngay, nút "Mở bản chạy thật".
4. **Showroom:** lọc theo ngành, phong cách, cấp độ; xem desktop/mobile; "Làm mẫu tương tự".
5. **Trải nghiệm trước:** 4 cảnh kể chuyện (gửi thông tin → nhận bản mẫu trên điện thoại → góp ý → mới thanh toán).
6. **Dịch vụ bằng minh hoạ sống:**
   - đặt lịch;
   - giỏ hàng;
   - CMS sửa nội dung;
   - xem trước Google/AI;
   - motion;
   - 3D;
   - hosting và bảo trì;
   - AI Chatbot (ghi "sắp có").
7. **5 cấp độ thiết kế:** mỗi cấp gắn với 1 mẫu thật để khách thấy vì sao giá khác nhau.
8. **Bảng giá dạng chọn nhu cầu.** Giữ logic và số hiện tại.
9. **FAQ thật** (FAQPage schema).
10. **Liên hệ:** form ngắn và kênh Zalo/điện thoại khi Founder cung cấp.
11. **Footer.**

## 6. Portfolio Diversity Matrix (20 mẫu)

Tình trạng: ✅ đã có (cần làm lại ảnh) · 🧪 đã thử kỹ thuật · ⬜ chưa làm. **Đậm** = nằm trong 8 mẫu ưu tiên.

| # | Cấp | Ngành | Tên giả định | Phong cách | Chức năng chính | Neo tham khảo | TT |
|---|---|---|---|---|---|---|---|
| 1 | Starter | Quán cà phê | Rang | Organic ấm | Menu, bản đồ, nút Zalo | — | ⬜ |
| 2 | Starter | Chuyên gia/thương hiệu cá nhân | — | Corporate tối giản | Giới thiệu, lịch hẹn | LIRONA (chữ) | ⬜ |
| 3 | Starter | Nha khoa/phòng khám | — | Clean medical | Bảng dịch vụ, yêu cầu đặt lịch | Looka Dentist | ⬜ |
| 4 | Starter | Trung tâm ngoại ngữ | — | Colorful thân thiện | Khoá học, form đăng ký | SprachHaus | ⬜ |
| 5 | L1 | **Mỹ phẩm** | **Sương** | Luxury Editorial | Giỏ hàng, thành phần | Herbivore (ảnh) | ✅ |
| 6 | L1 | Spa | **Lặng** | Organic Premium | Chọn liệu trình, đặt lịch | Spa interior | ✅ |
| 7 | L1 | **Nhà hàng** | **Mộc** | Food storytelling, ảnh tràn | Menu theo mùa, đặt bàn | Adachi | ✅ |
| 8 | L1 | **Sản xuất / B2B** | — | Corporate Professional | Danh mục sản phẩm, form RFQ | Groupe Cera | ⬜ |
| 9 | L1 | **Doanh nghiệp Nhật** | — | Japanese Minimalism | Song ngữ JA/VI, chữ dọc | Gôra Kadan, IZAI | ⬜ |
| 10 | L1 | Bất động sản | — | Luxury editorial grid | Dự án, tiến độ, đăng ký xem nhà | FORMA | ⬜ |
| 11 | L2 | **Creator/KOL** | — | Creative Motion, collage | Portfolio, media kit, booking | LIRONA | ⬜ |
| 12 | L2 | **Thời trang** | — | Bold Typography e-commerce | Lọc sản phẩm, size, giỏ hàng | pop-art | ⬜ |
| 13 | L2 | Khách sạn/resort | — | Hospitality experience | Chọn ngày phòng, scroll story | — | ⬜ |
| 14 | L2 | Startup công nghệ | — | Technology futuristic | Demo sản phẩm động | — | ⬜ |
| 15 | L2 | Kiến trúc | — | Interactive storytelling | Dự án cuộn ngang | FORMA | ⬜ |
| 16 | L3 | **Nội thất** | — | Selective 3D | Cấu hình sản phẩm 3D | Softo | 🧪 |
| 17 | L3 | Mỹ phẩm (bản nâng cấp Sương) | Sương 3D | Product viewer 360° | Xoay, đổi màu | lab 3D | 🧪 |
| 18 | L3 | Du lịch | — | Bản đồ hành trình 3D nhẹ | Lịch trình, đặt tour | — | ⬜ |
| 19 | L4 | Ra mắt sản phẩm (nước hoa) | — | Immersive 3D scroll | Trải nghiệm toàn trang | — | ⬜ |
| 20 | L4 | Bất động sản cao cấp | — | Tham quan 3D | Tour căn hộ | — | ⬜ |

Phân bổ: Starter 4, L1 6, L2 5, L3 3, L4 2 (đủ 20). Phủ 20 ngành trong brief.

**Đánh giá tái sử dụng:**
- **Sương:** giữ bố cục; thay toàn bộ ảnh (B1–B5).
- **Lặng:** giữ; thay ảnh.
- **Mộc:** giữ chức năng (menu, đặt bàn). **Làm lại hero và ảnh** theo hướng ảnh món ăn tràn màn hình + chữ serif lớn. Ảnh Blender hiện tại không đạt.
- Cả 3 mẫu cũ cùng tông kem. Khi đặt cạnh nhau, cần đổi ít nhất một mẫu sang màu đậm (Mộc nền tối) để tăng đa dạng.

## 7. 8 mẫu ưu tiên (Lean MVP)

| Thứ tự đề xuất | Mẫu | Công nghệ | Ảnh cần | Công Claude* | Giá trị kinh doanh |
|---|---|---|---|---|---|
| 1 | Sương (làm lại ảnh) | có sẵn | B1–B5 | 0,5 ngày | Ngành mỹ phẩm/online shop đông khách |
| 2 | Mộc (hero mới, nền tối) | có sẵn | C1–C2 + 2 ảnh mới | 1 ngày | Nhà hàng/cà phê rất nhiều SME |
| 3 | Lặng (đổi ảnh) | có sẵn | 3 ảnh | 0,5 ngày | Spa là phân khúc nhiều nhu cầu đặt lịch |
| 4 | Sản xuất / B2B | Next + Motion | 4 ảnh | 1,5 ngày | Khách B2B trả cao, ít đối thủ đẹp |
| 5 | Doanh nghiệp Nhật | Next, JA/VI | 3 ảnh | 1,5 ngày | Lợi thế khác biệt cho thị trường Nhật |
| 6 | Nội thất 3D | R3F (đã thử) | 3 ảnh + mô hình | 2–3 ngày | Chứng minh gói L3, upsell |
| 7 | Thời trang e-commerce | Motion | 5 ảnh | 2 ngày | Chứng minh bán hàng online |
| 8 | Creator | GSAP | 4 ảnh (nhân vật hư cấu, không giống người thật) | 2 ngày | Nhóm creator trong định hướng |

\*Ước lượng thời gian làm việc của Claude sau khi có ảnh. Founder mất khoảng 1–2 giờ ChatGPT cho mỗi mẫu. Tổng khoảng 11–13 ngày làm việc, **0đ** (preview Cloudflare miễn phí).

## 8. Lộ trình lên 20 mẫu
- **Đợt 1** (song song với bán hàng): 8 mẫu ở mục 7.
- **Đợt 2:** Starter ×4 (#1–4).
  - Dựng nhanh từ bộ khung chung nhưng **khác art direction**.
  - Đây cũng là nền cho Prototype Generator.
- **Đợt 3:** L2 còn lại (#10, 13, 14, 15) và L3 du lịch (#18).
- **Đợt 4:** L4 (#19, 20), chỉ khi có khách quan tâm gói L4.
- **Quy tắc chung:**
  - Mỗi mẫu qua Visual Quality Gate (chụp màn hình → phê bình → sửa) trước khi vào showroom.
  - Không tối ưu quá **1,5 lần** công ước lượng: quá mức đó thì dừng và hỏi Founder.

## 9. Visual assets cần Founder cung cấp
Đã có danh sách chi tiết cho Sương, Mộc, Homepage và logo tại `specs/004-v3/image-requests.md`. Ảnh cho các mẫu mới (mục 7, #4–8) sẽ được bổ sung vào **cùng file đó** sau khi Founder chốt danh sách mẫu, để tránh làm prompt cho mẫu bị loại.

## 10. Skill & thư viện

| Công cụ | Đã thử thật? | Giấy phép | Kích thước | Đề xuất |
|---|---|---|---|---|
| Motion | ✅ lọc showroom, kéo thả, chuyển cảnh | MIT | đã dùng sẵn | Dùng |
| GSAP + ScrollTrigger | ✅ gallery ngang ghim màn hình (lab C) | "Standard no-charge license", miễn phí cả thương mại (xem lưu ý) | ~44 KB gzip | Dùng cho mẫu L2+ |
| Three.js + React Three Fiber + drei | ✅ xem 360° + đổi màu (lab 3D) | MIT | ~270 KB gzip, **chỉ tải ở trang 3D** | Dùng cho L3/L4 |
| Lenis | ✅ (V3) | MIT | nhỏ | Dùng |
| shadcn/ui + Radix | Chưa | MIT | — | Dùng cho form, CMS, trang quản trị của Prototype Generator |
| Lottie (dotLottie) | Chưa: thiếu file animation | MIT | — | Khi có animation sóc |
| React Bits, Magic UI, Aceternity UI, Motion Primitives | **Chưa thử được:** site registry không nằm trong danh sách mạng cho phép | Chưa xác minh | — | Founder cho phép mở host, hoặc em dựng hiệu ứng tương đương bằng Motion/GSAP (phần lớn các thư viện này bọc Motion) |
| Codrops | Chưa: bị chặn kiểm tra bot | — | — | Founder gửi link demo cụ thể |
| Agent Skills (Anthropic Frontend Design, Impeccable, UI UX Pro Max, Vercel) | **Chưa:** nằm ở repo GitHub ngoài phạm vi phiên này | — | — | Founder đồng ý gắn các repo này ở chế độ chỉ đọc (miễn phí), em đọc và áp dụng |

**GSAP: đã đọc nguyên văn tại gsap.com/standard-license (2026-12-15):**
- Được dùng miễn phí cho website/ứng dụng thương mại. Khách trả phí một lần để làm website là hợp lệ.
- Cấm: dùng GSAP trong công cụ dựng animation trực quan không cần code, cạnh tranh với Webflow; không gỡ thông báo bản quyền.
- Phần tóm tắt ghi: nếu người dùng cuối phải trả phí để truy cập sản phẩm thì cần gói Business. Với website có khu vực thành viên trả phí, kiểm tra lại trước khi dùng.
- Kết luận: dùng được cho website khách. Prototype Generator chỉ sinh code nội bộ, không bán thành công cụ kéo-thả có GSAP.

**Hiệu năng lab** (bản build, đo bằng Chromium cloud):
- 0 lỗi console, 0 tràn ngang ở 1440px và 390px.
- 3D chạy bằng GPU giả lập phần mềm nên chất lượng hình thấp hơn trên máy thật; **cần thử trên điện thoại thật**.

## 11. Ước lượng công và chi phí (0đ tiền mặt)

| Hạng mục | Công Claude |
|---|---|
| Homepage V4 theo hướng được duyệt (toàn bộ section, responsive, test) | 3–4 ngày |
| Trang `/mau-website` + trang chi tiết mẫu | 1 ngày |
| Trang ngành SEO: khung + 3 trang đầu (nhà hàng, spa, mỹ phẩm) có nội dung thật | 2 ngày |
| 8 mẫu ưu tiên | 11–13 ngày |
| Business Engine, luồng 1 (Analyzer, Scoring, CRM import + Follow-up, Proposal) | 4–5 ngày, chạy song song |

## 12. Tiến độ Business Engine (cập nhật 2026-12-14)

| Chức năng | Trạng thái | Ghi chú |
|---|---|---|
| Website Quality Analyzer | **Xong v1** (`tools/scan/analyze.mjs`) | Chụp desktop/mobile, Lighthouse mobile, kiểm tra SEO/mobile/chuyển đổi, liệt kê vấn đề bằng lời dễ hiểu, xuất CSV đúng sheet `Website_Audit`. Đã chạy thử trên 3 trang. |
| Opportunity Scoring | **Xong v1** (`tools/scan/score.mjs`, `config/scoring.json`) | 6 tiêu chí theo CRM, mỗi điểm kèm lý do, thiếu dữ liệu thì ghi "chưa xác minh". 7/7 unit test đạt. |
| Sales CRM | Khung v1 | Hai CSV trên dán thẳng vào CRM. Còn thiếu: công cụ nhập tự động. |
| Follow-up Management | Chưa | Việc tiếp theo trong luồng 1 |
| Proposal Generator | Chưa | Sau Follow-up |
| Business / Creator Scanner | Chưa | Chờ quyết định key/Places. Trong lúc chờ: Founder nhập tay danh sách theo `tools/scan/examples/prospects.sample.csv` |
| Prototype Generator | Chưa | Sau khi duyệt giao diện |

## 12b. Cập nhật 2026-12-15 (sau quyết định A+B)

- **Homepage V4** dựng tại `/vi/v4` (noindex, preview có mật khẩu): hero là showroom chạy thật, bộ chọn mẫu (ngành × cảm giác × chức năng → mẫu gần nhất + gói gợi ý), showroom có tìm kiếm và lọc ngành/phong cách/cấp độ/chức năng, xem máy tính/điện thoại, "Đăng ký thiết kế tương tự" điền sẵn vào form. Màu #FF5B1F dùng làm nền nút với chữ đen (6,2:1); chữ cam nhỏ trên nền trắng dùng #CF3E08 (4,8:1). Bỏ chữ nghiêng nhấn một từ, nhãn viết hoa, mũi tên ký tự.
- **Catalog** `src/content/showroom.ts`: dữ liệu mẫu tách khỏi giao diện, chỉ hiện `status: "live"`. Thêm mẫu mới = thêm một mục.
- **Chưa nghiệm thu.** Hạn chế em thấy: cả 3 mẫu hiện có cùng tông be/serif nên showroom chưa thể hiện được độ đa dạng; dịch vụ và bảng giá chưa dựng lại (menu "Bảng giá" trỏ về V3, không đổi giá).
- **Business Scanner V1** + benchmark thật: xem `specs/006-business-scanner/`.
- **Reference-driven Design** (Founder điều chỉnh 2026-12-15): Reference Library 41 site, 5 mẫu thử mới, Showroom 8 mẫu đọc từ `showroom.json`, trang chi tiết `/vi/v4/mau/<mã>`. Xem `specs/007-reference-library/`.

## 13. Quyết định cần Founder
1. Chọn hướng: A, B, C, hay A+B như khuyến nghị.
2. Màu cam mới `#FF5B1F` và cách xử lý độ tương phản: chữ đen trên nút cam, hoặc chữ trắng cỡ lớn.
3. Duyệt danh sách và thứ tự 8 mẫu ưu tiên ở mục 7.
4. Cho phép mở host các thư viện UI (React Bits, Magic UI, Aceternity, Motion Primitives, Codrops) để thử. Tuỳ chọn.
5. Cho phép gắn repo Agent Skills ở chế độ chỉ đọc. Tuỳ chọn.
6. Các quyết định Business Engine còn treo: key YouTube, Google Places, nơi chạy quét website.
