# 008 · Homepage V5: UI/UX & Creative Design

**Nguồn:** Founder review "Đánh giá chuyên sâu BizForge V4" (V4: 66/100), ngày 2026-12-15.

**Trạng thái:**
- Bản xem trước, `noindex`. Giá không đổi (lấy từ `src/config/pricing.ts`, vẫn đang chờ duyệt).
- V4 giữ nguyên ở `/vi/v4` để so sánh.
- **Chưa nghiệm thu thẩm mỹ**: chờ Founder đánh giá.

## Đường dẫn

| Trang | URL |
|---|---|
| V5 đầy đủ (Hero A+C) | `/vi/v5` |
| Hero concept A · Immersive 3D (WebGL) | `/vi/v5/hero/a` |
| Hero concept B · Editorial Premium | `/vi/v5/hero/b` |
| Hero concept C · Interactive Showroom | `/vi/v5/hero/c` |
| Trang chi tiết mẫu, có xem trực tiếp | `/vi/v5/mau/<mã>` (ví dụ `BF-CORP-001`) |

## Deliverables

| Hạng mục | Vị trí |
|---|---|
| Báo cáo nghiên cứu kèm ảnh chụp (19 site chụp trực tiếp, 8 site không truy cập được, có ghi lý do) | `research.md`, `research/shots/` |
| Ba concept Hero chạy được | `/vi/v5/hero/{a,b,c}` |
| V5 hoàn chỉnh | `/vi/v5` |
| Ảnh desktop và mobile toàn trang V4, V5 | `screens/` |
| Báo cáo QA kèm bằng chứng | `qa/README.md`, `qa/report.json`, `qa/lighthouse/`, `qa/shots/` |
| Design system | `design-system.md` |
| So sánh V4 và V5, thay đổi và lý do, việc còn tồn tại | bên dưới |

## So sánh V4 và V5 (theo góp ý của Founder)

| Mục | V4 | V5 | Lý do |
|---|---|---|---|
| Hero | Tiêu đề và một khung mẫu tự đổi. Mẫu TSUGU chữ đỏ lấn át thương hiệu | Chữ Bricolage cỡ đến 8rem, bên dưới là vòng mẫu 3D lõm bao quanh người xem. Kéo, bấm phím mũi tên hoặc chọn chip ngành. Có điện thoại nổi trước màn hình. Mẫu đầu là Mía Mía | Founder chọn A+C: trình diễn chính sản phẩm đang bán. Dùng CSS 3D thay WebGL để mobile vẫn đạt 98 điểm |
| Chữ ký thương hiệu | Logo nhỏ | Footer là màn hình thương hiệu: câu CTA lớn, sơ đồ trang và logo BizForge tràn ngang. Kiểu chữ display riêng cho V5 | UI-006, mục 2.6 |
| Smart Match | Một câu với 3 từ gạch chân, chữ nhỏ | Ba nhóm chip lớn (≥48px): ngành, cảm giác, mục tiêu. Kết quả lớn có máy tính và điện thoại, danh sách khớp/chưa khớp, gói gợi ý và 2 mẫu gần tiếp theo. Mobile có thanh kết quả dính đáy | Mục 2.2. Ghi rõ "so khớp theo quy tắc", không gọi là AI |
| Showroom | Lưới 3 cột đều, bộ lọc 44px | Chip ngành có số lượng, tìm kiếm không dấu, lọc phong cách và gói. Bố cục 12 cột có phân cấp: mẫu lớn trước, hàng cuối tự giãn. "Xem trực tiếp" mở website chạy thật trong khung máy tính hoặc điện thoại | Mục 2.3. Dữ liệu từ `showroom.json`, phân trang 12, mở rộng được lên 100–200 mẫu |
| Trang chi tiết | Ảnh chụp | Khung xem trực tiếp có chuyển máy tính/điện thoại, thông tin, bảng màu, mẫu liên quan, form đặt mẫu tương tự | Founder yêu cầu live demo |
| Vì sao BizForge | Không có (chỉ 6 lợi ích) | Khối cam lớn "Bạn bấm thử website trước khi trả tiền" và 6 lợi ích chữ lớn | UI-011, UI-012. Chỉ dùng cam kết đã có trong nội dung được duyệt |
| Quy trình | 6 bước dạng bảng | 4 bước kể chuyện theo cuộn: số lớn đổi sang cam khi tới bước, minh hoạ dính bên trái (phiếu phân tích, khung dây → thiết kế, điện thoại duyệt mẫu, danh sách bàn giao) | Mục 2.4 |
| Bảng giá | Có (đã thêm hôm nay) | Giữ nguyên số liệu, liên kết mẫu cùng mức sang trang chi tiết V5 | UI-010 |
| Hỏi đáp | Không có | 8 câu. Câu trả lời lấy từ `pricing.ts` và `policies.ts`. Ghi rõ không hứa thứ hạng Google, không hỗ trợ không giới hạn | Mục 4 |
| Form liên hệ | 3 ô nhỏ | 6 ô to (tên, doanh nghiệp, lĩnh vực, liên hệ, website hiện tại, nhu cầu), 3 lợi ích bên cạnh, báo lỗi ngay tại ô, con trỏ về ô lỗi đầu. Trên bản preview báo rõ "chưa gửi" | Mục 2.5. Không hiện Zalo hay số điện thoại vì Founder chưa cung cấp |
| Mobile | Ẩn menu dưới 768px | Menu toàn màn hình, vùng bấm ≥ 44px | |

## Việc còn tồn tại (cần Founder quyết định hoặc chưa làm)

1. **Thẩm mỹ chưa được nghiệm thu.** Em không tự chấm 85–90/100. Cần Founder xem trên điện thoại thật.
2. **Chỉ có 8 mẫu.**
   - Showroom và hero sẽ thuyết phục hơn nhiều khi có 20+ mẫu và ảnh thật có giấy phép.
   - Nguồn ảnh vẫn chờ Founder quyết.
3. **Chưa có thông tin pháp nhân và kênh liên hệ** (Zalo, điện thoại, email) cho footer và form. Chờ Founder cung cấp.
4. **Form chưa nối CRM.** Cần `CONTACT_WEBHOOK_URL` trên môi trường production.
5. **Chỉ có tiếng Việt.** Chưa có bản tiếng Nhật hay tiếng Anh cho trang chủ.
6. **Chưa có testimonial hay số liệu khách hàng.** Đây là chủ ý: chưa có dữ liệu thật.
7. **V4 tràn chữ ở 360px.** Giữ nguyên để so sánh. Nếu V5 được chọn thì V4 sẽ không dùng nữa.
8. **Một số site tham khảo chưa mở được:** Lusion, Immersive Garden, Active Theory, Awwwards, Godly, Codrops (xem `research.md`).
9. **Mức kiểm thử:** QA chỉ chạy Chromium trên máy cloud. Chưa thử Safari, Firefox hay thiết bị thật.
10. **Concept A (WebGL) nặng hơn.** Chưa đo Lighthouse cho concept A, nếu chọn A thì cần tối ưu riêng.
