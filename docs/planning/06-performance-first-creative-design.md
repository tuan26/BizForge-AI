# BIZFORGE AI – NGUYÊN TẮC PERFORMANCE-FIRST CREATIVE DESIGN

> **Trạng thái:** Lưu tạm để xem xét — CHƯA THỰC HIỆN.
> **Ngày lưu:** 2026-12-10
> **Liên quan:** Ràng buộc và điều chỉnh [`05-creative-website-engine.md`](./05-creative-website-engine.md); liên kết SEO/GEO ở [`04-seo-aeo-geo-requirements.md`](./04-seo-aeo-geo-requirements.md) và hạ tầng Static-first ở mục 12 của [`03-expanded-vision-and-requirements.md`](./03-expanded-vision-and-requirements.md).
> **Thứ tự ưu tiên:** Khi mâu thuẫn với yêu cầu hiệu ứng ở tài liệu `05`, nguyên tắc trong tài liệu này được ưu tiên (không đánh đổi khả năng sử dụng, SEO, GEO và hiệu năng để lấy hiệu ứng thị giác).
> **Cách dùng:** Cập nhật vào Constitution, PRD, Architecture, Design Quality Gate và Feature Roadmap theo quy trình AIDD — phân tích ảnh hưởng và **chờ Founder phê duyệt** trước khi implementation.

---

## 1. Nguyên tắc chung

BizForge AI cần cân bằng giữa chất lượng thiết kế cao cấp, hiệu năng, chi phí sản xuất và khả năng mở rộng.

Không mặc định sử dụng 3D, WebGL hoặc animation phức tạp cho mọi website.

## 2. Bốn cấp độ thiết kế

| Cấp độ | Tên |
|---|---|
| Level 1 | Premium Design |
| Level 2 | Creative Motion |
| Level 3 | Selective 3D |
| Level 4 | Immersive 3D |

AI phải đề xuất cấp độ phù hợp dựa trên ngành nghề, thương hiệu, mục tiêu kinh doanh, ngân sách và thiết bị người dùng.

Ưu tiên CSS, SVG, Motion và GSAP trước khi sử dụng engine 3D.

## 3. Creative Effects Registry

Xây dựng Creative Effects Registry gồm các component tái sử dụng đã được kiểm thử về hiệu năng, accessibility, bảo mật và giấy phép thương mại.

## 4. Kỹ thuật áp dụng

- Static-first Architecture.
- Code Splitting.
- Tree Shaking.
- Dynamic Import.
- Lazy Loading.
- Adaptive Rendering.
- Mobile Fallback.
- Reduced Motion.
- WebP/AVIF.
- CDN Caching.
- GLB/glTF Optimization.
- Draco/KTX2 Compression khi phù hợp.

## 5. Performance Budget

Thiết lập Performance Budget cho từng loại website.

Mục tiêu tham khảo:

| Chỉ số | Mục tiêu |
|---|---|
| Lighthouse Performance (Mobile) | ≥ 90 |
| Lighthouse SEO | ≥ 95 |
| Lighthouse Accessibility | ≥ 90 |
| LCP | ≤ 2,5 giây |
| INP | ≤ 200 ms |
| CLS | ≤ 0,1 |

Phải kiểm thử trên thiết bị và điều kiện mạng đại diện cho người dùng thực tế.

Nội dung quan trọng không được phụ thuộc hoàn toàn vào JavaScript, WebGL hoặc animation.

## 6. Prototype Scope và Production Scope

Tách Prototype Scope và Production Scope.

Prototype chỉ cần đủ đẹp và đủ chức năng để khách hàng hiểu giá trị đề xuất. Không phát triển toàn bộ backend, CMS riêng hoặc model 3D phức tạp trước khi khách hàng xác nhận nhu cầu.

## 7. Đo lường và benchmark

Đo thời gian và chi phí tạo từng prototype, tỷ lệ đạt Quality Gate, dung lượng tải trang và công số hoàn thiện.

Nghiên cứu và đề xuất phương án tối ưu dựa trên benchmark thực tế trước khi chốt kiến trúc.

Không đánh đổi khả năng sử dụng, SEO, GEO và hiệu năng để lấy hiệu ứng thị giác.

## 8. AIDD

Cập nhật các yêu cầu vào Constitution, PRD, Architecture, Design Quality Gate và Feature Roadmap theo quy trình AIDD hiện tại.

Phân tích ảnh hưởng và chờ Founder phê duyệt trước khi implementation.
