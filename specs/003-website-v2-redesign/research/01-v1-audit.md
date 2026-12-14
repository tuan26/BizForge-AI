# UI/UX Audit: Website V1 (2026-12-14)

> Đánh giá dựa trên screenshot thật (`specs/002-bizforge-website/evidence/home-*.png`). Đối chiếu với checklist "dấu hiệu AI-generated" trong Anthropic `frontend-design` và `craft-floor` của Impeccable.
> **Kết luận:** V1 đạt về kỹ thuật (Lighthouse, test) nhưng **không đạt về thẩm mỹ và thuyết phục**. Founder đánh giá đúng. Lighthouse cao không chứng minh UI đẹp.

## 1. Những điểm tạo cảm giác "AI-generated"
| # | Dấu hiệu trong V1 | Vì sao là "default" | Nguồn đối chiếu |
|---|---|---|---|
| 1 | Nền gần đen + một màu nhấn cam/đỏ | Đây là cụm thẩm mỹ thứ 2 mà AI hay tạo ra ("near-black + single vermilion accent") | frontend-design §calibration 2 |
| 2 | Serif display khổng lồ + italic đổi màu ở dòng 2 | Kiểu "accent 1 cụm từ bằng italic/màu khác" là dấu hiệu phổ biến nhất | frontend-design §typography |
| 3 | Eyebrow viết hoa, mono, giãn chữ trên mọi section ("02 — DỊCH VỤ") | Đủ cả 3 tell cùng lúc: ALL-CAPS eyebrow, "WORD — fragment", mono làm "trang phục kỹ thuật" | frontend-design §5, Impeccable (cấm eyebrow) |
| 4 | Đánh số 01–10 cho các section dù không phải trình tự | Đánh số chỉ hợp lệ khi nội dung là trình tự thật | frontend-design, craft-floor |
| 5 | Mũi tên "→" gắn sau mọi CTA | Template chrome | frontend-design §5 |
| 6 | Hiệu ứng tia lửa, vệt sáng chạy liên tục, glow radial | Chuyển động không do người dùng kích hoạt, rải rác, không có "một khoảnh khắc" chủ đích | frontend-design §motion, craft-floor §Motion |
| 7 | Mọi section dùng cùng skeleton (eyebrow trái, h2 phải, nội dung dưới) | Nhịp lặp máy móc, không có hierarchy giữa các phần | Founder feedback, Impeccable layout |
| 8 | Fade-and-slide-up cho mọi tiêu đề | "Identical section fades" là dấu hiệu AI | craft-floor |
| 9 | Hạt film grain phủ toàn trang | Hiệu ứng trang trí không phục vụ nội dung, làm màu "đục, bẩn" | Founder feedback |

## 2. Vấn đề trải nghiệm và chuyển đổi
- **Hero không chứng minh năng lực.** Chiếm ~100% viewport bằng chữ, không có một website mẫu nào. Trong 5 giây, khách không thấy "website BizForge đẹp thế nào". Đây là lỗi nặng nhất với một studio bán website.
- **Portfolio ở vị trí thứ 4.** Nó chỉ là 3 khối màu gradient, không thể hiện thiết kế.
- **Mobile:** hero xuống 3 dòng serif lớn, CTA xếp chồng; người dùng phải cuộn mới hiểu dịch vụ.
- **Bảng giá:** 5 cột với scroll ngang trên mobile, toggle nhỏ. Khó so sánh.
- **Mascot sóc** chỉ xuất hiện ở logo 32px; hình khối thô (đuôi tròn + thân giọt nước), không gợi "nhanh nhẹn, thông minh".
- **Không có chiều sâu thị giác:** không ảnh, không mockup, không lớp nền; chỉ có chữ trên nền tối.

## 3. Những gì V1 làm đúng (giữ lại)
- Kiến trúc: Next 16 + i18n `[lang]`, config giá và chính sách tách riêng, Server Action cho form, JSON-LD, sitemap/robots, noindex.
- Nội dung trung thực: không review giả, Concept ghi rõ, FAQ không hứa Top Google.
- Ngân sách hiệu năng: không thư viện hiệu ứng nặng; font tự host bằng next/font (CLS 0).
- Test Playwright và quy trình đo Lighthouse: tái dùng cho V2, bổ sung Visual Quality Gate.

## 4. Bài học cho quy trình (áp dụng cho website khách sau này)
1. Phải có bước **Design Research + 3 phương án + review bằng screenshot** trước khi code bản đầy đủ.
2. Phải có **Visual Quality Gate** riêng; không dùng Lighthouse để đánh giá thẩm mỹ.
3. Hero của studio thiết kế **phải chứa sản phẩm** (mockup website), không chỉ khẩu hiệu.
