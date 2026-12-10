# BIZFORGE AI – KẾ HOẠCH GIAI ĐOẠN 1: 5 VIỆC LÀM TRƯỚC

> **Trạng thái:** Đề xuất — chờ Founder xác nhận.
> **Ngày tạo:** 2026-12-10
> **Nguyên tắc:** Không xây toàn bộ nền tảng. Làm 5 việc nhỏ, dùng được ngay, để **bán được website đầu tiên** và đo số liệu thật. Các tài liệu `00`–`09` giữ làm tầm nhìn dài hạn.
> **Thời gian dự kiến:** 4–5 tuần.

---

## Tổng quan

| # | Việc | Phiên bản đầu (làm gì) | Chưa làm (để sau) | Thời gian |
|---|---|---|---|---|
| 1 | Website BizForge | Website tiếng Việt, có đủ thông tin và bảng gói dịch vụ, portfolio concept | Bản tiếng Nhật/Anh, blog, công cụ audit miễn phí | Tuần 1 |
| 2 | Quét và đánh giá doanh nghiệp | (2a) Quét thăm dò 5–6 ngành, BizForge đề xuất 1–2 ngành tốt nhất; (2b) quét sâu ngành được chọn (~100 doanh nghiệp), kiểm tra website, chấm điểm đơn giản, xuất ra bảng tính | Database, dashboard, chạy định kỳ, Creator Discovery | Tuần 2 |
| 3 | SEO & phân tích cơ hội kinh doanh | (a) SEO cho website BizForge; (b) báo cáo gửi khách (đã có web hoặc chưa): lỗi SEO, web nên có gì, web mới mang lại gì cho kinh doanh, đề xuất ưu tiên | GEO Monitoring, dịch vụ SEO thuê bao | Tuần 1–2 |
| 4 | Tạo prototype | Chỉ cho 5 khách điểm cao nhất mà Founder duyệt; homepage Level 1–2; link riêng tư | Website đầy đủ, CMS, 3D, nhiều phương án | Tuần 3 |
| 5 | Nhắc **Founder** follow-up khi khách không phản hồi | Hệ thống chỉ nhắc Founder; Founder tự nhắc khách. Bảng theo dõi + lịch nhắc + mẫu tin nhắn; lần nhắc thứ 2 tặng báo cáo "SEO & Cơ hội kinh doanh" miễn phí | CRM, gửi tin tự động | Tuần 3–5 |

---

## Việc 1 — Website BizForge

**Mục tiêu:** Khách tìm tên BizForge sẽ thấy một website đáng tin, đẹp, có giá rõ ràng. Website cũng là sản phẩm mẫu tốt nhất.

**Các trang:**

- Trang chủ: giới thiệu ngắn, giá trị mang lại, nút liên hệ.
- Dịch vụ và bảng giá: các gói (xem bên dưới).
- Portfolio: 3–5 website concept, ghi rõ "Thiết kế concept", không dùng tên khách thật.
- Quy trình làm việc: đánh giá → đề xuất → bản thiết kế → hoàn thiện → bàn giao và vận hành.
- Về BizForge: thông tin thật của Founder và doanh nghiệp.
- Liên hệ: Zalo, điện thoại, email, form.
- Chính sách bảo mật.

**Bảng gói (khung đề xuất — Founder chốt giá):**

| Gói | Cấp thiết kế | Nội dung | Giá |
|---|---|---|---|
| Cơ bản | L1 – Premium Design | 4–5 trang, responsive, SEO kỹ thuật, CMS cơ bản | Founder chốt |
| Nâng cao | L2 – Creative Motion | Thêm hiệu ứng chuyển động, đặt lịch hoặc form nâng cao | Founder chốt |
| Cao cấp | L3 – Selective 3D | Thêm 3D cho sản phẩm hoặc showroom | Founder chốt / "Liên hệ" |
| Vận hành hàng năm | — | Hosting, SSL, backup, bảo trì, hỗ trợ (Model A) | Founder chốt |
| Mua đứt | — | Bàn giao mã nguồn, tự quản hạ tầng (Model C) | Founder chốt |

**Công nghệ:** Next.js static, triển khai trên Vercel, Level 1–2. Mục tiêu: Lighthouse Mobile ≥ 90, SEO ≥ 95.

**Founder cần chuẩn bị:** tên miền, logo (nếu có), thông tin liên hệ, giá các gói, hình thức pháp lý (hộ kinh doanh / công ty), ảnh và thông tin giới thiệu thật.

**Hoàn thành khi:** website chạy trên tên miền thật, đạt các mục tiêu Lighthouse, form/Zalo liên hệ hoạt động, Founder duyệt.

---

## Việc 2 — Quét và đánh giá doanh nghiệp có cần website không

**Mục tiêu:** Có danh sách khoảng 100 doanh nghiệp thật, biết ai chưa có website hoặc có website kém, chọn ra 20 khách tiềm năng nhất.

**Phạm vi phiên bản đầu:**

1. **Quét thăm dò ngành (2a)** — theo quyết định của Founder (2026-12-10): BizForge tự đề xuất ngành, Founder không cần chọn trước.
   - Founder liên hệ khách **online** (Zalo, điện thoại, email, Facebook), nên **không giới hạn thành phố**. BizForge quét thăm dò cả ngành lẫn khu vực (ví dụ TP.HCM, Hà Nội, Đà Nẵng và các tỉnh/thành khác) và đề xuất.
   - Quét mẫu nhỏ ~20 doanh nghiệp × 5–6 ngành ứng viên (ví dụ: spa/thẩm mỹ, nhà hàng, nội thất, nha khoa, trung tâm giáo dục, khách sạn/homestay).
   - So sánh theo ngành: % chưa có website, % website kém, mức độ hoạt động (đánh giá gần đây), dấu hiệu khả năng chi trả (giá dịch vụ, số chi nhánh), mức cạnh tranh.
   - BizForge đề xuất **1–2 ngành** kèm lý do và bằng chứng; Founder duyệt.
   - Lý do vẫn cần tập trung 1–2 ngành ở giai đoạn đầu: portfolio mẫu, mẫu báo cáo, kịch bản chào hàng phải đúng ngành mới thuyết phục; chi phí API thấp; số liệu đủ để biết cách tiếp cận nào hiệu quả.
   - Bước 2–6 bên dưới (quét sâu ~100 doanh nghiệp) áp dụng cho ngành được chọn.
2. Script lấy danh sách doanh nghiệp từ Google Places API, có giới hạn ngân sách. Cần kiểm tra điều khoản lưu trữ dữ liệu của Google.
3. Với mỗi doanh nghiệp: trạng thái hoạt động, số đánh giá, đánh giá gần nhất, website (có / không / chỉ có mạng xã hội / lỗi).
4. Nếu có website: chụp màn hình desktop/mobile bằng Playwright, chạy Lighthouse, ghi lại các lỗi chính kèm bằng chứng.
5. Chấm điểm theo quy tắc đơn giản, có ghi lý do. Không coi điểm là xác suất mua.
6. Xuất ra bảng tính (CSV hoặc Google Sheet), không cần database hay dashboard.

**Hoàn thành khi:** có khoảng 100 doanh nghiệp, 20 khách tiềm năng nhất được xếp hạng kèm lý do, Founder duyệt.

**Founder cần chuẩn bị:** tài khoản Google Cloud và API key Places, có đặt giới hạn ngân sách.

---

## Việc 3 — SEO và phân tích cơ hội kinh doanh

Gồm hai phần:

**(a) SEO cho chính website BizForge**

- Danh sách 10–20 từ khóa mục tiêu cho ngành và thành phố đã chọn.
- Title, meta, structured data (LocalBusiness / Organization), sitemap, robots.
- Tạo Google Business Profile và Google Search Console.
- 2–3 bài viết thật sự hữu ích, ví dụ "Website spa cần có những gì". Không tạo nội dung AI hàng loạt.

**(b) Báo cáo "SEO & Cơ hội kinh doanh" gửi khách — cho cả khách đã có web và chưa có web**

> **Bổ sung theo yêu cầu Founder (2026-12-10):** Báo cáo không chỉ liệt kê lỗi SEO, mà phải phân tích **website của khách nên có những gì** và **website mới có thể mang lại gì cho việc kinh doanh của họ**.

Báo cáo gồm 4 phần:

1. **Hiện trạng**
   - *Khách đã có web:* lỗi SEO cụ thể (thiếu title/meta, chậm, không thân thiện mobile, không xuất hiện khi tìm theo tên + khu vực…), lỗi giao diện và trải nghiệm, kèm ảnh chụp và số đo.
   - *Khách chưa có web:* khách đang có mặt ở đâu (Google Maps, Facebook, Zalo…), khi khách hàng tìm dịch vụ đó ở khu vực thì thấy ai, doanh nghiệp đang bỏ lỡ những gì.
2. **Website nên có những gì** — theo ngành nghề. Ví dụ:
   - Spa: bảng dịch vụ và giá, đặt lịch online, hình ảnh không gian thật, đội ngũ, chính sách, bản đồ, nút Zalo.
   - Nhà hàng: menu có giá, đặt bàn, giờ mở cửa, hình món ăn, chỉ đường.
   - Nội thất: portfolio dự án, quy trình, form yêu cầu báo giá, showroom.
   - So sánh: website hiện tại đã có / còn thiếu (với khách chưa có web: tất cả là cơ hội).
3. **Website mới mang lại gì cho kinh doanh**
   - Được tìm thấy khi khách hàng tìm trên Google, Google Maps và công cụ AI.
   - Nhận đặt lịch, đặt bàn, yêu cầu báo giá 24/7, giảm việc trả lời tin nhắn lặp lại.
   - Tăng độ tin cậy và hình ảnh thương hiệu so với đối thủ trong khu vực.
   - Ít phụ thuộc vào mạng xã hội; có kênh riêng mà doanh nghiệp kiểm soát.
   - Có thể mở rộng sau: chatbot, CRM, chăm sóc khách hàng cũ.
4. **Đề xuất cải thiện ưu tiên** — 3–5 việc quan trọng nhất, gắn với gói dịch vụ phù hợp. Có thể kèm vài gợi ý khách tự làm được ngay (ví dụ cập nhật Google Business Profile) để tạo thiện cảm.

**Nguyên tắc:**

- Mỗi nhận định có bằng chứng (ảnh chụp, kết quả tìm kiếm, số đo) hoặc ghi rõ là đề xuất/giả định.
- **Không hứa con số cụ thể** (ví dụ "tăng 30% khách", "lên Top 1 Google") khi chưa có dữ liệu.
- Không bịa thông tin về doanh nghiệp của khách.
- Viết ngắn gọn, dễ hiểu cho chủ doanh nghiệp không rành kỹ thuật (1–2 trang).

Báo cáo này dùng làm lý do thuyết phục khi liên hệ lần đầu và làm "quà tặng" khi follow-up (Việc 5).

**Hoàn thành khi:** website BizForge có SEO kỹ thuật đầy đủ và đã khai báo Search Console; mẫu báo cáo "SEO & Cơ hội kinh doanh" (1 bản cho khách đã có web, 1 bản cho khách chưa có web) được Founder duyệt.

---

## Việc 4 — Tạo prototype

**Có, nhưng giới hạn:**

- Chỉ làm cho **5 khách** điểm cao nhất mà Founder đã duyệt.
- Mỗi prototype gồm homepage và 1–2 section chính, thiết kế Level 1–2.
- Chỉ dùng thông tin công khai của doanh nghiệp, không bịa thông tin.
- Link riêng tư, chặn công cụ tìm kiếm (noindex), có dòng ghi chú "Bản thiết kế đề xuất".
- Kèm **1 trang đề xuất**: các vấn đề của website hiện tại, giải pháp, gói đề xuất, giá.
- Ghi lại thời gian và chi phí tạo mỗi prototype.

**Hoàn thành khi:** có 5 prototype và 5 trang đề xuất được Founder duyệt, sẵn sàng gửi khách.

---

## Việc 5 — Nhắc Founder follow-up khi khách không phản hồi

> **Quyết định của Founder (2026-12-10):** Hệ thống **chỉ nhắc Founder**. Founder **tự nhắc khách** bằng tay. **Không** tự động gửi tin nhắn, email, Zalo hay gọi điện cho khách.

**Cách làm đơn giản:**

- Một bảng theo dõi (Google Sheet hoặc Notion) gồm: khách, kênh liên hệ, ngày liên hệ, trạng thái, ngày nhắc tiếp theo, ghi chú.
- Nhắc Founder qua Google Calendar hoặc bộ lọc "ngày nhắc = hôm nay": mỗi sáng Founder thấy danh sách khách cần liên hệ lại.
- Founder tự gửi tin nhắn cho khách. Claude chỉ soạn sẵn mẫu cho từng lần để Founder chỉnh và gửi.

**Nhịp follow-up đề xuất:**

| Lần | Thời điểm | Nội dung |
|---|---|---|
| 1 | Ngày 0 | Giới thiệu ngắn + link prototype |
| 2 | Ngày 3–4 | Tặng **báo cáo "SEO & Cơ hội kinh doanh" miễn phí** cho doanh nghiệp (từ Việc 3b) |
| 3 | Ngày 7–10 | Nhắc ngắn, hỏi có muốn điều chỉnh gì trong bản thiết kế |
| 4 | Ngày 14–21 | Lần cuối, lịch sự; sau đó chuyển trạng thái "Chưa phản hồi" và dừng |

Tôn trọng khách từ chối: dừng liên hệ ngay khi khách yêu cầu.

---

## Founder cần quyết định trước khi bắt đầu

1. ~~Ngành và thành phố~~ — không cần chọn trước: BizForge quét thăm dò và đề xuất (Việc 2a); Founder chỉ duyệt kết quả.
2. Giá các gói (Cơ bản / Nâng cao / Cao cấp / Vận hành năm / Mua đứt).
3. Tên miền và kênh liên hệ (Zalo, điện thoại, email).
4. Hộ kinh doanh hay công ty; cách xuất hóa đơn.
5. Ngân sách API tối đa cho giai đoạn này.

## Đo lường sau giai đoạn 1

- Số doanh nghiệp đã quét, số khách tiềm năng.
- Thời gian và chi phí tạo mỗi prototype.
- Tỷ lệ phản hồi, tỷ lệ gặp đúng chủ doanh nghiệp.
- Số khách quan tâm, số khách trả tiền, giá chốt.
- Lý do khách từ chối.

**Tiêu chí đánh giá:** sau khoảng 20 lần liên hệ, xem lại ngành, giá và cách tiếp cận. Chỉ tự động hóa thêm khi biết rõ bước nào tốn thời gian nhất.
