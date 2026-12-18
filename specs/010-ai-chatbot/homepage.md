# Trang chủ mới: nội dung đề xuất và wireframe

Trạng thái: **đề xuất chờ Founder duyệt**. Chưa sửa code website. Wireframe xem ảnh `wireframe/desktop.png`, `wireframe/mobile.png` (nguồn: `wireframe/index.html`, chỉ là khung xám, không phải thiết kế cuối).

## 0. Ràng buộc trung thực (áp dụng cho mọi câu chữ dưới đây)

Hôm nay BizForge **chưa có** chatbot chạy thật, chưa có kênh nào tích hợp, chưa có khách dùng chatbot. Vì vậy trang chủ mới:
- Demo luôn mang nhãn **“Demo mô phỏng”** cho tới khi Phase 2 nối API thật.
- Kênh: Website ghi **“Đang phát triển”**; Messenger, Zalo OA, TikTok ghi **“Dự kiến”**. Đổi nhãn chỉ khi kênh đó chạy thật.
- CTA chính là **“Đăng ký dùng thử sớm”** (đi vào form liên hệ → CRM hiện có), không phải “Dùng thử miễn phí”, vì chưa có gì để dùng thử.
- Ẩn nút “Đăng nhập” cho tới khi có ứng dụng quản trị (Phase 3).
- Không số liệu, khách hàng, logo đối tác, testimonial. Bảng giá chỉ hiện phạm vi gói và nhãn “Sắp công bố” (`PRICING_PUBLIC=false`).

## 1. Menu

- Ngang: **AI Chatbot · Thiết kế website · Giải pháp AI · Demo · Bảng giá**. Phải: VI/EN/JA, nút cam “Đăng ký dùng thử sớm”.
- Khu vực Thiết kế website giữ menu cũ (Showroom, Tư vấn mẫu, Dịch vụ, Quy trình, Bảng giá, Hỏi đáp) dạng cột trái cố định trên desktop, ngăn kéo trên mobile.
- Giữ nút “Trò chuyện với BizForge”, nhưng đổi hành vi: mở khung chat demo BizForge Assistant (Phase 1 mô phỏng). Form liên hệ vẫn có trong khung chat (“Để lại thông tin”).

## 2. Thứ tự section (≈ 68% nội dung nói về chatbot)

| # | Section | Nội dung chính | Ghi chú |
|---|---|---|---|
| 1 | **Hero + demo chat** | Tiêu đề, phụ đề, 2 CTA, khung chat gõ thử được ở bên phải (mobile: ngay dưới tiêu đề) | Chatbot |
| 2 | Vấn đề → cách làm | 3 vấn đề, 3 cách BizForge xử lý (gộp mục 3–5 của kế hoạch) | Chatbot |
| 3 | Trả lời từ dữ liệu của bạn | Sơ đồ: tài liệu, FAQ, bảng giá, website → bạn duyệt → bot dùng. Ví dụ câu từ chối khi thiếu dữ liệu | Chatbot, điểm khác biệt chính |
| 4 | Kênh | Website, Messenger, Zalo OA, TikTok kèm nhãn trạng thái | Chatbot |
| 5 | Demo theo ngành | 4 thẻ chạy được (BizForge, Spa Lặng, Mỹ phẩm Sương, Nhà hàng Mộc) + 3 thẻ “Sắp có” (Gara Bền, Hoa Ngõ, Vải Thô) | Chatbot |
| 6 | Hộp thư và chuyển nhân viên | Ảnh giao diện mô phỏng hộp thư: nhãn Khách/AI/Nhân viên, nút Tiếp quản, nguồn câu trả lời. Ghi “Dự kiến · Phase 3” | Chatbot |
| 7 | Bảng giá chatbot | 3 gói, phạm vi và hạn mức; giá “Sắp công bố” | Chatbot |
| 8 | Quy trình triển khai | 4 bước | Chatbot |
| 9 | Thiết kế website | Thanh trượt trước/sau (lấy từ V2 phương án C), 4 mẫu Showroom tiêu biểu, link Showroom và Tính giá | Website |
| 10 | Tư vấn ứng dụng AI | 3 hình thức tư vấn | Tư vấn |
| 11 | Hỏi đáp | 6–8 câu | Chung |
| 12 | CTA cuối + Footer | Form ngắn; footer có “Build Fast. Grow Smart.” | Chung |

Trên mobile, section 2 và 3 gộp thành một khối cuộn ngang 3 thẻ để trang không quá dài.

## 3. Câu chữ đề xuất (tiếng Việt; EN/JA dịch sau khi chốt)

### Hero

Ba phương án tiêu đề (để trong i18n, A/B sau):
1. **“Khách nhắn lúc 11 giờ đêm vẫn được trả lời đúng giá, đúng chính sách.”** (đề xuất: cụ thể, kiểm chứng được bằng chính demo)
2. “Trợ lý AI trả lời khách theo đúng dữ liệu của doanh nghiệp bạn.”
3. “Khách hỏi. AI trả lời. Doanh nghiệp tăng trưởng.” (phương án trong kế hoạch; “tăng trưởng” là lời hứa chưa đo được nên em xếp sau)

Phụ đề: “BizForge dựng chatbot từ bảng giá, tài liệu và câu hỏi thường gặp của bạn. Câu nào chưa có dữ liệu, AI chuyển cho nhân viên thay vì đoán.”

Dòng thương hiệu phụ (nhỏ, trên tiêu đề): “Human-crafted, AI-powered.”

CTA: “Đăng ký dùng thử sớm” (chính) · “Xem demo theo ngành” (phụ).

Khung chat (Demo mô phỏng): tab ngành; 3 câu gợi ý cho mỗi ngành, ví dụ Spa Lặng: “Liệu trình đá nóng bao nhiêu tiền?”, “Chủ nhật có mở cửa không?”, “Có dịch vụ cho bà bầu không?” (câu thứ ba **cố ý** không có trong dữ liệu để demo thấy bot từ chối và chuyển người). Mỗi câu trả lời có dòng nhỏ “Nguồn: Bảng giá liệu trình · mục 2”.

### Section 2: Vấn đề → cách làm

| Vấn đề | Cách BizForge làm |
|---|---|
| Khách nhắn ngoài giờ, trả lời chậm thì khách hỏi chỗ khác | Bot trả lời ngay theo dữ liệu đã duyệt, cả ngoài giờ |
| Nhân viên trả lời mỗi người một giá, một chính sách | Giá và chính sách lấy từ một bảng duy nhất, AI không tự viết ra |
| Câu hỏi khó vẫn cần người | Bot nhận ra khi thiếu dữ liệu, gắn nhãn “Cần người” và chuyển nhân viên |

### Section 3: Trả lời từ dữ liệu của bạn

Tiêu đề: “AI chỉ nói điều bạn đã duyệt.”
Ba bước: “Gửi tài liệu, bảng giá, FAQ hoặc link website” → “BizForge tách thành từng mục để bạn duyệt” → “Bot trả lời kèm nguồn, mục nào chưa duyệt thì không dùng”.
Ví dụ đối chiếu hai cột: câu hỏi có dữ liệu (trả lời + nguồn) và câu hỏi không có dữ liệu (“Em chưa có thông tin về dịch vụ này, em chuyển chị qua nhân viên nhé.”).

### Section 4: Kênh

“Một bot, nhiều nơi khách nhắn.” Bốn thẻ: Website (Đang phát triển) · Facebook Messenger (Dự kiến) · Zalo OA (Dự kiến) · TikTok (Dự kiến). Chú thích: “Chúng tôi chỉ dùng kết nối chính thức của từng nền tảng.”

### Section 7: Bảng giá

“Bảng giá chatbot sắp công bố.” Ba thẻ chỉ có tên gói, phạm vi (số bot, kênh, phản hồi AI/tháng, tài khoản nhân viên) và nút “Nhận báo giá khi mở bán”. Dòng: “Phí triển khai trọn gói tính riêng; giảm khi làm kèm website.” Giá gợi ý nội bộ ở `architecture.md` §7.3, chưa đưa lên trang.

### Section 8: Quy trình

1. “Gửi tài liệu và kể về khách hàng của bạn.”
2. “BizForge dựng bot và kiểm tra bằng bộ câu hỏi thật của ngành.”
3. “Bạn duyệt dữ liệu và nhắn thử với bot.”
4. “Gắn lên website, theo dõi và bổ sung dữ liệu hằng tuần.”
Không ghi số ngày cho tới khi có dự án thật để đo.

### Section 9: Thiết kế website

“Website vẫn là nơi khách tin bạn.” Thanh trượt trước/sau (bản “trước” trung tính, không giễu nhại, theo review V2). 4 mẫu Showroom: Lặng (L1), Ghế Lá (L2/L3), Hekura (L3), Hiên Nam (L4). Link “Xem 38 mẫu” → `/vi/v6/mau`, “Tính giá website” → `/vi/v6/tinh-gia`. Mọi mẫu ghi “Concept · thương hiệu hư cấu”.

### Section 10: Tư vấn ứng dụng AI

“Chưa chắc nên dùng AI ở đâu? Bắt đầu bằng một buổi xem quy trình.” Ba thẻ: “Xem quy trình hiện tại và chọn 1–2 việc nên tự động hoá” · “Làm thử trên một việc nhỏ trước khi đầu tư” · “Hướng dẫn đội ngũ dùng công cụ AI an toàn với dữ liệu khách”. Không cam kết kết quả.

### Section 11: Hỏi đáp (gợi ý)

- AI có tự bịa giá không? → Không. Giá lấy từ bảng bạn duyệt; không có thì bot chuyển nhân viên.
- Dữ liệu của tôi có dùng cho doanh nghiệp khác không? → Không. Mỗi doanh nghiệp một kho dữ liệu riêng, tách ở mọi tầng.
- Tôi cần chuẩn bị gì? → Bảng giá, chính sách, FAQ hoặc link website.
- Đã kết nối được Zalo, Messenger chưa? → Trả lời đúng trạng thái lúc đó.
- Khác gì chatbot kịch bản? → Hiểu câu hỏi tự nhiên, có dấu hay không dấu, nhưng chỉ trả lời trong phạm vi dữ liệu.
- Có cần mua website của BizForge không? → Không bắt buộc. Widget gắn được vào website hiện có.

### Footer

Logo, 3 cột (Sản phẩm, Website, Công ty), “Build Fast. Grow Smart.”, thông tin pháp nhân để trống cho tới khi Founder cung cấp.

## 4. Nhận diện

- **Logo:** phát triển hướng C (`brand/logos/option-c-tail-b.svg`) thành bộ 16/32/64px riêng (không thu nhỏ một bản): 16px chỉ giữ khối chữ b + đuôi, 32px thêm khe hở, 64px đầy đủ. Làm thành một việc riêng, không chặn trang chủ. Review V2 đã ghi rủi ro của C: con sóc quá nhỏ và vòm trùng motif của mẫu Mây Spa.
- **Font:** giữ Be Vietnam Pro (thiết kế cho tiếng Việt) cho chữ đọc và Bricolage Grotesque cho tiêu đề, đã dùng ở V6 và đã đo trong Typography Lab (`specs/009-v6/typography.md`). Không thêm font mới nếu chưa đo.
- **Màu:** nền trắng, mực `#0E0E0C`, cam `#FF5B1F` chỉ cho CTA và điểm nhấn, chữ cam trên nền trắng dùng `#CF3E08` để đủ tương phản.
- **Hình ảnh:** ưu tiên giao diện chat, hộp thư, bảng dữ liệu thật của demo; không dùng hình robot hay não AI.

## 5. Route đề xuất

`/vi/home-ai` (trang chủ thử nghiệm), `/vi/ai-chatbot`, `/vi/demo`, `/vi/pricing`, `/vi/ai-solutions` (+ redirect `/vi/ai-consulting`), `/vi/contact`, `/vi/about`; bản `/en`, `/ja` sau khi chốt nội dung tiếng Việt. Không đụng `/v6`, `/vi`, Showroom. Khi Founder chọn, `/vi` chuyển sang trang mới bằng redirect, V6 giữ nguyên để đối chiếu.
