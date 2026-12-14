# Design Research: 12 tham chiếu chất lượng cao

> **Phương pháp và giới hạn (minh bạch):** container bị chặn mạng tới các website này nên **không chụp lại được trong phiên này**. Phân tích dựa trên hiểu biết đã có về các site và các nguyên tắc công khai của họ. Mục đích là rút ra **nguyên tắc**, không sao chép layout hay tài sản. Founder hoặc designer nên mở trực tiếp các link để đối chiếu.

| # | Tham chiếu | Typography | Màu & nền | Grid & whitespace | Hình ảnh | Motion | Chuyển đổi | Bài học cho BizForge |
|---|---|---|---|---|---|---|---|---|
| 1 | apple.com (trang sản phẩm) | Sans một họ, tiêu đề ngắn, câu đơn | Trắng hoặc xám rất nhạt, sản phẩm là điểm màu | Một ý mỗi màn hình, whitespace rất lớn | Sản phẩm thật, render chất lượng cao, chiếm diện tích lớn | Scroll-linked có chủ đích, gắn với sản phẩm | CTA nhỏ, lặp lại ("Mua", "Tìm hiểu thêm") | **Sản phẩm là nhân vật chính.** Website mẫu phải chiếm vị trí của "iPhone" |
| 2 | linear.app | Sans hiện đại, tracking âm nhẹ, cấp chữ rõ | Nhiều trung tính, 1 accent | Grid 12 cột chặt, căn trái | Screenshot UI thật, crop sắc | Micro-interaction nhỏ, nhanh | Một CTA chính ở header và hero | Dùng **screenshot sản phẩm thật** thay minh họa; độ chính xác pixel |
| 3 | stripe.com | Sans, cấp chữ phân tầng tốt | Trắng chủ đạo, màu nhấn có kiểm soát | Section có nhịp rõ: rộng, hẹp, full-bleed | Diagram và UI mock | Một khoảnh khắc lớn ở hero, phần còn lại tĩnh | Giải thích lợi ích bằng ngôn ngữ dễ hiểu | **Nhịp điệu section khác nhau**, không lặp một skeleton |
| 4 | pentagram.com | Sans trung tính, để tác phẩm nói | Trắng | Lưới ảnh dự án lớn nhỏ xen kẽ | Ảnh dự án full chất lượng | Gần như không có | Portfolio là trang chủ | **Portfolio lên đầu**; chrome lùi lại |
| 5 | Studio Nhật (tham khảo dạng nendo.jp, takram.com) | Chữ nhỏ, khoảng trắng nhiều, song ngữ JA/EN | Trắng, xám giấy | Bất đối xứng có kiểm soát, căn lề chặt | Ảnh sản phẩm/không gian tĩnh lặng | Chậm, tinh tế | Thông tin liên hệ rõ, không thúc ép | Thị trường Nhật chuộng **tiết chế, chính xác, thông tin đầy đủ** |
| 6 | Awwwards SOTD (studio sites) | Display sans có cá tính | Đa dạng | Phá grid có chủ đích | Case study có mockup thiết bị | Một hiệu ứng ký ức | Thường yếu: đẹp nhưng khó hiểu | Lấy **một** khoảnh khắc WOW, tránh hy sinh độ rõ ràng |
| 7 | land-book.com (bộ sưu tập landing) | Hero sản phẩm + headline ngắn | Light chiếm đa số | Hero 2 cột dày đặc (cần tránh lối mòn) | Mockup thiết bị | — | — | Nhận diện **template SaaS đại trà** để tránh |
| 8 | godly.website | Typography mạnh, layout lạ | — | Tỷ lệ bất thường | Video/ảnh lớn | Motion nhiều | — | Nguồn cảm hứng bố cục, chọn lọc kỹ |
| 9 | siteinspire.com | Editorial, chữ sạch | Trắng | Grid editorial | Ảnh | Ít | — | Chuẩn mực **editorial sạch** cho phương án B |
| 10 | Codrops (tympanus.net/codrops) | — | — | — | — | Kỹ thuật hover/scroll/3D, có source | — | Tham khảo **kỹ thuật**, viết lại tối giản, không chép |
| 11 | vercel.com | Geist, mono có chức năng | Trắng/đen tương phản | Grid hiển thị rõ | Diagram kỹ thuật | Nhẹ | Deploy CTA rõ | Một họ font + kỷ luật grid |
| 12 | rauno.me / studio cá nhân tối giản | Chữ nhỏ, chi tiết tương tác tinh | Trắng | Cột hẹp | Prototype tương tác | Tương tác khi người dùng chạm | — | **WOW đến từ tương tác do người dùng kích hoạt**, không phải animation tự chạy |

## Nguyên tắc rút ra (áp dụng cho cả 3 phương án)
1. **Sản phẩm vào hero.** Một website mẫu chạy thật (Concept) phải xuất hiện trong viewport đầu, trên cả desktop và mobile.
2. **Trắng là vật liệu.** Whitespace là chủ động. Màu cam chỉ chiếm dưới 5% diện tích: link, chấm thương hiệu, trạng thái.
3. **Một khoảnh khắc WOW, kích hoạt bởi người dùng.** Ví dụ: chuyển qua lại giữa các mẫu website, nghiêng thiết bị theo chuột. Không chạy liên tục.
4. **Nhịp section khác nhau.** Full-bleed showcase, cột đọc hẹp, bảng so sánh, form. Không lặp eyebrow + h2 + grid card.
5. **Ngôn ngữ lợi ích.** "Khách đặt lịch ngay trên website" thay vì "CMS, SEO technical foundation".
6. **Thị trường Nhật:** thông tin rõ ràng, bảng giá đầy đủ, quy trình từng bước, tiết chế hiệu ứng, font CJK fallback (Noto Sans JP) khi thêm `/ja`.
