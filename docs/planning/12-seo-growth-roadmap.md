# 12. SEO growth roadmap (sau WS2 v1)

> Nguồn: đánh giá chiến lược Founder gửi ngày 2026-12-14. Đây là **backlog**, không chặn outreach. Phân bổ 3 tháng đầu: **70% bán hàng / 30% SEO**.

## Nguyên tắc
- Mỗi trang ngành là **tài sản SEO thật**: có website mẫu (Concept), giá, tính năng, phân tích kinh doanh riêng cho ngành. **Không** sinh hàng loạt trang AI na ná nhau.
- GEO/AEO theo hướng dẫn của Google: nội dung hữu ích, cấu trúc rõ, structured data đúng sự thật. Không dùng mẹo; chưa cần `llms.txt`.
- Mọi con số trong công cụ mô phỏng phải ghi rõ là **giả định**, không phải cam kết.

## Trang ngành (thứ tự đề xuất, làm sau khi có website mẫu WS3 tương ứng)
| Route | Từ khóa long-tail ví dụ | Điều kiện |
|---|---|---|
| `/vi/thiet-ke-website-spa` | website spa có đặt lịch | mẫu spa |
| `/vi/thiet-ke-website-my-pham` | website mỹ phẩm cao cấp | mẫu mỹ phẩm |
| `/vi/thiet-ke-website-nha-hang` | website nhà hàng đặt bàn | mẫu nhà hàng |
| `/vi/thiet-ke-website-noi-that` | website nội thất 3D | mẫu L3 |
| `/vi/website-ca-nhan` | website KOL / creator / chuyên gia | mẫu personal brand |
| `/ja/` | website tiếng Nhật cho doanh nghiệp | dictionary ja + mẫu |

Kỹ thuật: cùng design system, dữ liệu ngành trong `src/content/industries/*.ts`, JSON-LD Service + BreadcrumbList, thêm vào sitemap.

## Công cụ miễn phí (lead magnet), thứ tự ưu tiên
1. Đăng ký nhận bản thiết kế đề xuất miễn phí (đã có qua form).
2. Máy tính giá + so sánh Mua (A) / Thuê (B) / Mua đứt (C) theo 1–5 năm (tái dùng `config/pricing.ts`).
3. Kiểm tra sức khỏe website (tốc độ, mobile, SEO cơ bản). Cần PageSpeed API, nên làm sau khi có API key.
4. Gợi ý cấp độ thiết kế theo ngành và mục tiêu.
5. Máy tính chi phí vận hành; mô phỏng doanh thu từ SEO (chỉ giả định).

## Lộ trình 12 tháng (rút gọn)
- **Tháng 1–3:** launch website, Search Console, 2–3 trang ngành có mẫu thật, máy tính giá; nội dung 2 bài/tháng.
- **Tháng 4–6:** đủ 5 trang ngành, công cụ kiểm tra website, case study **thật** đầu tiên (khi khách đồng ý).
- **Tháng 7–9:** `/ja/`, bài so sánh và hướng dẫn chuyên sâu, backlink từ đối tác/khách thật.
- **Tháng 10–12:** đánh giá theo dữ liệu Search Console, mở rộng ngành có chuyển đổi tốt.
