# V3 · Moodboard & nghiên cứu trực quan: **CHƯA HOÀN THÀNH**

> Trạng thái trung thực: từ môi trường cloud chỉ chụp được **3/12** nguồn tham chiếu. Phần còn lại bị chặn bởi CDN không có trong allowlist, Cloudflare challenge hoặc rate-limit (502/403/429). Nghiên cứu **chưa đủ bằng chứng trực quan**, nên không coi là hoàn thành.

## Đã chụp được (refs/)
| Nguồn | File | Quan sát dùng cho V3 |
|---|---|---|
| Apple AirPods Pro | `refs/www_apple_com_airpods_pro_.jpg` | Một sản phẩm, nền gần trắng, tiêu đề đậm vừa (~2 dòng) đặt **dưới** ảnh, giá + CTA dạng pill tách riêng bên phải. → Áp dụng: ảnh sản phẩm tự dựng làm nhân vật chính, chữ không đè lên chi tiết ảnh; CTA gọn. |
| Codrops | `refs/tympanus_net_codrops_.jpg` | Lưới biên tập bất đối xứng (3 cột khác độ rộng), thumbnail ảnh thật chiếm vai trò chính, chữ nhỏ và chặt. → Áp dụng cho khu Portfolio: ảnh lớn + cột chú thích hẹp, xen kẽ trái/phải, không dùng thẻ lặp lại. |
| Pentagram | `refs/www_pentagram_com.jpg` (ảnh hero không tải được) | Câu điều hướng tương tác “We design [Brand Identity] for [Arts & Culture]”: chọn trực tiếp trong câu. Chữ serif nhỏ cho logo, sans cho nội dung. → Ý tưởng cho bộ lọc mẫu theo ngành ở bản sau. |

## Không chụp được (file lỗi đã giữ để làm bằng chứng)
awwwards.com, cssdesignawards.com (502) · land-book.com (thiếu cdn.land-book.com) · stripe.com (CSS lỗi) · lapa.ninja (Cloudflare) · siteinspire.com (429) · godly.website (DNS) · nendo, Kenya Hara, NDC, Takram, Aesop, Aman, Noma, Byredo (ngoài allowlist).

## Cách hoàn tất trên máy cá nhân của Founder (≈10 phút)
```bash
cd tools/moodboard && npm i -D playwright && npx playwright install chromium && node capture.mjs
```
Script mở Chrome có giao diện (ít bị chặn hơn) và chụp desktop + mobile, màn đầu + toàn trang cho mọi URL trong `urls.txt`. Copy `out/` vào `specs/004-v3/research/refs/`, rồi tôi sẽ viết phần phân tích. Hoặc Founder gửi 10–20 screenshot site trắng, cao cấp mà Founder thích.
