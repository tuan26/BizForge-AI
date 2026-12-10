# BIZFORGE AI – AI SOLUTION RECOMMENDATION & MULTI-TIER PROPOSAL ENGINE

> **Trạng thái:** Lưu tạm để xem xét — CHƯA THỰC HIỆN.
> **Ngày lưu:** 2026-12-10
> **Liên quan:** Mở rộng Opportunity Scoring (mục 3.3) và Proposal & Estimation (mục 3.4) của [`00-project-proposal-draft.md`](./00-project-proposal-draft.md); mục 7, 10, 11 của [`03-expanded-vision-and-requirements.md`](./03-expanded-vision-and-requirements.md); sử dụng 4 cấp độ thiết kế của [`06-performance-first-creative-design.md`](./06-performance-first-creative-design.md).
> **Cách dùng:** Mục 10 là yêu cầu dành cho Claude — phân tích ảnh hưởng bằng tiếng Việt, **chờ Founder phê duyệt** trước khi implementation.

---

## 1. Mục tiêu

Bổ sung khả năng tự động phân tích và đề xuất giải pháp website phù hợp với từng doanh nghiệp, cá nhân, creator và người nổi tiếng.

AI không chỉ xác định khách hàng có nhu cầu website hay không mà còn phải xác định:

- Loại website phù hợp.
- Cấp độ thiết kế phù hợp.
- Chức năng cần thiết.
- Công nghệ phù hợp.
- Giá trị kinh doanh dự kiến.
- Khoảng ngân sách phù hợp.
- Công số thực hiện.
- Chi phí sản xuất.
- Chi phí vận hành.
- Giá bán đề xuất.
- Lợi nhuận dự kiến.
- Cơ hội bán thêm dịch vụ.

## 2. Phân tích khách hàng

AI cần phân tích các yếu tố:

- Ngành nghề.
- Quy mô doanh nghiệp.
- Mức độ hoạt động.
- Giá trị sản phẩm và dịch vụ.
- Định vị thương hiệu.
- Đối tượng khách hàng.
- Hoạt động marketing.
- Website hiện tại.
- Đối thủ cạnh tranh.
- Nhu cầu kinh doanh.
- Tài nguyên hình ảnh, video và 3D hiện có.
- Quốc gia và ngôn ngữ.
- Dấu hiệu khả năng chi trả.
- Tiềm năng khai thác website.

Phân biệt dữ liệu đã xác minh, nhận định AI và giả định.

Không suy đoán doanh thu hoặc khả năng tài chính khi chưa có bằng chứng.

## 3. Hệ thống đánh giá

Nghiên cứu xây dựng các nhóm điểm riêng biệt:

- Business Opportunity Score.
- Ability-to-Pay Score.
- Design Suitability Score.
- Business Value Score.
- Profitability Score.

Design Suitability Score phải đánh giá riêng từng cấp độ:

- Level 1: Premium Design.
- Level 2: Creative Motion.
- Level 3: Selective 3D.
- Level 4: Immersive 3D.

Mỗi điểm phải có lý do, bằng chứng, độ tin cậy và thông tin chưa xác minh.

Không coi điểm heuristic là xác suất chốt đơn.

## 4. Đề xuất nhiều phương án

Với mỗi khách hàng tiềm năng, AI cần có khả năng đề xuất từ 1–3 phương án phù hợp.

Ví dụ:

- Phương án A: Premium Design.
- Phương án B: Creative Motion.
- Phương án C: Interactive 3D.

Mỗi phương án cần bao gồm:

- Mục tiêu kinh doanh.
- Creative Direction.
- Brand DNA.
- Danh sách trang.
- Danh sách chức năng.
- Hiệu ứng đề xuất.
- Công nghệ sử dụng.
- Phạm vi prototype.
- Phạm vi production.
- Estimate công số.
- Chi phí AI.
- Chi phí tài nguyên.
- Chi phí phát triển.
- Chi phí hosting.
- Chi phí bảo trì.
- Giá bán đề xuất.
- Giá bán tối thiểu.
- Phí gia hạn.
- Lợi nhuận dự kiến.
- Thời gian bàn giao.
- Rủi ro.
- Giả định và phạm vi loại trừ.

AI cần đề xuất phương án tối ưu và giải thích lý do lựa chọn.

Không mặc định phương án đắt nhất là phương án tốt nhất.

## 5. Prototype Strategy

Không bắt buộc tạo nhiều website hoàn chỉnh cho cùng một khách hàng.

Nghiên cứu các phương án:

- Một prototype chính.
- Nhiều Creative Direction.
- Homepage Preview.
- Interactive Section Preview.
- So sánh Premium, Motion và 3D.
- Shared Content và Shared Assets.
- Feature Toggle cho từng cấp độ thiết kế.

Ưu tiên tái sử dụng tài nguyên để giảm chi phí tạo nhiều phương án.

Cho phép Founder lựa chọn phương án cần tạo prototype.

Chỉ phát triển các chức năng backend, CMS riêng và tài nguyên 3D phức tạp sau khi khách hàng xác nhận nhu cầu hoặc thanh toán theo thỏa thuận.

## 6. Pricing Engine

Giá bán cần được tính dựa trên:

- Giá trị kinh doanh.
- Giá thị trường.
- Quốc gia.
- Độ phức tạp thiết kế.
- Độ phức tạp chức năng.
- Công số thực hiện.
- Chi phí AI.
- Chi phí tạo tài nguyên.
- Chi phí hạ tầng.
- Chi phí bảo trì.
- Chi phí thu hút khách hàng.
- Biên lợi nhuận mục tiêu.
- Rủi ro phát sinh.

Hỗ trợ VND và JPY.

Cho phép Founder cấu hình giá, chi phí nhân công, biên lợi nhuận tối thiểu và ngân sách tạo prototype.

Không tự động cam kết giá với khách hàng.

## 7. Sales Proposal

Tạo trang đề xuất riêng cho khách hàng, bao gồm:

- Phân tích hiện trạng.
- Các vấn đề của website hiện tại.
- Cơ hội cải thiện.
- Website prototype.
- So sánh trước và sau.
- Các phương án thiết kế.
- Chức năng của từng phương án.
- Giá bán.
- Chi phí gia hạn.
- Thời gian bàn giao.
- Dịch vụ bổ sung.
- Điều kiện và phạm vi hỗ trợ.

Cho phép khách hàng xem sự khác biệt giữa Premium, Motion và 3D.

Không hiển thị chi phí nội bộ, giá tối thiểu hoặc lợi nhuận dự kiến trên trang đề xuất gửi khách.

## 8. Học từ dữ liệu Sales

Ghi nhận:

- Phương án AI đề xuất.
- Phương án Founder lựa chọn.
- Phương án khách hàng quan tâm.
- Phương án khách hàng mua.
- Giá đề xuất.
- Giá chốt thực tế.
- Lý do khách chọn hoặc từ chối.
- Công số thực tế.
- Chi phí thực tế.
- Lợi nhuận thực tế.
- Phản hồi về thiết kế.
- Tỷ lệ gia hạn.
- Dịch vụ bán thêm.

Sử dụng dữ liệu này để cải thiện Scoring, Recommendation và Pricing Engine.

## 9. Quality Gate

Trước khi tạo prototype, kiểm tra:

- Khách hàng có đủ tiềm năng không?
- Có kênh liên hệ kinh doanh phù hợp không?
- Giải pháp có mang lại giá trị không?
- Cấp độ thiết kế có phù hợp không?
- Chi phí prototype có nằm trong ngân sách không?
- Dự án có khả năng đạt biên lợi nhuận mục tiêu không?
- Có đủ tài nguyên và quyền sử dụng hình ảnh không?
- Có rủi ro kỹ thuật hoặc pháp lý không?

Founder có quyền duyệt, từ chối hoặc thay đổi phương án.

## 10. AIDD và quản lý thay đổi

Kiểm tra repository, Constitution, PRD, Website Audit, Opportunity Scoring, Proposal Engine, Website Generator và Sales CRM hiện tại.

Phân tích khả năng tái sử dụng các module đang có.

Đề xuất bổ sung:

- Solution Recommendation Engine.
- Design Suitability Scoring.
- Multi-tier Proposal.
- Dynamic Pricing Engine.
- Profitability Estimation.
- Prototype Variant Management.
- Customer Proposal Page.
- Sales Feedback Learning.

Phân tích ảnh hưởng đến Architecture, Data Model, UI/UX, chi phí và roadmap.

Phân biệt phạm vi MVP và phạm vi mở rộng.

Trong MVP, ưu tiên rule-based kết hợp AI, không xây dựng hệ thống machine learning phức tạp khi chưa có dữ liệu sales.

Cung cấp báo cáo phân tích ảnh hưởng bằng tiếng Việt và chờ Founder phê duyệt trước khi implementation.
