# Hybrid Estimation, gói dịch vụ và tối ưu giá (17/12/2026)

Trạng thái: **giá chức năng bổ sung đã được Founder duyệt 17/12/2026; bảng giá chưa công bố** (`pricing.json approved=false`). Chưa công bố giá, chưa deploy production. Bảng giá gói Starter–L4 giữ nguyên như Founder đưa.

Nguồn số liệu: danh mục `config/estimation.json` (44 hạng mục), giả định chi phí `config/cost-assumptions.json` (đơn giá giờ 180.000đ, thuế 7% doanh thu, AI 8.700đ/giờ), báo cáo khả thi 17/12, audit 30 mẫu, đo Prototype Generator trên 7 mẫu. Tính lại bằng `node tools/finance/estimate.mjs --md`; đồng bộ giá khách sang website bằng `--write`.

## 1. Đánh giá phương pháp Hybrid Estimation

Phù hợp với BizForge và nên dùng. Lý do:

- **Tách gói thiết kế và chức năng** sửa đúng lỗi cũ: trước đây cần 3D là nâng lên L3, cần chuyển động là lên L2. Giờ Starter + Booking Pro (6,47 triệu) rẻ hơn ép khách lên L1 + đặt lịch.
- **Đơn vị đếm rõ** (bố cục khác trang, trang dùng lại khác trang mới, nhập dữ liệu khác bố cục) giúp 100 trang sản phẩm từ một bố cục không bị tính như 100 bố cục.
- **Một nguồn giá** cho Website, Calculator, Console, đề xuất, hợp đồng.

Điểm yếu cần biết:

- Giờ trong danh mục là **ước tính có dùng lại component**, chưa có dữ liệu thực tế. Audit 17/12 đo việc chuyển một mẫu cho khách hiện mất 16–24 giờ (Starter) đến 80–120 giờ (L3). Mục tiêu 5/10/18/28 giờ chỉ đạt khi component library, Prototype Generator và checklist nội dung được dùng đều. Đây là rủi ro lớn nhất.
- Hạng mục Custom (E-commerce Pro, Member, đồng bộ hai chiều, API nghiệp vụ, backend) không có giá cố định: luôn ES riêng.
- Tỷ lệ khách mua chức năng thêm là giả định, chưa có dữ liệu.

## 2. Nhận xét và điều chỉnh của Claude

| # | Điều chỉnh | Lý do |
|---|---|---|
| 1 | Thêm **LY-KIT “Bố cục ghép từ khối có sẵn” 590.000đ** (giữ giá Founder). Bố cục vẽ riêng LY-UNIQUE lên **890.000đ** | 590k chỉ có lãi (43%) khi ghép từ khối đã kiểm thử; vẽ riêng 2,6 giờ chỉ còn 12% biên |
| 2 | Gói L1/L2/L3 dùng LY-KIT cho “1 bố cục mới” | L1 giảm từ 11,3 xuống 10,3 giờ (mục tiêu 10) |
| 3 | Nhập dữ liệu sản phẩm **30.000đ/sản phẩm**, thêm **Bulk import 590.000đ/lần (≤500 dòng)** | 10k/sản phẩm lỗ (−70%). Khách nhiều sản phẩm nên dùng import |
| 4 | Booking có giờ trống = **Booking Pro 2.990.000đ + 490.000đ/năm** | 1,99–2,49 triệu chỉ 6–23% biên vì cần chống đặt trùng, email xác nhận, kiểm thử |
| 5 | Form upload **1.190.000đ**, giới hạn 3 file × 10 MB, lưu Google Drive của khách | 790k chỉ 12% biên; không lưu file trên hạ tầng BizForge để giữ Cloudflare Free |
| 6 | Chatbot AI **2.290.000đ**, phí AI hằng tháng khách tự trả | 1,49 triệu chỉ 4% biên; chi phí API thay đổi theo lượng dùng |
| 7 | Creative Motion Layout **2.290.000đ**, Interactive 3D Layout **3.090.000đ** | Giá Founder 7% và 22% biên. Khách chỉ cần nhẹ hơn: Motion Plus 990k, 3D Viewer Plus 1.990k vẫn giữ giá |
| 8 | Form có điều kiện giữ 690k với **≤3 điều kiện, ≤12 trường** | Thu hẹp phạm vi thay vì tăng giá |
| 9 | Blog giữ 990k: bài viết dùng bố cục trang nội dung có sẵn, ≤3 chuyên mục | Thu hẹp phạm vi; biên 47% |
| 10 | API (GET 490k, GET có xác thực 890k, POST 1.290k, webhook 690k, thanh toán 4.290k) **chỉ nội bộ**, không hiện trên website | Chủ yếu dùng trong Console; giá Founder 5–21% biên |
| 11 | E-commerce Pro, Member System, Booking nối phần mềm ngoài: **“Cần tư vấn và báo giá riêng”** | Phạm vi biến động, không đưa giá cố định |
| 12 | Không tính trùng: Booking Pro đã gồm đặt lịch theo giờ trống; E-commerce Lite đã gồm Danh mục sản phẩm; E-commerce Pro gồm Lite; Contact Plus gồm form Sheet + email | Calculator và Console tự đánh dấu “Gồm trong …” |
| 13 | Gợi ý gói (Business Engine) không còn nâng cấp độ vì chức năng; chỉ nhắc phương án gói cao hơn khi phần 3D/chuyển động thêm vào đã đắt hơn chênh lệch gói | Đúng §2 và §12: không mặc định gói đắt nhất |

Giữ nguyên giá Founder: trang dùng bố cục có sẵn 150k, trang nội dung 290k, landing 990k, các form 190k/290k/490k/690k/990k, Booking Lite 490k, Contact Plus 490k, Blog 990k, CMS cơ bản 1.490k, thêm ngôn ngữ 790k, Danh mục 1.490k, E-commerce Lite 2.490k, Motion Plus 990k, 3D Viewer Plus 1.990k, SEO Plus 1.490k, giờ hỗ trợ thêm 400k, OAuth 2.490k (nội bộ).

## 3. Phạm vi chuẩn của từng gói

| | Starter | L1 | L2 | L3 | L4 |
|---|---|---|---|---|---|
| Số trang tối đa | 3 | 5 | 7 | 7 | Theo dự án |
| Bố cục khác nhau | 2 (lấy từ mẫu) | 4 | 5 | 5 | Theo dự án |
| Ngôn ngữ | 1 | 1 | 1 | 1 | 1 |
| Form cơ bản | 1 | 2 | 2 | 2 | Theo dự án |
| Vòng chỉnh sửa | 1 | 2 | 2 | 3 | Theo hợp đồng |
| Giờ chỉnh nội dung/năm | 2 | 4 | 6 | 8 | 12 |
| Giờ người theo phạm vi | 5,0 | 10,3 | 19,1 | 24,6 | ~55 (ES) |
| Giờ mục tiêu | 5 | 10 | 18 | 28 | 55 |
| Biên năm đầu (mua A, 1 năm) | 33% | 44% | 40% | 46% | ES |

Đã gồm ở mọi gói: responsive, SEO kỹ thuật cơ bản, SSL, hosting năm đầu (mô hình A/B), nút liên hệ, bảo trì theo mô hình. Starter bắt buộc dựng từ mẫu có sẵn. L2 gồm 1 bố cục Creative Motion; L3 gồm 1 khu vực 3D tương tác (mô hình khách cung cấp hoặc có giấy phép).

Starter là gói duy nhất dưới biên mục tiêu 35% (33%, vẫn trên mức sàn 25%). Không đề xuất tăng giá: giữ bằng cách **không vượt 5 giờ** (dùng nguyên bố cục mẫu, 1 vòng sửa gom góp ý, nội dung khách gửi theo form chuẩn).

## 4. Standard Estimation Catalog

File `config/estimation.json`, 44 hạng mục, mỗi hạng mục có: ID, nhóm, tên, mô tả, độ phức tạp (Simple/Standard/Advanced/Custom), đơn vị, phạm vi chuẩn, gồm, không gồm, phụ thuộc, component dùng lại, giờ theo vai trò (BA/Design/Dev/QA/Deploy), giờ từ đầu, giờ AI, chi phí trực tiếp, chi phí và giá định kỳ, buffer, biên mục tiêu, giá tối thiểu, giá đề xuất, thị trường, tiền tệ, trạng thái duyệt (`draft`), lịch sử giờ thực tế (trống).

Phân loại tái sử dụng: 15 có sẵn và đã kiểm thử, 17 dùng lại một phần, 7 phát triển mới, 5 chưa đủ thông tin (Custom).

Quy tắc giá: giữ giá Founder nếu biên ≥ 25% và không lỗ khi dùng hết buffer (Simple 10%, Standard 20%, Advanced 35%). Nếu không: mức thấp nhất (đuôi …90.000) đạt biên 35% và chịu được buffer. Custom: luôn ES riêng.

Bảng đầy đủ từng hạng mục (giờ, chi phí, giá tối thiểu, giá đề xuất, biên, độ tin cậy) ở **Phụ lục**.

## 5. Bảng giá chức năng bổ sung đã kiểm chứng (khách thấy, VND, chưa VAT)

| Nhóm | Hạng mục | Giá | Định kỳ |
|---|---|---:|---|
| Trang | Trang dùng bố cục có sẵn | 150.000/trang | |
| | Trang nội dung | 290.000/trang | |
| | Bố cục ghép từ khối có sẵn | 590.000/bố cục | |
| | Bố cục thiết kế riêng | 890.000/bố cục | |
| | Landing page chiến dịch | 990.000 | |
| | Bố cục Creative Motion | 2.290.000 | |
| | Bố cục 3D tương tác | 3.090.000 | |
| Dữ liệu | Nhập dữ liệu sản phẩm | 30.000/sản phẩm | |
| | Bulk import Excel/CSV (≤500 dòng) | 590.000/lần | |
| Form | Form gửi email thêm / lưu Google Sheet | 190.000 / 290.000 | |
| | Nhiều bước / có điều kiện / máy tính giá | 490.000 / 690.000 / 990.000 | |
| | Upload file | 1.190.000 | |
| | Yêu cầu đặt lịch | 490.000 | |
| | Đặt lịch theo giờ trống | 2.990.000 | 490.000/năm |
| Gói chức năng | Contact Plus | 490.000 | |
| | Blog | 990.000 | |
| | CMS cơ bản | 1.490.000 | |
| | Thêm một ngôn ngữ | 790.000 | |
| | Booking Lite / Booking Pro | 490.000 / 2.990.000 | Pro: 490.000/năm |
| | Danh mục sản phẩm (≤50) | 1.490.000 | |
| | E-commerce Lite (gửi đơn, chuyển khoản thủ công) | 2.490.000 | |
| | Chatbot AI | 2.290.000 | phí AI khách trả theo mức dùng |
| | Motion Plus / 3D Viewer Plus / SEO Plus | 990.000 / 1.990.000 / 1.490.000 | |
| Cần tư vấn | E-commerce Pro, Tài khoản thành viên, Booking nối phần mềm ngoài | Cần tư vấn và báo giá riêng | |

Phí định kỳ gộp vào phí gia hạn/vận hành mỗi năm (mua A, thuê B; Founder quyết 17/12). Mua đứt C: khách tự trả khi tự vận hành. Thị trường Nhật/Quốc tế: chức năng thêm báo giá riêng (chưa có giá đã kiểm chứng).

## 6. Mô phỏng lợi nhuận

- Gói chuẩn ở giờ mục tiêu: biên năm đầu Starter 33%, L1 44%, L2 40%, L3 46% (mua A, 1 năm, gồm giờ bán hàng 3 giờ/hợp đồng, vận hành, hạ tầng, thuế 7%).
- Chức năng thêm, 54 khách/năm (4–5 khách/tháng), tỷ lệ mua giả định (Contact Plus 40%, trang nội dung 50%, Booking Lite 20%, CMS 20%, SEO Plus 15%, ngôn ngữ 10%, Danh mục 8%, E-commerce Lite 8%, Booking Pro 6%, Blog 5%, Motion Plus 5%, 3D Viewer 3%): **doanh thu thêm 91,6 triệu/năm, chi phí 57,4 triệu, biên 37%, thêm ~280 giờ người/năm**.
- Giờ là điểm nghẽn: 280 giờ chức năng + giờ gói chiếm phần lớn quỹ 120 giờ/tháng của Founder. Cần part-time dev khi quá ~3 khách/tháng.

Các hạng mục có rủi ro lỗ nếu giữ giá ban đầu và cách tối ưu:

| Hạng mục | Biên ở giá ban đầu | Cách xử lý |
|---|---:|---|
| Nhập dữ liệu 10k/sản phẩm | −70% | 30k/sản phẩm hoặc Bulk import |
| Đọc API công khai 290k | 5% | 490k, chỉ nội bộ |
| Chatbot 1,49 triệu | 4% | 2,29 triệu + phí AI khách trả |
| Booking giờ trống 1,99 triệu | 6% | Gộp vào Booking Pro 2,99 triệu |
| Creative Motion Layout 1,49 triệu | 7% | 2,29 triệu, hoặc Motion Plus 990k cho 1 khu vực |
| Bố cục riêng 590k | 12% | Giữ 590k cho bố cục ghép từ khối; vẽ riêng 890k |
| Form upload 790k | 12% | 1,19 triệu, giới hạn file |
| Cổng thanh toán 2,99 triệu | 11% | 4,29 triệu nội bộ; E-commerce Pro luôn ES |

## 7. Customer Cost Calculator (preview)

Trang `/vi|en|ja/v6/tinh-gia` (noindex, sau mật khẩu preview). Các bước: chọn gói thiết kế → chọn mẫu (ảnh, mở mẫu) → cách mua A/B/C → thêm trang/bố cục/dữ liệu → thêm ngôn ngữ → chức năng (và form, đặt lịch riêng lẻ) → thời hạn 1/2/3/5 năm → chi phí ước tính → gửi yêu cầu báo giá (điền sẵn vào form liên hệ, không tự gửi).

- Hiện: phí thiết kế, vận hành, phí một lần cho phần thêm, phí duy trì chức năng, giảm giá nhiều năm, tổng, trung bình/tháng, lịch thanh toán, sau thời hạn, không gồm sẵn, VAT.
- Không hiện giờ, chi phí hay biên.
- “Cần tư vấn và báo giá riêng” (Founder 17/12) khi: >10 trang thêm, >4 bố cục mới, >2 ngôn ngữ thêm, hạng mục Custom, nhu cầu đặc biệt (API/hệ thống ngoài chưa rõ phạm vi, bảo mật/phân quyền/dữ liệu phức tạp, dựng mô hình 3D riêng, nghiệp vụ chưa có trong danh mục, L4 ngoài phạm vi chuẩn), hoặc chức năng chưa kiểm chứng công sức/chưa có component dùng lại (Booking Pro, Chatbot, Upload, khung giờ). Trang động dùng chung một layout (sản phẩm, bài viết, nhập dữ liệu) không tính vào ngưỡng trang. Khi cần tư vấn vẫn hiện “Tổng các hạng mục đã xác định” + danh sách lý do; cấu hình của khách giữ trên URL và khi tải lại.
- Phí duy trì chức năng: không nằm trong phí phát triển; tính từ năm 1 theo năm vận hành, giảm giá nhiều năm như phí vận hành, gộp vào phí gia hạn từ năm 2. Thêm chức năng giữa kỳ: phí một lần + phí duy trì theo số tháng còn lại, sau đó gia hạn cùng hợp đồng. Ngừng chức năng: không thu phí duy trì kỳ sau, không hoàn phí đã trả. Mua đứt (C): bảo trì BizForge (gồm duy trì chức năng) là tuỳ chọn. Phí bên thứ ba (AI theo lượng tin nhắn, phí cổng thanh toán, phần mềm đặt lịch bên ngoài, lưu trữ đám mây) khách trả trực tiếp nhà cung cấp, liệt kê riêng, không cộng vào tổng.
- Lối vào: bảng giá trang chủ (“Tính chi tiết”), trang gói, trang mẫu (`?sample=`), URL chia sẻ được (`?level=l1&model=A&years=3&x=FP-CMS`).

## 8. Internal Estimator (Console, tab “Ước tính”)

- Chọn khách, mẫu, gói, mô hình, thời hạn; thêm hạng mục ES, số lượng, độ phức tạp; sửa giờ từng vai trò; sửa đơn giá giờ, AI, thuế, giờ bán hàng, biên mục tiêu/sàn.
- Hiện giờ, chi phí (xây dựng, bán hàng, vận hành, thuế, buffer), giá tối thiểu, giá đề xuất, giá niêm yết, giá báo, biên, biên khi dùng hết buffer.
- Cảnh báo: lỗ, lỗ nếu dùng hết buffer, dưới sàn, dưới mục tiêu, thấp hơn giá niêm yết, phần thêm nhiều giờ hơn gói.
- **Nhân công (Founder 17/12)**: mặc định 180.000đ/giờ cho mọi giờ người. Tuỳ chọn “Theo vai trò” (giả định nội bộ, sửa được, không bao giờ hiện cho khách): Content/Data Entry 80k, Tester 120k, Junior 120k, Developer 180k, UI/UX 180k, Senior 250k, Motion/3D 300k, Founder/BA/PM 300k. Việc BA→Founder, Design→Designer, Dev→Developer (nhập dữ liệu→Content, Motion/3D→Motion/3D, API/bảo mật→Senior), QA→Tester, Deploy→Developer. Giờ AI và chi phí AI tách riêng khỏi giờ người.
- **Mức biên**: ≥40% đạt; 25% đến dưới 40% Founder xem xét; dưới 25% rủi ro (chốt phải ghi lý do); giá dưới tổng chi phí là lỗ, không chốt được (cả qua API). 35% vẫn là biên tham chiếu cho giá đề xuất. Mục tiêu nhóm: Starter 30–35%, L1–L3 40–45%, L4 35–45%, chức năng bổ sung 40–50%, gia hạn/bảo trì 60–70%; Estimator hiện cả biên gia hạn và giá đạt mục tiêu nhóm.
- **Không tự tăng giá**: khi dưới mục tiêu, Estimator gợi ý trước: giờ gói so với mục tiêu, hạng mục chưa có component dùng lại, hạng mục lớn nhất, tỷ lệ giờ Founder/Senior, gom vòng góp ý.
- Loại “Bổ sung chức năng giữa kỳ”: không tính gói, phí duy trì theo tháng còn lại.
- Lưu nhiều phiên bản, mỗi bản giữ ảnh chụp giá (phiên bản bảng giá, giá gói, đơn giá từng hạng mục, cách tính nhân công và đơn giá); bản đã chốt bị khoá, sửa thành bản mới. Ghi giờ thực tế và so với ước tính. Xuất CSV (mở bằng Excel) và trang in/PDF đánh dấu NỘI BỘ.
- Dữ liệu ở `data/console/estimates.json` (không commit).
- **Một nguồn giá**: Calculator, Estimator, gợi ý giá CRM, đề xuất nội bộ và hợp đồng đều đọc `pricing.json` qua `calc.mjs` (kiểm tra: `tools/console/test-price-flow.mjs`). Giá trị cơ hội lấy từ gợi ý giữ phiên bản bảng giá; ước tính đã chốt áp dụng vào hồ sơ khách kèm ảnh chụp giá; nhập ngày ký thì khoá phiên bản bảng giá và báo giá; hợp đồng ghi số báo giá + phiên bản bảng giá và lưu `<mã khách>.snapshot.json`.

## 9. Kiểm thử 8 dự án mẫu

Ước tính (mua A, năm đầu, giá khách = giá niêm yết Calculator):

| # | Dự án | Gói + chức năng | Mẫu | Giờ người | Giá năm đầu | Biên |
|---|---|---|---|---:|---:|---:|
| 1 | Website cá nhân | Starter | BF-PRO-001 | 5,0 | 2.990.000 | 33% |
| 2 | Nhà hàng: thực đơn + đặt bàn | L1 + Booking Lite + CMS | BF-FOOD-001 | 15,9 | 7.970.000 | 43% |
| 3 | Spa có Booking | L1 + Booking Pro | BF-SPA-001 | 19,9 | 8.980.000 | 41% |
| 4 | B2B hai ngôn ngữ | L1 + 1 ngôn ngữ + 2 trang nội dung | BF-JAPAN-001 | 15,2 | 7.360.000 | 41% |
| 5 | Mỹ phẩm bán online | L1 + E-commerce Lite + Bulk import | BF-BEAUTY-001 | 20,9 | 9.070.000 | 39% |
| 6 | Thương hiệu Creative Motion | L2 | BF-DRINK-001 | 19,1 | 8.990.000 | 40% |
| 7 | Nội thất 3D configurator | L3 | BF-3D-001 | 24,6 | 12.990.000 | 46% |
| 8 | Immersive 3D | L4 | chưa có mẫu L4 | ~55 | từ 19.990.000 | ES riêng |

Đo thực tế phần tự động (máy này, mẫu thật, khách giả “Mẫu Thử”):

| # | Mẫu | Dựng demo cá nhân hoá (Prototype Generator) | QA tự động 2 màn hình (axe, tràn ngang, lỗi) | Kết quả QA | Giờ audit hiện tại |
|---|---|---:|---:|---|---|
| 1 | BF-PRO-001 | 5,5 giây | 3,0 giây | 0 lỗi | 16–24 |
| 2 | BF-FOOD-001 | 5,9 giây | 3,4 giây | 0 lỗi | 32–48 |
| 3 | BF-SPA-001 | 6,0 giây | 3,2 giây | 0 lỗi | 32–48 |
| 4 | BF-JAPAN-001 | 5,7 giây | 3,1 giây | 0 lỗi | 32–48 |
| 5 | BF-BEAUTY-001 | 6,0 giây | 3,0 giây | 0 lỗi | 32–48 |
| 6 | BF-DRINK-001 | 5,4 giây | 3,0 giây | 0 lỗi | 56–80 |
| 7 | BF-3D-001 | 11,4 giây | 4,9 giây | 0 lỗi | 80–120 |

Triển khai thử (cả preview 1.162 file, Cloudflare Workers Free): build 11 giây, xuất trang tĩnh 13 giây, tải lên KV 5 giây, deploy 4 giây: khoảng 33 giây. Trang mới trả 401 khi chưa có mật khẩu, mọi trang noindex.

So sánh ước tính và đo: phần máy làm (dựng demo, QA tự động, triển khai) chỉ tính bằng giây/phút, nên **gần như toàn bộ giờ là giờ người**: nhận nội dung, chỉnh chữ và ảnh thật, sửa theo góp ý, kiểm tra trên điện thoại thật. Phần này **chưa đo được vì chưa có dự án thật**. Khoảng cách giữa giờ audit hiện tại (16–120 giờ) và giờ mục tiêu (5–28 giờ) là rủi ro lỗ lớn nhất. Ghi giờ thực tế vào Estimator cho 3 dự án đầu tiên rồi chỉnh danh mục.

## 10. Quyết định cần Founder duyệt

1. ~~Duyệt các giá điều chỉnh ở mục 2~~ **Đã duyệt 17/12/2026**: bố cục riêng 890k, Creative Motion 2,29 triệu, 3D 3,09 triệu, nhập dữ liệu 30k, Bulk import 590k, upload 1,19 triệu, Booking Pro 2,99 triệu + 490k/năm, Chatbot 2,29 triệu, API nội bộ. Ghi trong `config/estimation.json` (approval) và `pricing.json` (`extras.approved_at`). Chưa công bố công khai.
2. ~~Duyệt phạm vi chuẩn mục 3~~ **Đã duyệt 17/12/2026** (`pricing.json` `scope_approved_at`). Hợp đồng nháp tự điền phạm vi gói và giờ chỉnh nội dung; giá trong hợp đồng vẫn để trống cho tới khi bảng giá được công bố.
3. ~~Giá chức năng thêm cho Nhật/Quốc tế~~ **Đã quyết 17/12/2026: giữ báo giá riêng**, không làm bảng giá JPY/USD cho chức năng thêm. Calculator và Business Engine giữ nguyên cách hiện tại.
4. ~~Phí duy trì Booking Pro~~ **Đã quyết 17/12/2026: gộp vào phí gia hạn.** Mua (A): dòng “Sau thời hạn” hiện tổng gia hạn và ghi “gồm phí duy trì chức năng”. Thuê (B): phí năm thu cùng kỳ gia hạn. Mua đứt (C): khách tự trả khi tự vận hành.
5. ~~Ngưỡng “Cần tư vấn”~~ **Đã quyết 17/12** (mục 7).
6. ~~Đơn giá giờ và biên~~ **Đã quyết 17/12** (mục 8): 180k mặc định + đơn giá theo vai trò; mức biên 40/25%; mục tiêu nhóm.
7. Khi nào công bố Calculator (hiện chỉ ở preview có mật khẩu).
8. **Mới**: theo mục tiêu nhóm chức năng bổ sung 40–50%, 22/29 chức năng có giá đang ở 28–40% (không có cái nào dưới 25%). Thấp nhất: thêm ngôn ngữ 28%, landing nâng cao 28%, form báo giá 28%, E-commerce Lite 29%, form nhiều bước 29%, trang nội dung 30%, form lưu Sheet 30%, trang dùng layout 31%. Biên tính trên 1 đơn vị, sau thuế, chưa gồm chi phí bán hàng (chức năng bán kèm gói). Không tự tăng giá. Đề xuất: giữ giá đã duyệt, giảm giờ bằng dùng lại component (12 hạng mục đang “dùng lại một phần” hoặc “mới”), đo giờ thật ở 3 dự án đầu rồi xem lại. Founder chọn: giữ giá và tối ưu (khuyến nghị), hay điều chỉnh từng giá.

## 11. Chạy thử quy trình bán hàng (17/12, dữ liệu thật miễn phí)

Spa Quận 1, TP.HCM, OSM (0 đ). Không liên hệ ai, không lưu vào CRM.

| Bước | Thời gian | Kết quả |
|---|---:|---|
| Quét (OSM) | 12,6 giây | 37 ứng viên, 0 trùng; 3 có website, 1 chỉ mạng xã hội, 33 chưa thấy; 10 có liên hệ công khai |
| Kiểm tra website / Website Analyzer | — | Không chạy được trên cloud: mạng chỉ cho phép host đã đăng ký. Chạy trên máy Founder |
| Chấm điểm | trong lúc quét | 50–60 điểm, độ tin cậy MEDIUM (thiếu số đánh giá, mức giá) |
| Đề xuất nội bộ (3 khách) | dưới 1 giây | Spa Niki Trinh → L1 + Booking Lite: 6.480.000đ năm đầu, 3 năm 10.713.000đ, thuê 599.000đ/tháng + 490.000đ, mua đứt 8.480.000đ; ghi phiên bản bảng giá |
| Prototype | 9,5 giây | Mẫu BF-SPA-001 → “Niki Trinh”, nhãn bản demo; chữ trong ảnh (nhãn chai) không đổi được |
| Đề xuất gửi khách (HTML + PDF nháp) | 0,6 giây | 2 trang, dấu BẢN NHÁP, không giá, có phác thảo |
| Ước tính nội bộ | tức thì | L1 + Booking Lite 1 năm: 11,75 giờ người + chi phí AI 23.490đ, biên 43% (đạt); 3 năm 53%; theo vai trò 39% (xem xét); gia hạn 71% |

Đã sửa trong lúc chạy thử: mẫu gợi ý cho spa có mẫu quán cà phê (giờ chỉ lấy ngành liên quan: spa, mỹ phẩm, fitness); demo giữ “Đà Lạt” của mẫu (giờ đổi theo thành phố của khách, trừ mẫu du lịch/khách sạn). Bước Founder: xác minh khách, kiểm tra website trên máy, quyết định liên hệ, tạo cơ hội trong CRM, chốt ước tính, áp dụng vào hồ sơ khách, hợp đồng nháp.

---

## Phụ lục: chi tiết từng hạng mục (sinh tự động)

### Hạng mục ES (đơn giá cho 1 đơn vị, VND, chưa VAT)

Giờ người = BA + Design + Dev + QA + Deploy khi dùng lại component. Đơn giá giờ 180.000đ, AI 8.700đ/giờ (Claude Pro chia theo giờ dùng), thuế 7% doanh thu. Giá tối thiểu = chi phí × (1 + buffer) sau thuế. Biên = sau thuế, chưa dùng buffer.

| ID | Hạng mục | Mức | Tái sử dụng | Giờ từ đầu | Giờ dùng lại | Giờ AI | Chi phí trực tiếp | Định kỳ/năm (chi phí → giá) | Giá tối thiểu | Giá Founder | Biên ở giá Founder | Giá đề xuất | Biên | Tin cậy | Kết luận |
|---|---|---|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---|---|
| PG-REUSE | Trang dùng layout có sẵn | Simple | Có sẵn, đã kiểm thử | 1.5 | 0.5 | 0.3 | 92.610đ | – | 110.000đ | 150.000đ | 31% | 150.000đ | 31% Xem xét · dưới nhóm | Cao | giữ giá |
| PG-CONTENT | Trang nội dung | Simple | Có sẵn, đã kiểm thử | 2 | 1 | 0.4 | 183.480đ | – | 220.000đ | 290.000đ | 30% | 290.000đ | 30% Xem xét · dưới nhóm | Cao | giữ giá |
| PG-DYNAMIC | Trang sinh từ dữ liệu | Simple | Có sẵn, đã kiểm thử | – | – | – | 0đ | – | 0đ | 0đ | – | 0đ | – – | Cao | không tính thêm |
| LY-KIT | Layout ghép từ component có sẵn | Simple | Có sẵn, đã kiểm thử | 6 | 1.6 | 0.6 | 293.220đ | – | 350.000đ | 590.000đ | 43% | 590.000đ | 43% Đạt · đạt nhóm | Cao | giữ giá |
| LY-UNIQUE | Layout thiết kế riêng | Standard | Dùng lại một phần | 6 | 2.6 | 1 | 476.700đ | – | 620.000đ | 590.000đ | 12% | 890.000đ | 39% Xem xét · dưới nhóm | Trung bình | đề xuất tăng hoặc thu hẹp phạm vi |
| LY-LANDING | Landing page nâng cao | Advanced | Dùng lại một phần | 10 | 3.5 | 1.5 | 643.050đ | – | 940.000đ | 990.000đ | 28% | 990.000đ | 28% Xem xét · dưới nhóm | Trung bình | giữ giá |
| LY-MOTION | Creative Motion Layout | Advanced | Dùng lại một phần | 16 | 7 | 2 | 1.277.400đ | – | 1.860.000đ | 1.490.000đ | 7% | 2.290.000đ | 37% Xem xét · dưới nhóm | Trung bình | đề xuất tăng hoặc thu hẹp phạm vi |
| LY-3D | Interactive 3D Layout | Advanced | Dùng lại một phần | 24 | 9.7 | 3 | 1.772.100đ | – | 2.580.000đ | 2.490.000đ | 22% | 3.090.000đ | 36% Xem xét · dưới nhóm | Trung bình | đề xuất tăng hoặc thu hẹp phạm vi |
| DATA-ENTRY | Nhập dữ liệu sản phẩm có cấu trúc | Simple | Có sẵn, đã kiểm thử | 0.1 | 0.09 | 0.01 | 16.287đ | – | 20.000đ | 10.000đ | -70% | 30.000đ | 39% Xem xét · dưới nhóm | Cao | đề xuất tăng hoặc thu hẹp phạm vi |
| DATA-IMPORT | Bulk import dữ liệu | Simple | Dùng lại một phần | 4 | 1.8 | 0.3 | 326.610đ | – | 390.000đ | – | – | 590.000đ | 38% Xem xét · dưới nhóm | Trung bình | giá mới |
| FM-CONTACT | Form liên hệ trong gói | Simple | Có sẵn, đã kiểm thử | 2 | – | – | 0đ | – | 0đ | 0đ | – | 0đ | – – | Cao | không tính thêm |
| FM-EMAIL | Form gửi email bổ sung | Simple | Có sẵn, đã kiểm thử | 1.5 | 0.55 | 0.2 | 100.740đ | – | 120.000đ | 190.000đ | 40% | 190.000đ | 40% Xem xét · dưới nhóm | Cao | giữ giá |
| FM-SHEET | Form lưu Google Sheet | Simple | Có sẵn, đã kiểm thử | 3 | 1 | 0.3 | 182.610đ | – | 220.000đ | 290.000đ | 30% | 290.000đ | 30% Xem xét · dưới nhóm | Cao | giữ giá |
| FM-MULTISTEP | Form nhiều bước | Standard | Có sẵn, đã kiểm thử | 4 | 1.7 | 0.6 | 311.220đ | – | 410.000đ | 490.000đ | 29% | 490.000đ | 29% Xem xét · dưới nhóm | Cao | giữ giá |
| FM-CONDITIONAL | Form có logic điều kiện | Standard | Dùng lại một phần | 6 | 2 | 0.8 | 366.960đ | – | 480.000đ | 690.000đ | 40% | 690.000đ | 40% Xem xét · dưới nhóm | Trung bình | giữ giá |
| FM-UPLOAD | Form upload file | Advanced | Phát triển mới | 6 | 3.5 | 0.8 | 636.960đ | – | 930.000đ | 790.000đ | 12% | 1.190.000đ | 39% Xem xét · dưới nhóm | Thấp | đề xuất tăng hoặc thu hẹp phạm vi |
| FM-QUOTE | Form tính giá tự động | Standard | Dùng lại một phần | 8 | 3.5 | 1 | 638.700đ | – | 830.000đ | 990.000đ | 28% | 990.000đ | 28% Xem xét · dưới nhóm | Trung bình | giữ giá |
| FM-BOOKING-REQ | Form gửi yêu cầu đặt lịch | Simple | Có sẵn, đã kiểm thử | 4 | 1.4 | 0.4 | 255.480đ | – | 310.000đ | 490.000đ | 41% | 490.000đ | 41% Đạt · đạt nhóm | Cao | giữ giá |
| BK-SLOTS | Booking kiểm tra giờ trống | Advanced | Phát triển mới | 16 | 9.5 | 2.5 | 1.731.750đ | 0đ → 490.000đ | 2.520.000đ | 1.990.000đ | 6% | 2.990.000đ | 35% Xem xét · dưới nhóm | Thấp | đề xuất tăng hoặc thu hẹp phạm vi |
| BK-EXTERNAL | Booking tích hợp hệ thống bên ngoài | Custom | Chưa đủ thông tin | – | – | – | – | – | – | 2.990.000đ | – | Cần tư vấn | –  | Không có | ES riêng |
| API-GET-PUBLIC | Đọc API công khai | Simple | Dùng lại một phần | 2.5 | 1.4 | 0.4 | 255.480đ | – | 310.000đ | 290.000đ | 5% | 490.000đ | 41% Đạt · đạt nhóm | Trung bình | đề xuất tăng hoặc thu hẹp phạm vi |
| API-GET-AUTH | Đọc API có xác thực | Standard | Dùng lại một phần | 4 | 2.8 | 0.6 | 509.220đ | – | 660.000đ | 590.000đ | 7% | 890.000đ | 36% Xem xét · dưới nhóm | Trung bình | đề xuất tăng hoặc thu hẹp phạm vi |
| API-POST | Ghi dữ liệu (POST/PUT) | Standard | Dùng lại một phần | 6 | 3.9 | 0.8 | 708.960đ | – | 920.000đ | 990.000đ | 21% | 1.290.000đ | 38% Xem xét · dưới nhóm | Trung bình | đề xuất tăng hoặc thu hẹp phạm vi |
| API-WEBHOOK | Nhận webhook | Standard | Có sẵn, đã kiểm thử | 4 | 2 | 0.5 | 364.350đ | – | 480.000đ | 490.000đ | 19% | 690.000đ | 40% Đạt · đạt nhóm | Cao | đề xuất tăng hoặc thu hẹp phạm vi |
| API-SYNC | Đồng bộ hai chiều | Custom | Chưa đủ thông tin | 24 | 13 | 3 | – | – | – | 1.990.000đ | – | Cần tư vấn | –  | Không có | ES riêng |
| API-OAUTH | OAuth/SSO | Advanced | Phát triển mới | 16 | 9.2 | 2 | 1.673.400đ | – | 2.430.000đ | 2.490.000đ | 26% | 2.490.000đ | 26% Xem xét · dưới nhóm | Thấp | giữ giá |
| API-PAYMENT | Cổng thanh toán | Advanced | Phát triển mới | 24 | 13.5 | 3 | 2.456.100đ | 0đ → 690.000đ | 3.570.000đ | 2.990.000đ | 11% | 4.290.000đ | 36% Xem xét · dưới nhóm | Thấp | đề xuất tăng hoặc thu hẹp phạm vi |
| API-COMPLEX | API nghiệp vụ phức tạp | Custom | Chưa đủ thông tin | – | – | – | – | – | – | – | – | Cần tư vấn | –  | Không có | ES riêng |
| API-BACKEND | Phát triển Backend API | Custom | Chưa đủ thông tin | – | – | – | – | – | – | – | – | Cần tư vấn | –  | Không có | ES riêng |
| FP-CONTACT-PLUS | Contact Plus | Simple | Có sẵn, đã kiểm thử | 5 | 1.5 | 0.4 | 273.480đ | – | 330.000đ | 490.000đ | 37% | 490.000đ | 37% Xem xét · dưới nhóm | Cao | giữ giá |
| FP-BLOG | Blog | Standard | Dùng lại một phần | 10 | 2.5 | 1 | 458.700đ | – | 600.000đ | 990.000đ | 47% | 990.000đ | 47% Đạt · đạt nhóm | Trung bình | giữ giá |
| FP-CMS | CMS cơ bản | Standard | Dùng lại một phần | 12 | 4.2 | 1 | 764.700đ | – | 990.000đ | 1.490.000đ | 42% | 1.490.000đ | 42% Đạt · đạt nhóm | Trung bình | giữ giá |
| FP-LANG | Thêm một ngôn ngữ | Standard | Có sẵn, đã kiểm thử | 8 | 2.8 | 1.5 | 517.050đ | – | 670.000đ | 790.000đ | 28% | 790.000đ | 28% Xem xét · dưới nhóm | Cao | giữ giá |
| FP-BOOKING-LITE | Booking Lite | Simple | Có sẵn, đã kiểm thử | 4 | 1.4 | 0.4 | 255.480đ | – | 310.000đ | 490.000đ | 41% | 490.000đ | 41% Đạt · đạt nhóm | Cao | giữ giá |
| FP-BOOKING-PRO | Booking Pro | Advanced | Phát triển mới | 16 | 9.5 | 2.5 | 1.731.750đ | 0đ → 490.000đ | 2.520.000đ | 2.490.000đ | 23% | 2.990.000đ | 35% Xem xét · dưới nhóm | Thấp | đề xuất tăng hoặc thu hẹp phạm vi |
| FP-CATALOG | Product Catalog | Standard | Dùng lại một phần | 12 | 4.5 | 1.2 | 820.440đ | – | 1.060.000đ | 1.490.000đ | 38% | 1.490.000đ | 38% Xem xét · dưới nhóm | Trung bình | giữ giá |
| FP-ECOM-LITE | E-commerce Lite | Standard | Dùng lại một phần | 24 | 8.7 | 2 | 1.583.400đ | – | 2.050.000đ | 2.490.000đ | 29% | 2.490.000đ | 29% Xem xét · dưới nhóm | Trung bình | giữ giá |
| FP-ECOM-PRO | E-commerce Pro | Custom | Chưa đủ thông tin | 80 | 38 | 8 | – | 0đ → 1.490.000đ | – | 5.990.000đ | – | Cần tư vấn | –  | Không có | ES riêng |
| FP-MEMBER | Member System | Custom | Phát triển mới | 36 | 19 | 4 | – | 0đ → 690.000đ | – | 2.490.000đ | – | Cần tư vấn | –  | Thấp | ES riêng |
| FP-CHATBOT | AI Chatbot | Advanced | Phát triển mới | 12 | 7.3 | 1.5 | 1.327.050đ | – | 1.930.000đ | 1.490.000đ | 4% | 2.290.000đ | 35% Xem xét · dưới nhóm | Thấp | đề xuất tăng hoặc thu hẹp phạm vi |
| FP-MOTION-PLUS | Motion Plus | Standard | Dùng lại một phần | 8 | 3.1 | 0.8 | 564.960đ | – | 730.000đ | 990.000đ | 36% | 990.000đ | 36% Xem xét · dưới nhóm | Trung bình | giữ giá |
| FP-3D-VIEWER | 3D Viewer Plus | Advanced | Dùng lại một phần | 14 | 5.7 | 1.5 | 1.039.050đ | – | 1.510.000đ | 1.990.000đ | 41% | 1.990.000đ | 41% Đạt · đạt nhóm | Trung bình | giữ giá |
| FP-SEO-PLUS | SEO Plus | Standard | Dùng lại một phần | 8 | 4 | 1 | 728.700đ | – | 950.000đ | 1.490.000đ | 44% | 1.490.000đ | 44% Đạt · đạt nhóm | Trung bình | giữ giá |
| OP-EXTRA-HOUR | Giờ hỗ trợ thêm | Simple | Có sẵn, đã kiểm thử | 1 | 1 | 0.2 | 181.740đ | – | 220.000đ | 400.000đ | 48% | 400.000đ | 48% Đạt · đạt nhóm | Cao | giữ giá |

### Phạm vi gói so với giờ mục tiêu

| Gói | Giờ theo phạm vi mới | Giờ mục tiêu | Chênh | Biên năm đầu (A) ở giờ theo phạm vi | Mức (mục tiêu nhóm) |
|---|---:|---:|---:|---:|---|
| starter | 5.0 | 5 | 0.0 | 33% | Xem xét · đạt nhóm (30%–35%) |
| l1 | 10.3 | 10 | 0.3 | 44% | Đạt · đạt nhóm (40%–45%) |
| l2 | 19.1 | 18 | 1.1 | 40% | Xem xét · dưới nhóm (40%–45%) |
| l3 | 24.6 | 28 | -3.4 | 46% | Đạt · đạt nhóm (40%–45%) |

Thành phần:

- **starter**: Cá nhân hoá mẫu (logo, màu, chữ, ảnh khách gửi) 1.5h; 3 trang dùng layout của mẫu 1.5h; 2 layout lấy nguyên từ mẫu 0h; Form liên hệ 0h; QA tự động + kiểm tay 2 thiết bị 1h; Triển khai 0.5h; 1 vòng chỉnh sửa 0.5h
- **l1**: Art direction theo thương hiệu 1.5h; 5 trang dùng layout 2.5h; 3 layout điều chỉnh từ mẫu 1.5h; 1 layout mới ghép từ component library 1.6h; Form thứ 2 gửi email 0.55h; QA 1.2h; Triển khai 0.5h; 2 vòng chỉnh sửa (gom góp ý) 1h
- **l2**: Art direction theo thương hiệu 1.5h; 7 trang dùng layout 3.5h; 3 layout điều chỉnh từ mẫu 1.5h; 1 layout mới ghép từ component library 1.6h; 1 Creative Motion Layout (dùng mẫu chuyển động có sẵn) 7h; Form thứ 2 0.55h; QA + hiệu năng mobile 1.5h; Triển khai 0.5h; 2 vòng chỉnh sửa 1.5h
- **l3**: Art direction theo thương hiệu 1.5h; 7 trang dùng layout 3.5h; 3 layout điều chỉnh từ mẫu 1.5h; 1 layout mới ghép từ component library 1.6h; 1 Interactive 3D Layout (mô hình khách cung cấp/có giấy phép) 9.7h; Chuyển động nhẹ 1.5h; Form thứ 2 0.55h; QA thiết bị + ảnh dự phòng 2h; Triển khai 0.5h; 3 vòng chỉnh sửa 2.25h

### 8 dự án mẫu (mua, BizForge vận hành, năm đầu)

| # | Dự án | Gói + chức năng | Mẫu | Giờ người | Giá khách trả năm đầu | Chi phí | Biên |
|---|---|---|---|---:|---:|---:|---:|
| 1 | Website cá nhân | starter | BF-PRO-001 | 5.0 | 2.990.000đ | 2.009.300đ | 33% |
| 2 | Nhà hàng: thực đơn + đặt bàn | l1 + Booking Lite + CMS cơ bản | BF-FOOD-001 | 15.9 | 7.970.000đ | 4.521.080đ | 43% |
| 3 | Spa có Booking | l1 + Booking Pro | BF-SPA-001 | 19.9 | 8.980.000đ | 5.303.350đ | 41% |
| 4 | B2B hai ngôn ngữ | l1 + Thêm một ngôn ngữ + 2×Trang nội dung | BF-JAPAN-001 | 15.2 | 7.360.000đ | 4.342.210đ | 41% |
| 5 | Mỹ phẩm có E-commerce | l1 + E-commerce Lite + Bulk import dữ liệu | BF-BEAUTY-001 | 20.9 | 9.070.000đ | 5.487.910đ | 39% |
| 6 | Thương hiệu Creative Motion | l2 | BF-DRINK-001 | 19.1 | 8.990.000đ | 5.426.300đ | 40% |
| 7 | Nội thất 3D Product Configurator | l3 | BF-3D-001 | 24.6 | 12.990.000đ | 7.007.300đ | 46% |
| 8 | Website Immersive 3D | l4 | chưa có | 55.0 | từ 19.990.000đ | 11.839.300đ | ES riêng |

### Chức năng bổ sung: 54 khách/năm, tỷ lệ mua giả định

Doanh thu thêm 91.584.000đ, chi phí 57.427.094đ, biên 37%, thêm 280 giờ người/năm. Tỷ lệ: Contact Plus 40%, Booking Lite 20%, CMS cơ bản 20%, Thêm một ngôn ngữ 10%, SEO Plus 15%, Product Catalog 8%, E-commerce Lite 8%, Booking Pro 6%, Motion Plus 5%, 3D Viewer Plus 3%, Blog 5%, Trang nội dung 50%.
