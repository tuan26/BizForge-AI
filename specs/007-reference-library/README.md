# Reference-driven Design: Reference Library + thử nghiệm 5 mẫu

Cập nhật 2026-12-15. Founder đổi phương pháp: tìm website đẹp đang chạy → phân tích → tái hiện trong phạm vi được phép → tuỳ biến thành mẫu BizForge → đưa vào Showroom.

## 1. Quy tắc quyền sử dụng (áp dụng cho mọi mẫu)

| Loại nguồn | Được làm gì | Ghi trong catalog |
|---|---|---|
| Website bên thứ ba (Awwwards, CSSDA, Studio, MONA…) | Chỉ học bố cục, kỹ thuật, art direction. **Không** chép code, chữ, ảnh, logo. | `references` (mã REF), không hiện công khai |
| Template có giấy phép thương mại (MIT, CC BY, Codrops) | Tái hiện, tuỳ biến, ghi công nếu giấy phép yêu cầu | `kind: "licensed-template"`, `credit` |
| Concept BizForge tự dựng | Toàn quyền | `kind: "concept"` |
| Dự án khách hàng thật | Chỉ khi có hợp đồng và khách đồng ý | `kind: "client"` (hiện chưa có) |

## 2. Nguồn đã thử (từ cloud, không vượt chặn)

| Nguồn | Kết quả |
|---|---|
| CSS Design Awards | ✅ Đọc được, robots cho phép. Lấy 144 site đoạt giải theo 8 ngành, chọn 111 (đợt 1: 41, đợt 2 ngày 15/12: 70) |
| Studio Showcase (Nhật), MONA | ✅ Đã dùng ở V4 research |
| Awwwards, Land-book, Lapa Ninja, SiteInspire, Codrops site, Godly | ❌ Chặn bot (403/429) hoặc chuyển sang host khác. Không vượt |
| HTML5 UP, ThemeWagon, Webflow Cloneables, Framer Marketplace, One Page Love | ⏸ Host chưa nằm trong danh sách mạng cho phép |
| GitHub (template OSS) | ✅ Tìm được, nhưng template MIT phần lớn là SaaS phổ thông, thẩm mỹ thấp hơn site đoạt giải |
| Codrops demo trên GitHub | ✅ Giấy phép trong README: "dùng miễn phí trong dự án cá nhân/thương mại, không phát hành lại nguyên bản". Ảnh/media trong demo có giấy phép riêng |

**Phát hiện chính:** site đẹp nhất (đoạt giải) đều **không có quyền clone**; template có giấy phép thì thẩm mỹ thấp. Vì vậy cách hiệu quả là: **học từ site đoạt giải + tự dựng bằng thư viện có giấy phép** (Motion, R3F, Codrops technique, React Bits…), không sao chép giao diện.

## 3. Công cụ (đã kiểm tra giấy phép)

| Công cụ | Việc | Giấy phép | Dùng? |
|---|---|---|---|
| Playwright (có sẵn) | Chụp desktop/mobile/toàn trang, kiểm tra tương tác, overflow, lỗi console | Apache-2.0 | ✅ Đang dùng |
| Claude Code + skill frontend-design, Impeccable (tham khảo) | Phân tích ảnh, dựng lại frontend | Apache-2.0 | ✅ Đang dùng (không chạy script của Impeccable) |
| abi/screenshot-to-code | Ảnh → code | MIT | ⏸ Cần API key mô hình trả phí → chưa dùng. Claude Code làm được việc này |
| BackstopJS / pixelmatch | So sánh ảnh giao diện tự động | MIT / ISC | 🔜 Dùng khi cần so độ trung thực với template có giấy phép |
| Lighthouse (đã cài trong tools/scan) | Hiệu năng, a11y | Apache-2.0 | ✅ |
| Motion, GSAP, Lenis | Chuyển động | MIT / GSAP Standard (đã đọc: dùng được cho web khách) / MIT | ✅ |
| Three.js, React Three Fiber, drei | 3D | MIT | ✅ |
| React Bits | Component hiệu ứng | MIT + Commons Clause: dùng trong website được, **không bán lại component** | ✅ khi cần |
| Magic UI, Motion Primitives | Component | MIT | ✅ khi cần |

## 4. Reference Library

`references.json`: 111 mục (REF-001 … REF-111), 18 ngành, 24 site có WebGL/3D. Ngành còn mỏng: Kiến trúc (2), Creator (2), Chuyên gia (4); CSSDA không có trang lọc riêng cho nha khoa hay quán cà phê Việt Nam. Mỗi mục có: URL, ngành, quốc gia (khi xác định được), phong cách, màu chủ đạo (trích tự động từ ảnh), typography, layout, hiệu ứng (tag CSSDA), chức năng, điểm thẩm mỹ, mức phù hợp thương mại, giấy phép, quyền clone, công ước tính, trạng thái.

Chưa có: ảnh desktop/mobile/toàn trang chụp từ site gốc (cloud không mở được site gốc) và `ux_score`. Chụp trên máy Founder: `node tools/refs/capture.mjs` (xem phần 6).

## 5. Thử nghiệm 5 mẫu (kết quả thật)

| Mã | Mẫu | Ngành | Phong cách | Cấp | Học từ | Kỹ thuật |
|---|---|---|---|---|---|---|
| BF-DRINK-001 | Mía Mía | Đồ uống | Bold graphic, nền đổi màu theo vị | L2 | HUMO, Thunderbuns, Cà Phê 24/7 | Motion, SVG tự vẽ, giỏ hàng |
| BF-CORP-001 | Hekura Precision | Sản xuất B2B | Industrial, xanh cobalt | L3 | VKI, JB Energies, Starforge | R3F chi tiết máy dựng bằng code, tách lớp, form RFQ |
| BF-JAPAN-001 | TSUGU 継 | Doanh nghiệp Nhật | Typographic Nhật, chữ dọc, đỏ son | L1 | URBANEX, Stratejinji, onsenSPA | Song ngữ JA/VI, writing-mode dọc |
| BF-EDU-001 | Hạt Chữ | Giáo dục | Playful tím/xanh chanh | Starter | Common Language, Living Alphabet | Chữ cái kéo thả, chọn lịch học thử |
| BF-3D-001 | Ghế Lá | Nội thất | Product configurator 3D | L3 | Koèsia, KARE, Made Good | R3F ghế dựng bằng code, đổi vải/gỗ/chân, giá tức thì |

**Đo thực tế:**
- Thời gian AI dựng 5 mẫu (code + build + chụp + sửa lỗi mobile): khoảng **9 phút** máy chạy. Chưa tính thời gian Founder duyệt.
- Mỗi mẫu 76–143 dòng code giao diện. Không cần ảnh chụp: dùng SVG, chữ và 3D dựng bằng code.
- Chi phí: 0 đ.
- Kiểm thử: 1440px và 390px đều 0 lỗi console, 0 tràn ngang. Phải sửa 3 lỗi chồng chữ trên mobile và ánh sáng 3D sau vòng chụp đầu.
- Bundle 3D (three + drei) chỉ tải trên trang có 3D (~900 KB thô).

**Đánh giá thẳng:** đây là bản **first draft**: đa dạng hơn hẳn 3 mẫu cũ (8 mẫu, 8 bảng màu, 8 cặp chữ), nhưng chưa đạt độ hoàn thiện của site đoạt giải. Thiếu nhất: ảnh thật có giấy phép (món ăn, nội thất, con người). Chưa nghiệm thu.

**Khả năng tự động hoá:** bước tìm–phân loại–chụp–đưa vào catalog–xuất preview đã tự động. Bước thiết kế vẫn cần AI dựng từng mẫu và người duyệt thẩm mỹ.

## 6. Bước tiếp theo
1. Founder duyệt 5 mẫu. Mẫu đạt thì giữ, mẫu chưa đạt thì sửa hoặc bỏ.
2. Bổ sung ảnh có giấy phép (Unsplash/Pexels, ghi nguồn) hoặc ảnh Founder cung cấp. Ưu tiên nhà hàng, spa, nội thất.
3. Mở rộng Reference Library lên 100–200 (thêm CSSDA theo trang, Studio Japan, nguồn khác khi được mở host).
4. Lên 20 mẫu theo Diversity Matrix, sau đó 50/100/200.
