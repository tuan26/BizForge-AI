# ĐỀ XUẤT XÂY DỰNG DỰ ÁN — AI BUSINESS GROWTH PLATFORM (BẢN NHÁP)

> **Trạng thái:** Lưu tạm để xem xét — CHƯA THỰC HIỆN.
> **Ngày lưu:** 2026-12-09
> **Ghi chú:** Founder sẽ xem xét và bắt đầu thực hiện vào tuần sau (khi có token).
> Đây là bản đề xuất sơ bộ; công nghệ, trọng số chấm điểm, tên feature và kiến trúc chưa được kiểm chứng, cần xác nhận tại G0–G2.
> Các số liệu, tên doanh nghiệp, giá trong tài liệu đều là **ví dụ minh họa / dữ liệu giả định**.

---

Tôi đề xuất xây dựng dự án này theo phương pháp **AIDD – AI-Driven Development**, kết hợp **Claude Code + Spec-Kit + Agent Skills**, nhưng cần xác định rõ yêu cầu nghiệp vụ, kiến trúc, tiêu chuẩn chất lượng và tiêu chí nghiệm thu trước khi cho AI viết code.

Đặc biệt, không nên định nghĩa dự án đơn thuần là công cụ tạo website bằng AI.

Tên định hướng sản phẩm có thể là **AI Business Growth Platform** – nền tảng tự động phát hiện cơ hội kinh doanh, tạo giải pháp mẫu, hỗ trợ bán hàng và cung cấp dịch vụ chuyển đổi số cho doanh nghiệp.

Mục tiêu ban đầu là giúp một người có thể vận hành công việc của một agency thiết kế website, sau đó mở rộng thành hệ sinh thái dịch vụ doanh nghiệp.

# 1. Product Vision – Tầm nhìn sản phẩm

Xây dựng một hệ thống AI có khả năng tự động tìm kiếm doanh nghiệp, phân tích tình trạng chuyển đổi số, phát hiện cơ hội kinh doanh, tạo website mẫu chất lượng cao và hỗ trợ toàn bộ quy trình bán hàng.

**Nguyên tắc vận hành: AI chuẩn bị cơ hội kinh doanh, con người xây dựng quan hệ và chốt hợp đồng.**

Trong tương lai, hệ thống không chỉ bán website mà còn có thể bán chatbot, CRM, marketing, phần mềm quản lý, hỗ trợ kế toán và thuế thông qua đối tác.

# 2. Business Workflow – Luồng nghiệp vụ tổng thể

| # | Bước | Mô tả | Thực hiện |
|---|------|-------|-----------|
| 1 | **Business Discovery** | Quét và tìm kiếm doanh nghiệp đang hoạt động | AI |
| 2 | **Business Intelligence** | Phân tích hoạt động, quy mô và tiềm năng doanh nghiệp | AI |
| 3 | **Website Discovery** | Xác minh doanh nghiệp đã có website hay chưa | AI |
| 4 | **Website Audit** | Phân tích UI/UX, kỹ thuật, nội dung và chức năng | AI |
| 5 | **Opportunity Scoring** | Đánh giá khả năng mua và mức độ ưu tiên | AI |
| 6 | **Proposal & Estimation** | Đề xuất giải pháp, chức năng, giá bán và công số | AI |
| 7 | **Founder Approval** | Bạn duyệt đề xuất trước khi tạo mẫu | **Human** |
| 8 | **AI Design Studio** | Tạo website mẫu cao cấp, cá nhân hóa | AI |
| 9 | **Quality Assurance** | Kiểm tra giao diện, chức năng, hiệu năng | AI |
| 10 | **Vercel Deployment** | Triển khai website mẫu và tạo URL | AI |
| 11 | **Contact Intelligence** | Xác minh kênh liên hệ và đề xuất cách tiếp cận | AI |
| 12 | **Sales CRM & Follow-up** | Bạn liên hệ, ghi nhận kết quả; AI nhắc lịch | **Human** |
| 13 | **Delivery & Customer Portal** | Hoàn thiện website, bàn giao trang quản trị | AI + Human |
| 14 | **Cross-selling Engine** | Phát hiện cơ hội bán thêm dịch vụ | AI |

# 3. Functional Requirements – Yêu cầu chức năng

## 3.1. Business Discovery & Verification

Hệ thống cho phép cấu hình chiến dịch tìm kiếm doanh nghiệp.

| Hạng mục        | Yêu cầu                                                       |
| --------------- | ------------------------------------------------------------- |
| Quốc gia        | Việt Nam, Nhật Bản, mở rộng sau                               |
| Khu vực         | Tỉnh, thành phố, quận, huyện                                  |
| Ngành nghề      | Spa, mỹ phẩm, nhà hàng, nội thất...                           |
| Nguồn dữ liệu   | Google Places, Search API, danh bạ, nguồn công khai được phép |
| Lịch quét       | Thủ công hoặc định kỳ                                         |
| Số lượng        | Cấu hình theo chiến dịch                                      |
| Chống trùng lặp | Tên, địa chỉ, domain, điện thoại, Place ID                    |
| Lịch sử         | Lưu thời điểm quét và thay đổi                                |
| Chi phí         | Giới hạn ngân sách API mỗi ngày                               |

### Đánh giá doanh nghiệp còn hoạt động

Không chỉ kiểm tra doanh nghiệp có xuất hiện trên Google Maps hay không.

| Yếu tố               | Nội dung đánh giá                       |
| -------------------- | --------------------------------------- |
| Business Status      | Đang hoạt động, đóng cửa, chưa xác minh |
| Review Recency       | Có đánh giá gần đây không               |
| Review Frequency     | Tần suất đánh giá mới                   |
| Social Activity      | Tần suất cập nhật mạng xã hội           |
| Business Expansion   | Có nhiều chi nhánh, mở rộng hoạt động   |
| Product Activity     | Có sản phẩm, dịch vụ mới                |
| Contact Availability | Có kênh liên hệ hợp lệ                  |
| Evidence             | URL, thời điểm và bằng chứng đánh giá   |

AI không được kết luận doanh nghiệp đã ngừng hoạt động chỉ vì không có bài đăng mới.

## 3.2. Website Discovery & Audit

Hệ thống cần phân loại website theo các trạng thái:

| Trạng thái  | Ý nghĩa                                |
| ----------- | -------------------------------------- |
| NOT_FOUND   | Chưa tìm thấy website chính thức       |
| ACTIVE      | Website hoạt động bình thường          |
| OUTDATED    | Website có dấu hiệu lỗi thời           |
| BROKEN      | Website có lỗi truy cập hoặc chức năng |
| SOCIAL_ONLY | Chỉ tìm thấy mạng xã hội               |
| UNVERIFIED  | Chưa đủ thông tin để kết luận          |

Nếu đã có website, hệ thống sử dụng Playwright, Lighthouse và AI Vision để đánh giá.

### Các yếu tố đánh giá website

| Nhóm đánh giá           | Điểm tối đa |
| ----------------------- | ----------- |
| Visual Design           | 20          |
| Branding                | 10          |
| Mobile Experience       | 15          |
| Performance             | 15          |
| UX & Navigation         | 10          |
| Conversion Optimization | 15          |
| SEO                     | 10          |
| Technical Quality       | 5           |
| **Tổng**                | **100**     |

### Ví dụ kết quả phân tích — Website Audit Report (ví dụ minh họa)

**Maison Beauty Spa — 38/100 — Nên thiết kế lại**

| Hạng mục | Điểm |
|---|---|
| Visual Design | 30% |
| Branding | 45% |
| Mobile Experience | 40% |
| Performance | 55% |
| UX | 35% |
| Conversion | 20% |
| SEO | 40% |
| Technical Quality | 45% |

**Các vấn đề phát hiện:** Giao diện thiếu nhất quán, typography lỗi thời, hình ảnh chất lượng thấp, CTA đặt lịch khó tìm, mobile layout chưa tối ưu, thiếu thông tin dịch vụ và chưa có chatbot.

**Đề xuất:** Thiết kế lại website theo phong cách Luxury Editorial, bổ sung đặt lịch, catalogue dịch vụ và trang quản trị nội dung.

Mỗi vấn đề phải có bằng chứng cụ thể: screenshot, URL, vị trí lỗi, kết quả đo hoặc lý do đánh giá.

Không được chỉ trả về nhận xét chung chung như "website xấu" hoặc "giao diện lỗi thời".

## 3.3. Business Opportunity Scoring

Đây là module quan trọng nhất về mặt kinh doanh.

Website xấu không đồng nghĩa với việc doanh nghiệp sẵn sàng trả tiền. Hệ thống cần đánh giá riêng chất lượng website và tiềm năng bán hàng.

| Tiêu chí                            | Trọng số |
| ----------------------------------- | -------- |
| Mức độ hoạt động kinh doanh         | 20       |
| Quy mô và dấu hiệu khả năng chi trả | 20       |
| Nhu cầu nâng cấp website            | 20       |
| Giá trị website có thể mang lại     | 15       |
| Khả năng tiếp cận người quyết định  | 15       |
| Tiềm năng bán thêm dịch vụ          | 10       |
| **Tổng**                            | **100**  |

### Opportunity Ranking (danh sách doanh nghiệp giả định)

| Doanh nghiệp | Điểm | Ghi chú |
|---|---|---|
| Luxury Beauty Spa | 94 | 3 chi nhánh · Website lỗi thời · Hoạt động thường xuyên |
| Maison Cosmetics | 89 | Thương hiệu tốt · Chưa tìm thấy website |
| An Interior Studio | 85 | Giá trị hợp đồng cao · Portfolio yếu |
| Mộc Restaurant | 76 | Nhiều đánh giá mới · Chưa có đặt bàn online |
| Local Coffee Shop | 48 | Quy mô nhỏ · Khả năng chi trả chưa rõ |

AI cần giải thích lý do chấm điểm, độ tin cậy và những thông tin chưa xác minh được.

Giai đoạn đầu sử dụng rule-based scoring kết hợp AI. Sau khi có đủ dữ liệu khách hàng thực tế, có thể cải thiện mô hình dựa trên tỷ lệ chốt đơn.

Không được coi điểm 90/100 là xác suất mua hàng 90% khi chưa có dữ liệu kiểm chứng.

## 3.4. AI Proposal & Estimation

Với mỗi doanh nghiệp tiềm năng, AI cần tự động đề xuất:

- Loại website và phong cách thiết kế.
- Danh sách chức năng cần thiết.
- Lợi ích kinh doanh dự kiến.
- Phạm vi prototype.
- Công số thiết kế, phát triển, kiểm thử.
- Chi phí AI, hosting và dịch vụ bên thứ ba.
- Giá bán đề xuất.
- Giá tối thiểu có thể chấp nhận.
- Phí vận hành hàng tháng.
- Dịch vụ có thể bán thêm.

### AI Business Proposal #000125 (ví dụ minh họa – Maison Beauty Spa)

| Hạng mục | Giá trị |
|---|---|
| Opportunity Score | 94/100 |
| Giá bán đề xuất | 7.990.000đ |
| Chi phí hoàn thiện dự kiến | 1.500.000đ |
| Phí vận hành/tháng | 399.000đ |
| Công số hoàn thiện | 8–12 giờ |
| Thời gian bàn giao | 3–5 ngày |

**Scope đề xuất:** Homepage, giới thiệu thương hiệu, catalogue dịch vụ, bảng giá, đặt lịch, chatbot và CMS quản trị.

**Design Direction:** Luxury Editorial, typography cao cấp, cinematic photography, micro-interactions và animation tinh tế.

**Upsell Opportunities:** AI Chatbot, CRM, chăm sóc khách hàng tự động, marketing.

Giá và công số là giả định minh họa, Founder cần xác nhận trước khi sử dụng để báo giá.

# 4. AI Design Studio – Yêu cầu website phải WOW

Tôi sẽ coi chất lượng thiết kế là một module nghiệp vụ độc lập, không phải yêu cầu phụ của Website Generator.

Bạn không muốn những website mà khách nhìn vào là biết ngay AI tạo ra.

## 4.1. Design Direction

| Phong cách | Mô tả | Tham khảo |
|---|---|---|
| **Luxury Editorial Design** | Typography có cá tính, hình ảnh cao cấp, bố cục tạp chí, khoảng trắng có chủ đích. | [Nêô Sephiri – Awwwards Honorable Mention](https://www.awwwards.com/sites/neo-sephiri) |
| **Immersive 3D Product Experience** | Sản phẩm 3D tương tác, hiệu ứng ánh sáng, chuyển động theo thao tác người dùng. | [AVAU — Immersive 3D Web Experience | Pixelismo](https://www.pixelismo.it/avau.html) |
| **Cinematic Experience** | Hình ảnh toàn màn hình, kể câu chuyện thương hiệu, chuyển cảnh tinh tế. | [Fleura Web Lab](https://fleuraweblab.com/) |
| **Architectural & Minimalist Design** | Bố cục bất đối xứng, hình ảnh dự án lớn, thiết kế tối giản nhưng có bản sắc. | [MarmolRadziner — K-K](https://www.kevinkempis.studio/marmolradziner) |

## 4.2. Anti-AI Design Rules

Đưa những nguyên tắc này vào Constitution và tiêu chuẩn thiết kế của dự án.

| Không nên mặc định sử dụng     | Yêu cầu thay thế                                 |
| ------------------------------ | ------------------------------------------------ |
| Gradient tím xanh phổ biến     | Bảng màu riêng của thương hiệu                   |
| Card bo tròn hàng loạt         | Bố cục có chủ đích                               |
| Hero section giống nhau        | Art direction riêng từng khách                   |
| Hình ảnh stock chung chung     | Hình ảnh thương hiệu hoặc hình ảnh được cấp phép |
| Nội dung AI sáo rỗng           | Nội dung cụ thể theo doanh nghiệp                |
| Animation ở mọi nơi            | Animation có mục đích                            |
| 3D chỉ để trang trí            | 3D phục vụ trải nghiệm sản phẩm                  |
| Website chỉ đẹp trên PC        | Mobile-first                                     |
| Giao diện giống dashboard SaaS | Thiết kế phù hợp ngành nghề                      |

## 4.3. Công nghệ và Skills cho Claude

Anthropic có hướng dẫn chính thức về Agent Skills và ví dụ `frontend-design` để tạo giao diện có bản sắc, chất lượng production (nguồn: resources.anthropic.com).

Tôi đề xuất Claude nghiên cứu, đánh giá và lựa chọn các công cụ sau:

| Công cụ                      | Mục đích                             |
| ---------------------------- | ------------------------------------ |
| Claude Frontend Design Skill | Art direction và thiết kế frontend   |
| UI/UX Design Skills          | Design system, typography, màu sắc   |
| Playwright                   | Browser testing, screenshot          |
| Lighthouse                   | Performance, SEO, accessibility      |
| Three.js                     | Đồ họa 3D                            |
| React Three Fiber            | Tích hợp 3D với React                |
| GSAP                         | Animation, scroll experience         |
| Motion                       | Micro-interactions                   |
| Spline                       | Trải nghiệm 3D khi phù hợp           |
| Next.js                      | Website framework                    |
| Tailwind CSS                 | Styling                              |
| Vercel                       | Preview và production deployment     |
| Payload CMS                  | Ứng viên cho trang quản trị nội dung |

Không nên bắt buộc dùng tất cả công nghệ trên mọi website. Claude cần nghiên cứu phiên bản hiện hành, giấy phép, chi phí, bảo mật và khả năng tương thích trước khi lựa chọn.

## 4.4. Design Quality Gate

Website phải vượt qua Quality Gate trước khi gửi khách.

### Website Release Checklist (0/12)

- [ ] **Brand identity** — Có bản sắc thương hiệu riêng
- [ ] **Visual quality** — Đạt chất lượng thiết kế cao cấp
- [ ] **Originality** — Không mang phong cách AI template đại trà
- [ ] **Responsive** — Hoạt động tốt trên desktop, tablet, mobile
- [ ] **Animation** — Mượt mà, không ảnh hưởng trải nghiệm
- [ ] **3D experience** — Có giá trị thực tế nếu sử dụng 3D
- [ ] **Performance** — Đạt ngân sách hiệu năng đã định
- [ ] **Accessibility** — Đáp ứng các tiêu chí accessibility đã chọn
- [ ] **Content accuracy** — Không bịa đặt thông tin doanh nghiệp
- [ ] **Functionality** — Các luồng demo hoạt động đúng
- [ ] **CMS readiness** — Nội dung có thể chỉnh sửa qua CMS khi bàn giao
- [ ] **Founder review** — Được Founder xác nhận trước khi gửi khách

# 5. Customer CMS – Trang quản trị dành cho khách hàng

Website đẹp nhưng khách hàng phải tự cập nhật được nội dung mà không cần biết lập trình.

Tham khảo: [Page Editor (UVE) | dotCMS Dev Site](https://dev.dotcms.com/docs/universal-visual-editor)

Trang quản trị cần hỗ trợ:

| Chức năng          | Yêu cầu                              |
| ------------------ | ------------------------------------ |
| Content Management | Chỉnh sửa tiêu đề, mô tả, nội dung   |
| Media Library      | Upload, thay đổi hình ảnh, video     |
| Product Management | Quản lý sản phẩm                     |
| Service Management | Quản lý dịch vụ, bảng giá            |
| Visual Editor      | Chỉnh sửa các section trực quan      |
| Theme Settings     | Thay đổi màu sắc, logo, font         |
| SEO Settings       | Title, description, metadata         |
| Preview            | Xem trước khi xuất bản               |
| Publish            | Xuất bản thay đổi                    |
| Revision History   | Lịch sử và khôi phục nội dung        |
| Booking Management | Quản lý đặt lịch nếu có              |
| User Management    | Quản lý tài khoản và quyền           |
| Analytics          | Theo dõi lượt truy cập và chuyển đổi |

Khách hàng được chỉnh sửa nội dung và các thiết lập cho phép, nhưng không dễ dàng làm hỏng bố cục đã được thiết kế.

Giai đoạn MVP có thể sử dụng CMS hiện có thay vì tự phát triển một hệ thống tương tự WordPress.

# 6. Contact Intelligence & Sales CRM

## 6.1. AI tìm kiếm kênh liên hệ

AI cần xác định các kênh liên hệ công khai phù hợp với mục đích kinh doanh.

| Thông tin           | Yêu cầu                            |
| ------------------- | ---------------------------------- |
| Business Phone      | Số điện thoại doanh nghiệp         |
| Business Email      | Email công khai                    |
| Facebook            | Fanpage chính thức                 |
| Zalo                | Kênh liên hệ doanh nghiệp          |
| Contact Form        | Form trên website                  |
| Decision Maker      | Người quyết định nếu xác minh được |
| Source              | Nguồn thông tin                    |
| Confidence          | Độ tin cậy                         |
| Recommended Channel | Kênh đề xuất                       |
| Sales Script        | Nội dung tiếp cận đề xuất          |

Không suy đoán thông tin cá nhân hoặc coi số điện thoại cửa hàng là số của chủ doanh nghiệp.

## 6.2. Sales Pipeline (Kanban Board – dữ liệu minh họa)

| Cột | Số lượng | Ví dụ |
|---|---|---|
| New Lead | 12 | Maison Spa, Luna Cosmetics, An Interior |
| Qualified | 8 | Mộc Restaurant, Beauty House |
| Demo Ready | 5 | Lotus Spa, Premium Skin |
| Contacted | 4 | Maison Home, Bloom Beauty |
| Negotiation | 2 | Luxury Spa |
| Won | 1 | An Studio |
| Lost | 2 | Coffee House |

Bạn có thể ghi lại:

- Ngày và giờ liên hệ.
- Kênh liên hệ.
- Đã gặp đúng chủ doanh nghiệp hay chưa.
- Nội dung trao đổi.
- Phản hồi của khách hàng.
- Ngân sách dự kiến.
- Yêu cầu chỉnh sửa website mẫu.
- Thời điểm cần liên hệ lại.
- Giá đã báo.
- Kết quả chốt đơn.
- Lý do không chốt được.

AI sẽ phân tích dữ liệu này để cải thiện các đề xuất sau.

## 6.3. Follow-up Reminder

Hệ thống tự động nhắc bạn khi đến thời điểm liên hệ lại đã được xác định.

### Today's Sales Tasks (ví dụ)

| Giờ | Doanh nghiệp | Công việc |
|---|---|---|
| 09:00 | Maison Spa | Gọi điện trao đổi về website demo |
| 10:30 | Luna Cosmetics | Xác nhận ngân sách thiết kế |
| 14:00 | An Interior | Follow-up báo giá đã gửi |
| 16:00 | Lotus Beauty | Trao đổi yêu cầu chỉnh sửa prototype |

MVP chỉ cần AI đề xuất nội dung, kênh liên hệ và nhắc lịch. Bạn trực tiếp gửi tin nhắn và gọi điện.

Giai đoạn sau mới tích hợp AI Outreach, có kiểm soát sự đồng ý, tần suất gửi, từ chối nhận quảng cáo và quy định từng kênh.

# 7. Dashboard quản trị kinh doanh

## Business Growth Dashboard (dữ liệu minh họa)

| Chỉ số | Giá trị |
|---|---|
| Doanh nghiệp đã quét | 12.450 |
| Doanh nghiệp tiềm năng | 1.280 |
| Website demo đã tạo | 240 |
| Đã liên hệ | 185 |
| Đang đàm phán | 18 |
| Đã chốt đơn | 12 |
| Doanh thu tháng | 85,2 triệu |
| Doanh thu định kỳ | 6,8 triệu |

**Sales Funnel:** Qualified Leads 1280 → Prototype 240 → Contacted 185 → Negotiation 18 → Won 12

**Chi phí và hiệu quả kinh doanh:** Chi phí AI/API 4,2 triệu · Tỷ lệ chốt / đã liên hệ 6,49%

Dashboard cần phân tích thêm tỷ lệ tiếp cận đúng chủ doanh nghiệp, tỷ lệ phản hồi, chi phí tạo demo, chi phí thu hút khách hàng (CAC), lợi nhuận từng hợp đồng và ngành nghề có tỷ lệ chốt đơn tốt nhất.

# 8. System Architecture – Kiến trúc hệ thống

```
┌──────────────────────────────────────────┐
│ Founder Dashboard  (Next.js · TypeScript)│
└────────────────────┬─────────────────────┘
                     │
┌────────────────────▼─────────────────────┐
│ Backend API & Workflow Orchestrator      │
│ (FastAPI · Python)                       │
│  - Business Discovery  - Website Scanner │
│  - AI Intelligence     - Proposal Engine │
│  - Design Generator    - QA & Deployment │
│  - Sales CRM           - Reminder Service│
└───────┬──────────────┬──────────────┬────┘
        │              │              │
   PostgreSQL      Job Queue       Storage

External Services: Business Data APIs · AI Model APIs · Vercel Deployment · Customer CMS
```

### Kiến trúc đề xuất

| Thành phần         | Công nghệ ứng viên                     |
| ------------------ | -------------------------------------- |
| Architecture       | Modular Monolith                       |
| Frontend           | Next.js, TypeScript                    |
| Backend            | Python, FastAPI                        |
| Database           | PostgreSQL                             |
| Background Jobs    | Procrastinate                          |
| Browser Automation | Playwright                             |
| Website Audit      | Lighthouse                             |
| Object Storage     | S3-compatible                          |
| AI Provider        | Claude, OpenAI hoặc provider khác      |
| Website Rendering  | Next.js                                |
| CMS                | Payload CMS hoặc giải pháp tương đương |
| Deployment         | Vercel                                 |
| CI/CD              | GitHub Actions                         |
| Testing            | Pytest, Vitest, Playwright             |

Claude Code là công cụ phát triển dự án. Khi sản phẩm vận hành, các tác vụ AI tự động cần được thực hiện thông qua API hoặc agent runtime phù hợp, không phụ thuộc vào một phiên Claude Code đang mở.

# 9. Feature Roadmap theo Spec-Kit

Không nên đưa toàn bộ yêu cầu vào một feature duy nhất.

| ID  | Feature                              | Priority |
| --- | ------------------------------------ | -------- |
| 001 | Project Foundation & Admin           | P0       |
| 002 | Business Discovery & Campaign        | P0       |
| 003 | Business Verification & Enrichment   | P0       |
| 004 | Website Discovery & Audit            | P0       |
| 005 | Opportunity Scoring                  | P0       |
| 006 | AI Proposal & Estimation             | P0       |
| 007 | AI Design Studio & Design System     | P0       |
| 008 | Personalized Website Generator       | P0       |
| 009 | Website QA & Vercel Deployment       | P0       |
| 010 | Contact Intelligence                 | P0       |
| 011 | Sales CRM & Follow-up Reminder       | P0       |
| 012 | Customer CMS & Website Delivery      | P1       |
| 013 | Business Analytics & Cost Management | P1       |
| 014 | AI Outreach Automation               | P2       |
| 015 | Quotation & Contract Management      | P2       |
| 016 | Cross-selling Recommendation         | P2       |
| 017 | Customer Service Marketplace         | P3       |
| 018 | Multi-user & Agency SaaS             | P3       |

P0 là phạm vi MVP. Tuy nhiên, nên triển khai theo các lát cắt nghiệp vụ hoàn chỉnh để có thể bán hàng sớm, không cần đợi toàn bộ P0 hoàn thành.

# 10. Áp dụng AIDD như thế nào?

Tôi đề xuất quy trình gồm sáu Quality Gate.

1. **G0 – Product Discovery**
   Product Vision, Business Model, Personas, Business Workflow, MVP Scope, Assumptions.
   → Founder xác nhận định hướng sản phẩm.
2. **G1 – Requirements**
   Constitution, PRD, User Stories, Functional Requirements, Non-functional Requirements, Acceptance Criteria.
   → Không còn yêu cầu quan trọng chưa rõ.
3. **G2 – Design**
   Architecture, Data Model, API Contracts, UI/UX, Security, Cost Model, ADR.
   → Founder xác nhận các quyết định kỹ thuật quan trọng.
4. **G3 – Implementation Readiness**
   Task Breakdown, Dependency Analysis, Test Plan, Requirements Traceability.
   → Không còn conflict hoặc blocker nghiêm trọng.
5. **G4 – Implementation & Verification**
   Claude triển khai, unit test, integration test, E2E test, code review và security review.
   → Mỗi yêu cầu có bằng chứng kiểm thử.
6. **G5 – Release & Business Validation**
   UAT, deployment, monitoring, rollback, chi phí thực tế và KPI kinh doanh.
   → Founder quyết định Go/No-Go.

Spec-Kit hiện hỗ trợ quy trình đặc tả, lập kế hoạch, chia task, triển khai và kiểm tra mức độ hoàn thiện. Bạn có thể bổ sung Clarify, Checklist và Analyze làm các cổng kiểm soát chất lượng (nguồn: Spec Kit Documentation – github.github.com).

# 11. Cấu trúc repository đề xuất

```
ai-business-growth/
├── CLAUDE.md
├── README.md
├── .claude/
│   ├── agents/
│   ├── skills/
│   └── rules/
├── .specify/
│   ├── memory/
│   │   └── constitution.md
│   └── templates/
├── docs/
│   ├── product/
│   │   ├── vision.md
│   │   ├── business-model.md
│   │   ├── prd.md
│   │   ├── personas.md
│   │   ├── business-workflow.md
│   │   └── roadmap.md
│   ├── architecture/
│   ├── design-system/
│   ├── security/
│   ├── testing/
│   └── decisions/
├── specs/
│   ├── 001-foundation/
│   ├── 002-business-discovery/
│   ├── 003-business-verification/
│   └── ...
├── apps/
│   ├── dashboard/
│   ├── api/
│   ├── worker/
│   ├── website-renderer/
│   └── customer-cms/
├── packages/
│   ├── design-system/
│   ├── website-components/
│   ├── ai-prompts/
│   └── shared/
├── tests/
├── infrastructure/
└── scripts/
```

# 12. Khởi tạo dự án Claude Code + Spec-Kit

Thực hiện trong terminal:

```bash
uv tool install specify-cli

specify init ai-business-growth --integration claude

cd ai-business-growth

specify check

claude
```

Cú pháp trên dựa trên tài liệu Spec-Kit hiện hành. Nếu bạn đang sử dụng phiên bản cũ, hãy kiểm tra `specify init --help` vì tên tham số và cách gọi command có thể khác nhau.

Quy trình cho từng feature:

```
/speckit.constitution
/speckit.specify
/speckit.clarify
/speckit.plan
/speckit.checklist
/speckit.tasks
/speckit.analyze
/speckit.implement
/speckit.converge
```

Constitution chỉ cần thiết lập một lần ở cấp dự án, sau đó cập nhật khi có quyết định thay đổi nguyên tắc.

**Tuyệt đối chưa chạy implement khi Product Vision, PRD và MVP Scope chưa được xác nhận.**

# 13. Master Prompt gửi cho Claude Code

Bạn có thể copy toàn bộ prompt dưới đây vào Claude Code để bắt đầu giai đoạn Product Discovery.

> Bản master prompt đầy đủ được lưu riêng tại: [`01-master-prompt.md`](./01-master-prompt.md)

# 14. Những nguyên tắc tôi muốn bạn đặc biệt chú ý

## Không xây dựng quá lớn ngay từ đầu

Mặc dù tầm nhìn sản phẩm có 18 feature, mục tiêu đầu tiên vẫn là bán được website.

### Business Validation Roadmap

| Milestone | Mục tiêu |
|---|---|
| 1 | Quét được 100 doanh nghiệp thật |
| 2 | Đánh giá chính xác 20 doanh nghiệp tiềm năng |
| 3 | Tạo được 5 website mẫu thực sự WOW |
| 4 | Triển khai demo và liên hệ đúng người quyết định |
| 5 | Có khách hàng đầu tiên thanh toán |
| 6 | Bàn giao website có CMS và phí duy trì |
| 7 | Tự động hóa quy trình tạo 10–20 đề xuất/ngày |

## Kiểm soát chi phí AI ngay từ thiết kế

Mỗi tác vụ phải lưu model sử dụng, token, chi phí API, thời gian xử lý, số lần retry và kết quả.

Không để AI tự động quét hoặc tạo hàng nghìn website mà không có ngân sách giới hạn.

## Xây dựng hệ thống có khả năng học từ hoạt động sales

Sau 100–500 lần liên hệ, dữ liệu thực tế sẽ giúp bạn trả lời những câu hỏi quan trọng:

- Ngành nào dễ chốt đơn nhất?
- Doanh nghiệp chưa có website hay đã có website cũ dễ bán hơn?
- Phong cách thiết kế nào được khách thích nhất?
- Giá bao nhiêu dễ chốt nhất?
- Kênh liên hệ nào hiệu quả nhất?
- Những khách hàng nào có khả năng mua thêm chatbot, CRM?

Đây chính là dữ liệu độc quyền giúp hệ thống ngày càng có giá trị.

Các công nghệ, trọng số chấm điểm, tên feature và kiến trúc trong bản đề xuất trên là những quyết định sơ bộ tôi đưa ra để Claude có cơ sở nghiên cứu. Chúng chưa được kiểm chứng bằng prototype hoặc dữ liệu kinh doanh thực tế, nên cần được xác nhận tại G0–G2.

**Tôi muốn bạn xây dựng một hệ thống tìm kiếm và chuyển đổi cơ hội kinh doanh bằng AI, trong đó website là sản phẩm đầu tiên, chứ không phải giới hạn cuối cùng của dự án.**
