# Skills và thư viện: đánh giá và cách áp dụng (2026-12-14)

## Agent skills
Tất cả đều clone từ GitHub chính thức vào thư mục scratch để đọc trước khi dùng. **Chưa cài skill nào vào repo hay vào hooks.**

| Skill | Nguồn / commit | License | Độ an toàn | Áp dụng vào đâu | Kết quả cụ thể |
|---|---|---|---|---|---|
| Anthropic **frontend-design** | anthropics/skills @c82f95b | Apache-2.0 | Chỉ là SKILL.md hướng dẫn, không có script | Audit V1 (§calibration), lập kế hoạch token, viết copy | Phát hiện V1 dính 2 cụm "AI default" (nền đen + accent đơn; template chrome gồm eyebrow, mono, "→"). Quyết định bỏ eyebrow, bỏ "→", một khoảnh khắc motion, copy theo góc nhìn khách |
| **Impeccable** v4.13.8 | pbakaus/impeccable @e009f2e | Apache-2.0 | Launcher tải binary từ GitHub release (có kiểm checksum) và có thể cài **hooks chạy trên mọi lần sửa file**. Không chạy binary và không cài hooks; chỉ đọc tài liệu `reference/` | `craft-floor.md` dùng làm checklist khi build; `critique-rubric.md` (tải nhận thức, ≤4 lựa chọn mỗi điểm quyết định); `mode-persuade.md` ("hành động thật nằm trong hero") | Hero A/B/C đều chứa sản phẩm; C cho khách *thao tác* mẫu ngay trong hero; mỗi điểm quyết định ở bảng giá chỉ có ≤4 lựa chọn; bỏ glow và halo |
| **UI UX Pro Max** | nextlevelbuilder/ui-ux-pro-max-skill @dc79809 | MIT | Script Python đọc CSV, không gọi mạng (đã grep, không có subprocess hay HTTP). Đã chạy `search.py` với `python -I` | Gợi ý design system; tra font có subset tiếng Việt; pre-delivery checklist | Gợi ý **nền đen + Archivo/Space Grotesk**, trái với định hướng Founder đã duyệt nên **loại bỏ** theo quy tắc "brief thắng". Giữ checklist: không emoji làm icon, contrast 4.5:1, kiểm tra 375/768/1024/1440 |
| Vercel **web-design-guidelines** (agent-skills) | vercel-labs/agent-skills @18e8440 | MIT (ghi trong README; repo không có file LICENSE riêng) | Không có script | Checklist semantics và trạng thái: `role=tab`/`radio`, label input, focus-visible, `aria-live` | Bảng giá, tab và form có semantics đúng; Lighthouse A11y 100 trên cả 3 phương án |
| Vercel **react-best-practices** | như trên | như trên | Tài liệu | Giữ Server Component mặc định, chỉ 4 client island nhỏ (PriceExplorer, ConceptStage, BeforeAfter, ContactForm) | JS mỗi trang nhỏ; Performance mobile 93–96 |

**Khi skill mâu thuẫn nhau:** ưu tiên brief của Founder. Ví dụ: UI UX Pro Max gợi ý dark theme nên bị loại; frontend-design cảnh báo kiểu "kem ấm + serif" nên V2 dùng sans trên nền trắng lạnh.

## Thư viện UI và công nghệ sáng tạo
| Thư viện | Quyết định | Lý do |
|---|---|---|
| Motion (đã cài) | **Chưa dùng ở preview**; dành cho bản V2 đầy đủ nếu cần layout animation cho bảng giá hoặc tab | CSS `@keyframes` và React state đã đủ cho một khoảnh khắc motion; 0 KB thêm |
| GSAP / Lenis | **Không dùng** | Không có scroll-scrub; smooth-scroll giả gây khó chịu và hại accessibility |
| Three.js / R3F | **Không dùng ở homepage**; dành cho mascot 3D hoặc demo L3 sau này, lazy-load | Hiệu ứng 3D trong C dùng CSS `perspective` (≤5°), 0 KB |
| shadcn/ui + Radix | **Đề xuất cho bản V2 đầy đủ**: Dialog (menu mobile), Tabs, RadioGroup, Accordion (FAQ). Copy vào repo rồi tùy biến theo token V2 | Accessibility đã giải quyết sẵn; preview tự viết bằng `details` + ARIA để giữ 0 dependency |
| React Bits, Magic UI, Motion Primitives | **Không dùng** | Phần lớn là hiệu ứng trang trí (text shimmer, particles), đúng loại brief cấm. React Bits có điều khoản Commons Clause |
| Codrops | **Chỉ tham khảo kỹ thuật** | Kỹ thuật clip-path wipe và before/after được viết lại tối giản, không chép mã |
