# BIZFORGE AI – CUSTOMER MANAGEMENT, SUBSCRIPTION, CONTRACT & REVENUE MANAGEMENT

> **Trạng thái:** Lưu tạm để xem xét — CHƯA THỰC HIỆN.
> **Ngày lưu:** 2026-12-10
> **Liên quan:** Kế thừa định nghĩa Model A/B/C và MANAGED/STANDALONE của [`08-commercial-ownership-deployment-model.md`](./08-commercial-ownership-deployment-model.md) (B = Thuê, C = Mua đứt); mở rộng Pricing Engine của [`07`](./07-solution-recommendation-multi-tier-proposal.md) và [`08`](./08-commercial-ownership-deployment-model.md); mở rộng mục 10 "Quản lý vòng đời khách hàng" của `08`.
> **Cách dùng:** Mục 18 là yêu cầu dành cho Claude — phân tích ảnh hưởng bằng tiếng Việt, **chờ Founder phê duyệt** trước khi implementation.

---

## 1. Mục tiêu

Bổ sung hệ thống quản lý toàn bộ khách hàng đã chốt hợp đồng, gói dịch vụ, thanh toán, website, hạ tầng, bảo trì, gia hạn và doanh thu dài hạn.

Không chỉ tập trung vào tìm kiếm khách hàng và chốt sales mà phải quản lý toàn bộ vòng đời khách hàng sau bán hàng.

## 2. Customer Management

Khi Opportunity chuyển sang trạng thái WON, hệ thống cần hỗ trợ tạo Customer Profile từ dữ liệu Prospect hiện có.

Quản lý:

- Customer ID.
- Loại khách hàng.
- Quốc gia.
- Ngôn ngữ.
- Tiền tệ.
- Thông tin doanh nghiệp hoặc cá nhân.
- Người liên hệ.
- Người quyết định.
- Lịch sử sales.
- Hợp đồng.
- Website sở hữu.
- Gói dịch vụ.
- Thanh toán.
- Hạ tầng.
- Bảo trì.
- Yêu cầu hỗ trợ.
- Gia hạn.
- Cơ hội bán thêm.
- Doanh thu.
- Chi phí.
- Lợi nhuận.

Một khách hàng có thể có nhiều website, hợp đồng và gói dịch vụ.

## 3. Product & Package Management

Xây dựng chức năng quản lý danh mục sản phẩm và gói dịch vụ.

Hỗ trợ:

- Starter.
- Premium Design.
- Creative Motion.
- Selective 3D.
- Immersive 3D.
- Hosting.
- Maintenance.
- CMS.
- AI Chatbot.
- CRM.
- Booking.
- SEO.
- GEO.
- Marketing.
- Các dịch vụ đối tác.

Cho phép Founder tạo, sửa, kích hoạt, ngừng bán và quản lý phiên bản gói dịch vụ.

Không hard-code bảng giá.

Hợp đồng đã ký phải lưu snapshot của giá và quyền lợi tại thời điểm ký. Thay đổi bảng giá không được tự động thay đổi hợp đồng hiện tại.

## 4. Commercial Model

Hỗ trợ ba mô hình:

- **Model A:** Khách mua website và thuê BizForge vận hành.
- **Model B:** Khách thuê quyền sử dụng website, bao gồm hosting và bảo trì.
- **Model C:** Khách mua đứt website và tự quản lý hạ tầng.

Model A và B sử dụng chung Managed Deployment.

Model C sử dụng Standalone Deployment.

Mô hình thương mại, cấp độ thiết kế và thời hạn dịch vụ là các thuộc tính độc lập.

## 5. Contract Duration

Hỗ trợ thời hạn dịch vụ:

- Hàng tháng.
- 1 năm.
- 2 năm.
- 3 năm.
- 5 năm.
- Thời hạn tùy chỉnh.
- Mua đứt.

Cho phép cấu hình chính sách giảm giá theo thời hạn.

Ví dụ:

| Thời hạn | Giảm giá |
|---|---|
| 1 năm | 0% |
| 2 năm | 5% |
| 3 năm | 10% |
| 5 năm | 15% |

Đây là cấu hình đề xuất, không phải giá cố định.

Mặc định chỉ áp dụng ưu đãi nhiều năm cho phí vận hành hoặc phí thuê bao. Không tự động giảm phí thiết kế một lần.

Cho phép Founder thay đổi chính sách khi cần.

## 6. Pricing Engine

Tính toán:

- Phí thiết kế một lần.
- Phí khởi tạo.
- Phí vận hành hàng năm.
- Phí thuê bao.
- Thời hạn hợp đồng.
- Giảm giá.
- Phí dịch vụ bổ sung.
- Thuế nếu áp dụng.
- Tổng giá trị hợp đồng.
- Số tiền đặt cọc.
- Số tiền còn phải thanh toán.
- Phí gia hạn.
- Chi phí sản xuất.
- Chi phí vận hành trong toàn bộ thời hạn.
- Chi phí hỗ trợ.
- Chi phí hạ tầng.
- Chi phí dự phòng.
- Lợi nhuận dự kiến.
- Biên lợi nhuận.
- Thời gian hòa vốn.

Hỗ trợ VND và JPY.

Cảnh báo nếu giá bán không đủ bù chi phí sản xuất và nghĩa vụ vận hành trong toàn bộ thời hạn hợp đồng.

## 7. Contract Management

Quản lý:

- Contract ID.
- Customer ID.
- Website ID.
- Commercial Model.
- Deployment Model.
- Design Level.
- Danh sách dịch vụ.
- Phiên bản gói dịch vụ.
- Phạm vi công việc.
- Quyền sở hữu website.
- Quyền nhận mã nguồn.
- Trách nhiệm hạ tầng.
- Điều khoản thanh toán.
- Ngày ký.
- Ngày bắt đầu dịch vụ.
- Ngày hết hạn.
- Điều khoản gia hạn.
- SLA.
- Bảo hành.
- Điều kiện chấm dứt.
- Chính sách hoàn tiền.
- Điều kiện bàn giao dữ liệu.
- File hợp đồng.
- Lịch sử thay đổi.

Ngày bắt đầu dịch vụ cần được xác định theo điều khoản hợp đồng, không mặc định bằng ngày đặt cọc.

## 8. Subscription Management

Mỗi khách hàng có thể đăng ký nhiều Subscription độc lập.

Ví dụ:

- Website Hosting: 5 năm.
- AI Chatbot: 1 năm.
- CRM: 3 năm.
- SEO/GEO: Hàng tháng.

Mỗi Subscription cần có:

- Subscription ID.
- Customer ID.
- Website ID nếu áp dụng.
- Product ID.
- Package Version.
- Billing Cycle.
- Contract Duration.
- Start Date.
- Expiration Date.
- Renewal Price.
- Resource Limits.
- Service Status.
- Renewal Status.
- Payment Status.

Hỗ trợ nâng cấp, hạ cấp, gia hạn, tạm ngừng, khôi phục và chấm dứt dịch vụ.

## 9. Payment Management

Quản lý:

- Báo giá.
- Đặt cọc.
- Thanh toán một lần.
- Thanh toán nhiều đợt.
- Thanh toán trước nhiều năm.
- Thanh toán định kỳ.
- Công nợ.
- Hóa đơn hoặc chứng từ liên quan.
- Lịch sử giao dịch.
- Phương thức thanh toán.
- Hoàn tiền.
- Điều chỉnh giá.
- Chiết khấu.

Trong MVP, Founder có thể ghi nhận thanh toán thủ công.

Chưa cần tích hợp Payment Gateway nếu chưa có nhu cầu thực tế.

## 10. Revenue & Financial Management

Phân biệt rõ:

- Giá trị hợp đồng.
- Tiền thực tế đã thu.
- Công nợ.
- Doanh thu thiết kế một lần.
- Doanh thu định kỳ.
- Phí dịch vụ nhận trước.
- Doanh thu phân bổ theo kỳ.
- Nghĩa vụ cung cấp dịch vụ còn lại.
- Chi phí vận hành tương lai.
- Chi phí thực tế.
- Lãi đóng góp.
- MRR.
- ARR.
- Giá trị gia hạn dự kiến.

Không ghi nhận toàn bộ tiền trả trước nhiều năm là lợi nhuận ngay lập tức.

Đối với hợp đồng 3–5 năm, cần dự phòng chi phí hạ tầng, bảo mật, bảo trì, hỗ trợ và biến động giá nhà cung cấp.

Nghiên cứu quy định kế toán và thuế phù hợp trước khi xây dựng chức năng ghi nhận doanh thu chính thức.

## 11. Customer Website Management

Quản lý tập trung:

- Website URL.
- Prototype URL.
- Production URL.
- Tên miền.
- Hosting Provider.
- Deployment Environment.
- CMS.
- Database.
- SSL.
- CDN.
- Storage.
- Backup.
- Monitoring.
- Resource Usage.
- Infrastructure Cost.
- Website Status.
- Maintenance History.
- Security Status.

Một khách hàng có thể sở hữu nhiều website.

## 12. Renewal Management

Hỗ trợ nhắc gia hạn trước:

- 90 ngày.
- 60 ngày.
- 30 ngày.
- 15 ngày.
- 7 ngày.
- Ngày hết hạn.

AI cần đề xuất:

- Khách hàng cần liên hệ.
- Gói gia hạn phù hợp.
- Giá gia hạn.
- Dịch vụ có thể bán thêm.
- Nội dung trao đổi.
- Rủi ro khách không gia hạn.

Không tự động ngừng website hoặc xóa dữ liệu khi chưa đáp ứng điều kiện hợp đồng và quy trình phê duyệt.

## 13. Customer Support & Maintenance

Quản lý:

- Support Ticket.
- Incident.
- Maintenance Request.
- Change Request.
- Bug Report.
- Feature Request.
- SLA.
- Thời gian xử lý.
- Công số thực tế.
- Chi phí hỗ trợ.
- Lịch sử cập nhật.
- Phản hồi khách hàng.

Phân biệt bảo trì nằm trong gói và công việc phát sinh cần báo giá riêng.

## 14. Customer Dashboard

Xây dựng dashboard nội bộ cho Founder.

Hiển thị:

- Tổng khách hàng.
- Khách hàng đã chốt.
- Website đang vận hành.
- Khách hàng mua đứt.
- Khách hàng thuê website.
- Khách hàng theo gói 1–2–3–5 năm.
- Hợp đồng đang hiệu lực.
- Hợp đồng sắp hết hạn.
- Công nợ.
- Tiền đã thu.
- Doanh thu định kỳ.
- Chi phí hạ tầng.
- Lợi nhuận.
- Tỷ lệ gia hạn.
- Tỷ lệ khách rời bỏ.
- Cơ hội bán thêm.
- Dự báo dòng tiền 1–5 năm.

Hỗ trợ filter theo quốc gia, ngành nghề, loại khách hàng, cấp độ thiết kế, mô hình thương mại và thời hạn hợp đồng.

## 15. Customer Portal

Trong giai đoạn phù hợp, khách hàng có thể đăng nhập để:

- Xem website đang sở hữu.
- Truy cập CMS.
- Xem gói dịch vụ.
- Xem thời hạn hợp đồng.
- Xem lịch sử thanh toán.
- Xem hóa đơn.
- Gửi yêu cầu hỗ trợ.
- Yêu cầu gia hạn.
- Nâng cấp gói.
- Đăng ký dịch vụ bổ sung.
- Xem báo cáo website.
- Xem báo cáo SEO/GEO.
- Xuất dữ liệu theo quyền được cấp.

Phân biệt Customer Portal với Customer CMS và Founder Admin.

## 16. Data Model

Nghiên cứu các entity:

- Prospect.
- Opportunity.
- Customer.
- Contact.
- Website.
- Product.
- Package.
- PackageVersion.
- PricingPolicy.
- Quotation.
- Contract.
- ContractItem.
- Subscription.
- Payment.
- InvoiceReference.
- InfrastructureResource.
- MaintenanceRecord.
- SupportTicket.
- Renewal.
- RevenueRecord.
- CostRecord.
- UpsellOpportunity.

Đảm bảo traceability từ Prospect đến Opportunity, Customer, Contract, Website, Subscription, Payment và Renewal.

Không tạo entity trùng lặp nếu repository đã có mô hình phù hợp.

## 17. MVP Scope

**Ưu tiên:**

- Quản lý khách hàng đã chốt.
- Quản lý website.
- Quản lý gói dịch vụ.
- Cấu hình thời hạn 1–2–3–5 năm.
- Pricing Engine.
- Quản lý hợp đồng.
- Ghi nhận thanh toán thủ công.
- Quản lý ngày hết hạn.
- Nhắc gia hạn.
- Dashboard doanh thu và chi phí cơ bản.

**Để giai đoạn sau:**

- Payment Gateway.
- Automated Billing.
- Customer Portal nâng cao.
- Tự động gia hạn.
- Automated Hosting Provisioning.
- Kế toán chuyên sâu.
- AI Customer Success Agent.

## 18. AIDD & Spec-Kit

Kiểm tra repository, Constitution, PRD, Feature Catalog, Sales CRM, Proposal Engine, Pricing Engine, Customer CMS, Hosting Management và Data Model hiện tại.

Phân tích ảnh hưởng, yêu cầu trùng lặp, dependency, rủi ro, chi phí và công số.

Đề xuất kiến trúc đơn giản, có khả năng mở rộng.

Cập nhật Roadmap, Requirements Traceability, Risk Register và Decision Log theo quy trình AIDD.

Cung cấp báo cáo bằng tiếng Việt và chờ Founder phê duyệt trước khi implementation.
