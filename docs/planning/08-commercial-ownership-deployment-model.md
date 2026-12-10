# BIZFORGE AI – LÀM RÕ COMMERCIAL MODEL, OWNERSHIP VÀ DEPLOYMENT MODEL

> **Trạng thái:** Lưu tạm để xem xét — CHƯA THỰC HIỆN.
> **Ngày lưu:** 2026-12-10
> **Thay thế:** Mục 11 "Mô hình kinh doanh và thanh toán" của [`03-expanded-vision-and-requirements.md`](./03-expanded-vision-and-requirements.md).
>
> ⚠️ **Lưu ý đổi tên mô hình so với tài liệu `03`:**
>
> | Mô hình | Tài liệu `03` (cũ) | Tài liệu này `08` (mới, có hiệu lực) |
> |---|---|---|
> | A | Thiết kế và vận hành trọn gói | Managed Website Purchase (giữ nguyên ý nghĩa) |
> | **B** | **Mua đứt website** | **Website-as-a-Service (thuê)** |
> | **C** | **Thuê website** | **Standalone Website Purchase (mua đứt)** |
>
> Ngoài ra, tài liệu này thêm cấp **Starter** vào trước L1–L4 (tài liệu [`06`](./06-performance-first-creative-design.md) chỉ có 4 cấp). Cần chốt tại G0.
>
> **Cách dùng:** Mục 12 là yêu cầu dành cho Claude — phân tích ảnh hưởng bằng tiếng Việt, **chờ Founder phê duyệt** trước khi implementation.

---

## 1. Mục tiêu

Làm rõ ba mô hình kinh doanh của BizForge AI để tránh nhầm lẫn giữa:

- Mô hình thương mại.
- Mô hình triển khai kỹ thuật.
- Quyền sở hữu website.
- Quyền sử dụng website.
- Trách nhiệm vận hành.
- Chính sách thanh toán.
- Chính sách bàn giao.
- Chính sách ngừng dịch vụ.

Không xây dựng ba hệ thống kỹ thuật riêng biệt cho ba mô hình kinh doanh.

## 2. Commercial Model A – Managed Website Purchase

Khách hàng mua website và thuê BizForge cung cấp dịch vụ vận hành.

### Thanh toán

- Thu phí thiết kế và phát triển website một lần.
- Giá năm đầu bao gồm chi phí vận hành 12 tháng.
- Từ năm thứ hai thu phí gia hạn vận hành hàng năm.
- Không thu lại phí thiết kế ban đầu khi gia hạn.
- Phát triển chức năng mới được estimate và báo giá riêng.

### Quyền sở hữu

- Khách hàng sở hữu website theo phạm vi hợp đồng.
- Khách hàng sở hữu tên miền.
- Khách hàng sở hữu dữ liệu và nội dung do mình cung cấp.
- Quyền nhận mã nguồn, tài nguyên và tài liệu triển khai phải được quy định rõ.
- BizForge giữ quyền sở hữu công cụ sản xuất nội bộ, Website Generator, AI Agent, framework và thư viện dùng chung thuộc sở hữu BizForge.
- Thành phần bên thứ ba tiếp tục tuân thủ giấy phép tương ứng.

### Trách nhiệm BizForge

- Thuê và thanh toán server hoặc cloud.
- Cung cấp hosting.
- Quản lý database.
- Cung cấp CMS.
- Quản lý SSL và CDN.
- Backup và restore.
- Monitoring.
- Cập nhật bảo mật.
- Bảo trì kỹ thuật.
- Xử lý sự cố theo phạm vi SLA.
- Hỗ trợ khách hàng theo gói dịch vụ.

### Khi khách không gia hạn

- Thông báo trước khi hết hạn.
- Cung cấp thời gian gia hạn theo hợp đồng.
- Ngừng dịch vụ vận hành sau thời hạn quy định.
- Hỗ trợ xuất dữ liệu.
- Hỗ trợ chuyển website sang hạ tầng khác theo quyền đã thỏa thuận.
- Không tự động xóa dữ liệu ngay khi hết hạn.
- Áp dụng chính sách lưu giữ và xóa dữ liệu đã được công bố.

## 3. Commercial Model B – Website-as-a-Service

Khách hàng thuê quyền sử dụng website thay vì mua đứt.

### Thanh toán

- Có thể miễn hoặc giảm phí khởi tạo.
- Thu phí sử dụng hàng tháng hoặc hàng năm.
- Phí thuê bao gồm quyền sử dụng website, hosting, CMS và bảo trì theo gói.
- Website phức tạp có thể yêu cầu phí khởi tạo hoặc thời hạn thuê tối thiểu.
- Phát triển chức năng ngoài phạm vi được báo giá riêng.

### Quyền sở hữu

- BizForge sở hữu mã nguồn và nền tảng website theo hợp đồng.
- Khách hàng có quyền sử dụng website trong thời gian thuê.
- Khách hàng sở hữu tên miền, dữ liệu và nội dung do mình cung cấp.
- Khách hàng không mặc định có quyền nhận mã nguồn.
- Có thể hỗ trợ chính sách mua lại website.

### Trách nhiệm BizForge

Sử dụng chung toàn bộ quy trình Managed Hosting và Operations của Model A.

Không xây dựng hệ thống hosting, CMS hoặc monitoring riêng cho Model B nếu không có lý do kỹ thuật cần thiết.

### Khi khách không gia hạn

- Thông báo trước khi hết hạn.
- Cung cấp thời gian gia hạn.
- Ngừng quyền sử dụng website sau thời hạn quy định.
- Hỗ trợ khách xuất dữ liệu.
- Hỗ trợ mua lại website nếu hợp đồng cho phép.
- Áp dụng chính sách lưu giữ và xóa dữ liệu.

## 4. Commercial Model C – Standalone Website Purchase

Khách hàng mua đứt website và tự quản lý hạ tầng.

### Thanh toán

- Thu phí thiết kế, phát triển và bàn giao một lần.
- Không bắt buộc thanh toán định kỳ cho BizForge.
- Khách hàng trực tiếp thanh toán chi phí server, domain và dịch vụ bên thứ ba.
- Bảo trì sau thời gian bảo hành được báo giá riêng.

### Bàn giao

- Mã nguồn website theo phạm vi hợp đồng.
- CMS độc lập.
- Database và dữ liệu khách hàng.
- Tài liệu triển khai.
- Tài liệu hướng dẫn sử dụng.
- Cấu hình cần thiết.
- Tài khoản quản trị.
- Danh sách dependency và giấy phép.
- Danh sách dịch vụ bên thứ ba.
- Hướng dẫn backup và restore.

Website phải có khả năng hoạt động độc lập mà không phụ thuộc bắt buộc vào BizForge Core Platform.

### Trách nhiệm

BizForge chịu trách nhiệm:

- Phát triển.
- Kiểm thử.
- Triển khai ban đầu theo hợp đồng.
- Bàn giao.
- Hướng dẫn sử dụng.
- Bảo hành lỗi trong phạm vi và thời gian đã cam kết.

Khách hàng chịu trách nhiệm:

- Thuê server.
- Thanh toán hạ tầng.
- Vận hành.
- Backup.
- Bảo mật.
- Monitoring.
- Gia hạn tên miền và dịch vụ bên thứ ba.

Các trách nhiệm này có thể thay đổi nếu khách hàng ký thêm hợp đồng bảo trì.

## 5. Deployment Model

Chỉ cần hai mô hình triển khai production.

### MANAGED

Áp dụng cho Commercial Model A và B.

- Hạ tầng do BizForge quản lý.
- Có thể sử dụng shared infrastructure hoặc dedicated infrastructure tùy nhu cầu.
- Quản lý tập trung.
- Tenant isolation.
- Backup.
- Monitoring.
- Resource metering.
- Cost allocation.
- Security management.
- Custom domain.
- Customer CMS.

### STANDALONE

Áp dụng chủ yếu cho Commercial Model C.

- Hạ tầng khách hàng.
- CMS độc lập.
- Database độc lập khi cần.
- Source code export.
- Deployment documentation.
- Không phụ thuộc bắt buộc vào BizForge Core.

Tách riêng môi trường PROTOTYPE khỏi hai mô hình production trên.

## 6. Phân loại độ phức tạp website

Cấp độ thiết kế và mô hình thương mại là hai thuộc tính độc lập.

Cấp độ thiết kế:

- Starter.
- L1 – Premium Design.
- L2 – Creative Motion.
- L3 – Selective 3D.
- L4 – Immersive 3D.

Một website L2 có thể được bán theo Model A, B hoặc C.

Không gắn cứng một cấp độ thiết kế với một mô hình kinh doanh.

## 7. Pricing Engine

AI cần tính toán riêng cho từng phương án:

- Chi phí tạo prototype.
- Chi phí thu hút khách hàng.
- Công số phát triển.
- Công số kiểm thử.
- Chi phí AI.
- Chi phí hình ảnh.
- Chi phí model 3D.
- Chi phí hosting.
- Chi phí database.
- Chi phí CMS.
- Chi phí storage và CDN.
- Chi phí bảo mật.
- Chi phí backup.
- Chi phí hỗ trợ.
- Chi phí bàn giao độc lập.
- Chi phí bảo hành.
- Biên lợi nhuận mục tiêu.
- Rủi ro không gia hạn.

Kết quả đề xuất cần bao gồm:

- Commercial Model.
- Deployment Model.
- Design Level.
- Phí khởi tạo.
- Phí thiết kế.
- Phí vận hành năm đầu.
- Tổng giá năm đầu.
- Phí gia hạn.
- Giá mua đứt.
- Chi phí phát sinh.
- Thời gian hòa vốn.
- Doanh thu dự kiến.
- Lợi nhuận dự kiến.
- Giả định.
- Phạm vi loại trừ.

Hỗ trợ VND và JPY.

Cho phép Founder cấu hình bảng giá, tỷ lệ lợi nhuận và chính sách thanh toán.

Không hard-code giá vào Website Generator.

## 8. Customer Proposal

Khi tạo đề xuất gửi khách hàng, phải giải thích rõ:

- Khách đang mua hay thuê website.
- Khách sở hữu những gì.
- Khách không sở hữu những gì.
- Ai thuê server.
- Ai thanh toán server.
- Ai chịu trách nhiệm bảo mật.
- Ai chịu trách nhiệm backup.
- Ai xử lý sự cố.
- Khách thanh toán bao nhiêu trong năm đầu.
- Từ năm thứ hai thanh toán bao nhiêu.
- Các khoản phí không bao gồm.
- Điều kiện bảo hành.
- Phạm vi bảo trì.
- Hạn mức tài nguyên.
- Điều kiện phát triển chức năng mới.
- Điều kiện ngừng dịch vụ.
- Quyền xuất dữ liệu.
- Quyền nhận mã nguồn.
- Điều kiện chuyển hosting.

Cho phép khách so sánh các phương án thương mại trên cùng một website prototype.

Không cần tạo ba prototype riêng chỉ vì có ba mô hình thanh toán.

Không hiển thị chi phí nội bộ, giá tối thiểu và lợi nhuận của BizForge trên trang đề xuất khách hàng.

## 9. SLA và trách nhiệm vận hành

Phân biệt:

- Giám sát tự động 24/7.
- Thời gian hỗ trợ của nhân sự.
- Thời gian phản hồi sự cố.
- Thời gian xử lý dự kiến.
- Mục tiêu uptime.
- Chính sách backup.
- RPO và RTO.
- Hạn mức hỗ trợ.
- Hạn mức lưu lượng.
- Hạn mức lưu trữ.
- Chi phí vượt hạn mức.

Không cam kết hỗ trợ nhân sự 24/7 hoặc uptime tuyệt đối khi chưa có năng lực đáp ứng.

## 10. Quản lý vòng đời khách hàng

Hỗ trợ:

- Báo giá.
- Hợp đồng.
- Đặt cọc.
- Thanh toán.
- Nghiệm thu.
- Bàn giao.
- Ngày bắt đầu dịch vụ.
- Ngày hết hạn.
- Gia hạn.
- Nâng cấp gói.
- Hạ cấp gói.
- Chuyển từ Model B sang Model A hoặc C nếu hợp đồng cho phép.
- Nhắc gia hạn.
- Quản lý công nợ.
- Tạm ngừng dịch vụ.
- Khôi phục dịch vụ.
- Xuất dữ liệu.
- Chuyển hosting.
- Ngừng dịch vụ.
- Bán thêm dịch vụ.

## 11. Phạm vi MVP

Đề xuất ưu tiên:

- Model A – Managed Website Purchase.
- Model C – Standalone Website Purchase.

Chuẩn bị Data Model và Pricing Engine để có thể hỗ trợ Model B trong tương lai.

Chỉ triển khai Model B khi đã xác định được chi phí sản xuất, chi phí vận hành, thời gian thu hồi vốn và rủi ro khách hàng không gia hạn.

Không xây dựng hệ thống billing hoặc hosting automation phức tạp trước khi có khách hàng thực tế.

## 12. AIDD và Spec-Kit

Kiểm tra repository và các tài liệu hiện tại.

Phân tích ảnh hưởng đến:

- Constitution.
- Product Vision.
- Business Model.
- PRD.
- Feature Catalog.
- Roadmap.
- Architecture.
- Data Model.
- Pricing Engine.
- Proposal Engine.
- Website Generator.
- Customer CMS.
- Hosting Management.
- Sales CRM.
- Security.
- Customer Lifecycle.
- Risk Register.
- Requirements Traceability.

Xác định các yêu cầu trùng lặp và mâu thuẫn.

Không tạo thêm module nếu chức năng hiện tại có thể tái sử dụng.

Cung cấp báo cáo phân tích ảnh hưởng bằng tiếng Việt, bao gồm các quyết định cần Founder xác nhận.

Dừng lại và chờ Founder phê duyệt trước khi implementation.
