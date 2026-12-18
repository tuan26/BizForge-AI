# Nghiên cứu đối thủ: Preny (preny.ai)

Thu thập ngày 18/12/2026 bằng cách tải HTML công khai (11 trang + 6 trang hướng dẫn), tôn trọng `robots.txt` (chỉ chặn `/?slug`, `/?utm_campaign=`, `/api/`). Không đăng ký tài khoản, không đăng nhập `app.preny.ai`, không dùng thử bot. Mọi trích dẫn là nguyên văn trên trang; con số là **Preny tự công bố**, BizForge chưa kiểm chứng.

Nguồn: `https://preny.ai/` (trang chủ), `/bao-gia-dich-vu`, `/tinh-nang`, `/chinh-sach-mua-hang`, `/dieu-khoan`, `/chinh-sach-bao-mat`, `/huong-dan/bat-dau/dang-ky-tai-khoan`, `/huong-dan/chatbot/tong-quan-ve-chatbot/gioi-thieu-chatbot-preny`, `/huong-dan/chatbot/tong-quan-ve-chatbot/cac-nen-tang-bot-tra-loi`, `/huong-dan/chatbot/tich-hop-nen-tang`, `/huong-dan/chatbot/bot-chuyen-hoi-thoai-cho-nhan-vien/khi-nao-bot-chuyen-cho-nhan-vien`, `/huong-dan/nang-cap-goi/tong-quan`, `/huong-dan/dong-bo-pos/tong-quan`, `/sitemap/pages.xml`.

## 1. Định vị

- Tiêu đề trang: “AI chatbot Preny tăng 50% tỷ lệ mua hàng”. Hero: “Bộ giải pháp AI Agent bán hàng tự động”, phụ đề “giúp tăng hiệu quả chốt đơn lên đến 50%”. **Không dẫn nguồn** cho con số 50%.
- Đối tượng chính: shop bán hàng online, nhất là shop chạy quảng cáo Facebook và bán đa kênh. Ví dụ, demo, FAQ đều xoay quanh **thời trang** và thương mại điện tử (size, tồn kho, ship, lên đơn).
- Danh sách ngành công bố: thời trang, mỹ phẩm, mẹ và bé, gia dụng, TMĐT, giáo dục, thẩm mỹ, nha khoa, bất động sản, nhà hàng, khách sạn, gym, dịch vụ đặt lịch. Hướng dẫn có kịch bản Automation cho 14 ngành (sitemap).
- Bằng chứng xã hội: “Hơn 30.000 khách hàng tin tưởng sử dụng Preny”, logo báo chí (24h, Thanh Niên, Soha, CafeF…), 2 danh hiệu (“Asia Pacific Excellent Brand 2026”, “Top 10 Thương hiệu hàng đầu Việt Nam 2025”). Chưa kiểm chứng.
- Pháp nhân: Công ty Cổ phần Preny.AI, GCN ĐKKD cấp lần đầu 30/01/2026 tại TP.HCM, có thêm địa chỉ Hong Kong. Footer ghi “© Preny AI 2024”.

## 2. Tính năng (theo trang chủ và hướng dẫn)

| Nhóm | Preny công bố |
|---|---|
| AI Chatbot | Trả lời theo sản phẩm, giá, chính sách shop cung cấp, “không tự bịa giá hay khuyến mãi”; đọc ảnh khách gửi để nhận diện sản phẩm; nhớ tên, SĐT, sản phẩm quan tâm; tư vấn biến thể màu/size; xử lý mặc cả, khiếu nại, trả góp; xin SĐT, địa chỉ, chốt đơn; trả lời bình luận; tư vấn khách từ quảng cáo; đa ngôn ngữ |
| 5 model bot | Smart, Pro, Pro Special, Neo, Neo Special (tên thương mại, không nói model nền là gì) |
| Huấn luyện | Tải tài liệu, ảnh, video; nhập sản phẩm, chính sách, FAQ; viết kịch bản tình huống; chọn ngành để có kịch bản sẵn |
| Chuyển nhân viên | 2 cách: (1) theo tình huống shop liệt kê (khiếu nại, muốn gặp người thật, giá sỉ, ảnh chuyển khoản, **câu hỏi chưa có trong dữ liệu**) → bot ngưng và gắn thẻ đỏ; (2) ngưng khi khách để lại SĐT/địa chỉ, tạm dừng N phút hoặc vĩnh viễn |
| Hộp thư đa kênh | Facebook, Instagram, Zalo OA, Lazada, TikTok Business, Website chung một hộp thư; phân công nhân viên |
| Mini CRM | Hồ sơ khách xuyên kênh, AI tự gắn tag (Hỏi giá, Chê mắc…), bộ lọc tệp khách |
| Automation | Bám đuổi khách im lặng (ví dụ sau 3 giờ), chăm sóc sau mua, nhắc mua lại, nhắc lịch hẹn; chuỗi tối đa 7 ngày, tự dừng khi khách trả lời; “tuân thủ chính sách và cửa sổ hội thoại của từng nền tảng” |
| Marketing | Facebook Messenger Marketing, Zalo ZBS, Email theo tag |
| Đơn hàng | Tạo đơn từ hội thoại, quản lý kho, đẩy đơn J&T, SPX, Viettel Post; gửi sự kiện mua hàng về Meta (Conversions API) |
| POS | Đồng bộ một chiều sản phẩm, giá, tồn kho từ Pancake POS, KiotViet, Sapo (webhook) |
| Bảo mật (công bố) | “Mã hoá đầu cuối toàn bộ dữ liệu khách hàng”, “Dữ liệu không chia sẻ”. Không có chi tiết kỹ thuật |

## 3. Bảng giá và hạn mức (trang `/bao-gia-dich-vu` và hướng dẫn nâng cấp)

Giá in đậm là **giá theo tháng khi mua kỳ 12 tháng** (hướng dẫn nâng cấp ghi rõ “Giá kỳ hạn 12 tháng”). Giá gạch ngang là giá niêm yết. Kỳ mua: 1, 3, 6, 12 tháng (chính sách mua hàng); trang Nâng cấp chỉ hiện 3, 6, 12 tháng. **Không hoàn tiền.** Giá chưa rõ đã gồm VAT hay chưa (ví Credit ghi rõ cộng VAT 10%).

| | Miễn phí | Sales Smart | Sales Pro | Sales Neo |
|---|---|---|---|---|
| Giá niêm yết / tháng | 0đ | 1.310.000đ | 1.624.000đ | 2.499.000đ |
| **Giá / tháng (kỳ 12 tháng)** | 0đ | **785.000đ** (−40%) | **974.000đ** (−40%) | **1.624.000đ** (−35%) |
| Model bot | Neo (thử 14 ngày) | Smart | Pro, Pro Special | Neo, Neo Special |
| Tin nhắn AI | Khuyến mãi 1.000 / 14 ngày | Khuyến mãi 7.000 / tháng | 7.000 / tháng | 7.000 / tháng |
| Kênh (page) | 3 | 5 | 20 | 100 |
| Nhân viên | 1 | 5 | 15 | 30 |
| Ảnh/video huấn luyện | 10 | 200 | 200 | 600 |
| Tài liệu huấn luyện | 500 file (bảng so sánh) | Không giới hạn file | Không giới hạn file | Không giới hạn, team kịch bản Preny hỗ trợ |
| Mini CRM | 5.000 khách | 20.000 khách, 10GB | 50.000 khách, 30GB | Không giới hạn, 100GB |
| Automation | 200.000 tin | 500.000 tin | Không giới hạn | Không giới hạn |
| Hỗ trợ | — | Email | Kênh chat | 1-1 riêng |

Mua thêm (giá dự tính trên hướng dẫn): fanpage 50.000đ/tháng, thành viên 50.000đ/tháng, 1.000 ảnh 500.000đ, 10GB 39.000đ/tháng, 5.000 khách CRM 49.000đ/tháng.

**Tin nhắn AI vượt hạn mức:** trừ vào “Ví Credit” (1 credit = 1.000đ, cộng VAT 10%, credit không hết hạn). Đơn giá mỗi tin AI phản hồi: Bot V1/2/3 **60đ**, Smart **110đ**, Pro/Pro Special **150đ**, Neo/Neo Special **195đ**.

Quy đổi để so sánh (tự tính, chưa gồm VAT): Smart 785.000đ / 7.000 tin ≈ **112đ/tin** nếu dùng hết hạn mức. Lưu ý chữ “Khuyến mãi” đứng trước 7.000 tin: chưa rõ đây là hạn mức cố định hay khuyến mãi có thời hạn.

Điểm còn mâu thuẫn trên chính trang Preny: thẻ gói Miễn phí ghi “Giới hạn 3 page”, bảng so sánh ghi tài liệu 500 file cho cột đầu; bảng so sánh chỉ có 2 cột giá trị nên khó biết cột nào ứng với gói nào. Không suy diễn thêm.

## 4. Demo chatbot

- Nút “Xem demo” mở **video YouTube**. Nút “Nhắn thử ngay” mở **một Fanpage Facebook** để nhắn với bot thật trên Messenger.
- Khung chat trên trang chủ là **hội thoại dựng sẵn** (kịch bản váy linen, áo khoác thời trang), không nhập được câu hỏi. Không thấy script widget chat bên thứ ba trên trang chủ (chỉ Google Tag Manager).
- Kết luận: website Preny **không có demo gõ thử ngay trên trang**. Khách phải sang Messenger hoặc đăng ký.

## 5. Kênh tích hợp (theo hướng dẫn chính thức của Preny)

Facebook Messenger + bình luận Fanpage; Instagram (tài khoản doanh nghiệp); Zalo OA (không phải Zalo cá nhân); Lazada; TikTok Business; Website (khung chat gắn trong trang Tích hợp của từng bot). Cảnh báo của Preny: nếu Fanpage đang gắn chatbot khác thì bot Preny có thể không trả lời được.

## 6. Onboarding

1. Đăng ký: họ tên, email (OTP), SĐT, mật khẩu, mã giảm giá tuỳ chọn.
2. Miễn phí vĩnh viễn: chat đa kênh, Automation, Mini CRM, kho, lên đơn, đẩy vận chuyển, remarketing. AI chatbot thử 14 ngày với model mạnh nhất.
3. Tích hợp kênh → tạo bot theo ngành (hướng dẫn chi tiết cho 14 ngành) → khai báo chính sách, sản phẩm, bảng size, thông tin → liên kết trang với bot.
4. Thanh toán: chuyển khoản ACB (kích hoạt trong 5 phút đến 3 giờ) hoặc VNPAY; xuất hoá đơn tuỳ chọn.
Trang chủ ghi “Chỉ mất vài phút để tự thiết lập” (chưa kiểm chứng).

## 7. Điểm mạnh, điểm yếu, cơ hội cho BizForge

| Preny mạnh | Preny yếu hoặc để ngỏ | Cơ hội BizForge (chỉ những gì BizForge làm thật được) |
|---|---|---|
| Đủ hệ sinh thái bán hàng online: đơn, kho, vận chuyển, POS, CAPI, remarketing | Thiên về TMĐT/thời trang; ngành dịch vụ (spa, nha khoa, nhà hàng, BĐS) chủ yếu là kịch bản, không có lịch hẹn thật | Tập trung **doanh nghiệp dịch vụ cần tư vấn và đặt lịch**, nơi câu trả lời sai giá/chính sách gây hại nhiều nhất |
| 6 kênh, miễn phí chat đa kênh | Không có demo gõ thử trên website | **Demo gõ thử ngay trên trang** cho từng ngành, có nhãn “Demo mô phỏng” |
| Hướng dẫn rất chi tiết theo ngành | Tự phục vụ: chủ shop tự nhập dữ liệu, tự viết kịch bản (chỉ gói Neo mới có team hỗ trợ) | **Triển khai trọn gói**: BizForge thu thập, chuẩn hoá dữ liệu, chủ doanh nghiệp chỉ duyệt |
| Giá vào cửa 785.000đ/tháng (kỳ 12 tháng) | Phải trả trước 3–12 tháng, không hoàn tiền; giá niêm yết theo tháng cao (1,31 triệu) | Gói nhỏ hơn, trả theo tháng, hạn mức rõ ràng |
| Nhiều bằng chứng xã hội | Con số “tăng 50%” không có nguồn | Trung thực: hiển thị **nguồn dữ liệu cho từng câu trả lời**, không công bố con số chưa đo |
| — | Website có VI và trang hướng dẫn EN (`/en/huong-dan/...`), không thấy tiếng Nhật trong sitemap | BizForge đã có VI/EN/JA: phục vụ doanh nghiệp có khách Nhật/quốc tế |
| — | Không làm website | **Website + chatbot cùng một đơn vị**, dùng chung kho tri thức |

BizForge **không nên** cạnh tranh trực diện ở mảng lên đơn, kho, vận chuyển, POS trong MVP: Preny đã làm xong và miễn phí các phần này.

## 8. Điều chưa xác minh được

- Model AI nền của Preny (trang không nói).
- “7.000 tin khuyến mãi” là cố định hay có thời hạn; giá đã gồm VAT chưa.
- Chất lượng trả lời thật (chưa nhắn thử bot trên Fanpage để tránh tạo dữ liệu hội thoại giả danh khách). Nếu Founder muốn, Founder tự nhắn thử bằng tài khoản của mình và ghi lại.
- Số khách hàng, giải thưởng, “tăng 50%”.
