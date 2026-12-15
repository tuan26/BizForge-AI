# Nguồn template có giấy phép: kiểm tra đợt 1 (2026-12-15)

Mục tiêu (chỉ đạo Founder): ưu tiên template có giấy phép thương mại để clone frontend thành mẫu BizForge.

## Đã kiểm tra (GitHub, đọc file LICENSE và README thật)

| Nguồn | Giấy phép code | Ảnh, logo trong template | Chất lượng so với chuẩn BizForge |
|---|---|---|---|
| Codrops (github.com/codrops), các demo từ 2023 | MIT | Ảnh demo có giấy phép riêng, không dùng | Hiệu ứng tốt (scroll, hover, chuyển trang). **Không phải website hoàn chỉnh** → dùng làm kỹ thuật trong mẫu tự dựng |
| uisual/freebies (8 landing page) | MIT, không bắt buộc ghi công | Không kèm ảnh | Thấp: khung SaaS chung, chữ lorem ipsum |
| PaulleDemon/awesome-landing-pages (21 trang: nhà hàng, luật, bất động sản, NGO, rửa xe…) | MIT | Ảnh Pexels/Unsplash/Pixabay; **logo thương hiệu lấy từ Brandfetch: không được dùng** | Thấp đến trung bình, phổ thông |
| codewithsadee: grilli (nhà hàng), doclab (phòng khám) | MIT | Ảnh không ghi nguồn → phải thay toàn bộ | Trung bình, phong cách template phổ thông |
| codewithsadee: khoảng 30 repo khác | **Không có LICENSE** | | Chỉ tham khảo, không clone |
| themefisher/restaurant-hugo | MIT | README ghi rõ: ảnh chỉ để demo, không được chia sẻ | Trung bình |

Ảnh tổng hợp: `github-mit-sheet.jpg`.

## Kết luận

1. Template miễn phí có giấy phép rõ (MIT) đều **thấp hơn** 8 mẫu hiện có trong Showroom. Clone chúng sẽ kéo chất lượng Showroom xuống.
2. Mọi template đều phải **thay toàn bộ ảnh và logo**: giấy phép MIT chỉ áp dụng cho code.
3. Nguồn chất lượng cao hơn (Webflow Cloneables, Framer Marketplace, HTML5 UP, ThemeWagon) chưa mở được từ cloud. Nhiều template đẹp là **trả phí** (ThemeForest, Framer): cần Founder duyệt trước khi mua.
4. Cách hiệu quả nhất vẫn là: học bố cục từ site đoạt giải + dùng kỹ thuật có giấy phép (Codrops MIT, Motion, R3F) + tự dựng nội dung và hình bằng code.

## Đợt 2: HTML5 UP (Founder cho mở html5up.net, 2026-12-15)

- Đã tải đủ **44 template** từ nguồn chính thức. Ảnh tổng hợp: `html5up-sheet.jpg`.
- Giấy phép (trang html5up.net/license): **CC BY 3.0**. Dùng thương mại và sửa tuỳ ý, **bắt buộc ghi công HTML5 UP**. Bản không ghi công (Pixelarity, 19 USD) là trả phí → chưa mua.
- Ảnh trong bản tải về là ảnh mờ giữ chỗ (ảnh demo gốc từ Unsplash không kèm theo). Icon Font Awesome.
- Kỹ thuật cũ: 42/44 trang dùng jQuery, 43/44 dùng Font Awesome, phong cách 2014–2019 (gradient, chữ hoa giãn rộng, chữ Source Sans).
- **Đánh giá:** bố cục rõ, responsive tốt, nhưng thẩm mỹ đã cũ, kém hơn 8 mẫu hiện tại. Không clone nguyên trạng.
- Có thể dùng **khung bố cục** (dựng lại bằng React và Tailwind, không dùng jQuery, thay toàn bộ chữ và hình, ghi công trong mã nguồn và trang chi tiết mẫu):

| Template | Khung dùng được cho |
|---|---|
| Editorial | Tạp chí, blog chuyên gia (thanh bên + bài viết) |
| Story | Landing một trang dạng kể chuyện (ảnh lớn nửa màn hình) |
| Paradigm Shift | Studio, kiến trúc (khối chữ lớn + ảnh) |
| Forty, Multiverse, Lens | Portfolio ảnh, nhiếp ảnh, nội thất |
| Strata, Read Only | Hồ sơ cá nhân, chuyên gia |
| Phantom | Danh mục dịch vụ dạng ô màu |

## Thử nghiệm 2 mẫu từ khung HTML5 UP (kết quả thật)

| Mã | Mẫu | Khung gốc | Ngành | Cấp | Điểm chính |
|---|---|---|---|---|---|
| BF-CRAFT-001 | Gốm Lam | Story | Thủ công & workshop (ngành mới) | Starter | Gốm vẽ bằng SVG từ đường cong dáng, lọc theo men, đặt lớp theo ngày và số người |
| BF-ARCH-001 | Mái Studio | Paradigm Shift | Kiến trúc (ngành còn mỏng) | L1 | Đường thời gian dọc, bản vẽ trục đo dựng bằng code, lọc dự án, form ước tính thời gian thiết kế |

**Cách làm:** chỉ lấy **bố cục** (chia đôi màn hình, các khối xen kẽ, đường thời gian dọc). Không dùng code jQuery, CSS, ảnh hay chữ của HTML5 UP. Viết lại bằng React và Tailwind, font riêng (Spectral + Familjen Grotesk; Inter Tight + IBM Plex Mono, đều OFL và có tiếng Việt). Ghi công HTML5 UP ở chân trang mẫu và trang chi tiết (`credit` trong catalog). Nhãn trong Showroom: "Template tuỳ biến".

**Đo thực tế:**
- Thời gian: khoảng **13 phút** đồng hồ cho cả 2 mẫu, gồm viết code, 4 lần build, chụp ảnh, kiểm thử và 4 lần sửa. Chưa tính thời gian Founder duyệt.
- Code: 371 dòng cho 2 mẫu. Không cần ảnh chụp.
- Lỗi phải sửa sau vòng chụp đầu: bình và đĩa cùng chiều cao (trông như cốc), mái nhà trục đo vẽ sai thứ tự, chấm trên đường thời gian lệch, Hero mobile đẩy hình xuống dưới màn đầu.
- Kiểm thử: 7 cỡ màn hình 0 tràn ngang, 0 lỗi console; axe 0 lỗi; đặt lớp và lọc chạy đúng, không gửi dữ liệu đi đâu.
- Lighthouse mobile: hiệu năng 96, truy cập 100, LCP 1,1 s, tổng tải 370–410 KB.
- **Phát hiện phụ:** file font chung `concepts/fonts.ts` làm mỗi trang mẫu tải font của mọi mẫu khác (ban đầu 1,9 MB). **Đã sửa cho cả 10 mẫu** (mỗi mẫu một file `fonts.ts` riêng). Đo Lighthouse mobile, cùng máy, trước và sau:

| Mẫu | Font trước → sau | Tổng tải trước → sau | Hiệu năng trước → sau | LCP trước → sau |
|---|---|---|---|---|
| Lặng | 1.400 → 482 KB | 1.809 → 752 KB | 73 → 90 | 6,0 → 2,0 s |
| Mộc | 2.093 → 1.142 KB | 2.514 → 1.424 KB | 62 → 88–90 | 8,1 → 2,9 s |
| Sương | 1.354 → 195 KB | 1.755 → 457 KB | 76 → 98–99 | 5,7 → 1,6 s |
| Mía Mía | 1.451 → 265 KB | 1.814 → 488 KB | 91 → 93 | 2,0 → 1,1 s |
| Hekura | 1.335 → 110 KB | 1.968 → 604 KB | 63 → 67 | 2,0 → 1,1 s |
| TSUGU | 1.906 → 987 KB | 2.264 → 1.337 KB | 92 → 92 | 2,0 → 1,8 s |
| Hạt Chữ | 1.335 → 106 KB | 1.699 → 330 KB | 92 → 95 | 2,0 → 1,1 s |
| Ghế Lá | 1.365 → 226 KB | 1.955 → 677 KB | 60 → 66 | 2,0 → 1,1 s |

  Còn lại: Mộc nặng font vì dùng cả chữ nghiêng và trục độ rộng của Noto Serif Display (thiết kế cần). TSUGU nặng vì chữ Nhật. Hekura và Ghế Lá điểm thấp do 3D (three.js), không phải do font.
- Sửa thêm 2 lỗi truy cập có từ trước: màu xanh ngọc của Mộc tối hơn một chút (4,16 → 4,83:1), danh sách tab của Sương đúng chuẩn ARIA. axe 0 lỗi trên cả 10 mẫu.

**Đánh giá thẳng:** khung HTML5 UP giúp có bố cục nhanh, nhưng phần làm nên chất lượng (art direction, hình vẽ, tương tác) vẫn do BizForge dựng. So với mẫu tự dựng, tốc độ tương đương (khoảng 6–7 phút mỗi mẫu). Lợi ích chính là đa dạng bố cục, không phải tốc độ. Bản first draft, chưa nghiệm thu. Ảnh: `pilot/`.

## Chờ Founder quyết định
- Có dùng khung bố cục HTML5 UP (phải ghi công HTML5 UP trên mẫu) không?
- Mở thêm ThemeWagon (giấy phép từng template khác nhau) để kiểm tra tiếp?
- Có duyệt ngân sách mua template trả phí không?
