# 010 · BizForge AI Chatbot: nghiên cứu, đề xuất và Phase 1

Ngày 18/12/2026. Theo định vị mới: 60–70% Chatbot AI, ~30% thiết kế website, tư vấn ứng dụng AI là dịch vụ bổ trợ. Giai đoạn này **chỉ nghiên cứu và đề xuất**, chưa sửa code website. V1–V6, Showroom, Calculator giữ nguyên.

| File | Nội dung |
|---|---|
| `../../docs/audit.md` | Phase 0: audit repository (stack, route phải giữ, menu, i18n, test, rủi ro) |
| `research-preny.md` | Nghiên cứu Preny: định vị, tính năng, bảng giá và hạn mức, demo, kênh, onboarding, điểm mạnh/yếu, cơ hội |
| `homepage.md` | Nội dung trang chủ mới, thứ tự section, câu chữ, nhận diện, route |
| `wireframe/desktop.png`, `wireframe/mobile.png` | Wireframe khung xám (nguồn `wireframe/index.html`) |
| `architecture.md` | Kiến trúc chatbot MVP, RAG, chống bịa, chuyển nhân viên, multi-tenant, kênh, giá model, chi phí mỗi phản hồi, giá gợi ý nội bộ, mã nguồn mở, đánh giá, ước lượng công |

## Phase 1: trạng thái (18/12/2026, Founder đã duyệt 8 đề xuất)

Đã làm, chưa có AI thật và chưa có server chatbot:
- Demo mô phỏng: dữ liệu 4 bot (`src/content/chat-demo/bots.mjs`, giá chép từ trang concept), engine từ khoá (`src/lib/chat/engine.mjs`), lớp `ChatTransport` (`src/lib/chat/transport.ts`) để Phase 2 cắm API thật. Nhãn “Demo mô phỏng” luôn hiện khi transport còn mô phỏng.
- Cấu hình `src/config/chat.ts`: `PRICING_PUBLIC = false`, trạng thái kênh, phạm vi gói. Không có giá chatbot nào trong code.
- Trang mới VI/EN/JA: `/home-ai`, `/ai-chatbot`, `/demo`, `/pricing`, `/ai-solutions` (redirect từ `/ai-consulting`, `/solutions`), `/contact`, `/about`, `/website` (menu dọc: cột trái trên desktop, ngăn kéo trên mobile). V6 và mọi route cũ giữ nguyên.
- Nút “Trò chuyện với BizForge” mở khung chat BizForge Assistant (mô phỏng). Ẩn “Đăng nhập” tới Phase 3.
- Test: `tests/ai-site.mjs` (316 kiểm tra), `tests/unit/chat-engine.test.mjs`.

Lệch so với kế hoạch: trang chủ mới ở `/vi/home-ai` (V6 giữ ở `/vi/v6`); khu vực website là trang hub `/website` dẫn vào các trang V6 thay vì sửa V6.

## Kết luận chính

1. **Preny mạnh ở bán hàng online** (đơn, kho, vận chuyển, POS, remarketing, 6 kênh). BizForge không nên đối đầu ở mảng đó trong MVP.
2. **Khoảng trống BizForge làm được thật:** doanh nghiệp dịch vụ cần tư vấn và đặt lịch; demo gõ thử ngay trên website (Preny chỉ có video và link Messenger); triển khai trọn gói thay vì tự cấu hình; mỗi câu trả lời có nguồn; VI/EN/JA; website và chatbot dùng chung một kho tri thức.
3. **Chi phí model nhỏ** (ước tính 19–53đ mỗi phản hồi với model nhỏ, chưa đo). Khoản lớn là giờ triển khai và hỗ trợ, nên giá phải tính theo giờ công, không chỉ theo token.
4. **Giá gợi ý nội bộ** (không công bố): Khởi đầu 390.000đ, Kinh doanh 690.000đ (trả năm 590.000đ), Chuyên nghiệp 1.390.000đ (trả năm 1.190.000đ), triển khai trọn gói từ 2.000.000đ. So với Preny Sales Smart 785.000đ/tháng trả trước 12 tháng. Chi tiết và giả định: `architecture.md` §7.3.
5. **Hôm nay chưa có gì chạy thật**, nên trang chủ mới dùng CTA “Đăng ký dùng thử sớm”, demo ghi “Demo mô phỏng”, kênh ghi “Đang phát triển/Dự kiến”.

## Founder cần quyết trước khi bắt đầu Phase 1

| # | Câu hỏi | Đề xuất của em |
|---|---|---|
| 1 | Tiêu đề hero | Phương án 1: “Khách nhắn lúc 11 giờ đêm vẫn được trả lời đúng giá, đúng chính sách.” |
| 2 | Trang chủ mới đặt ở đâu | `/vi/home-ai` để duyệt; khi đạt thì `/vi` chuyển sang, V6 giữ nguyên |
| 3 | Backend Phase 2 dùng TypeScript thay FastAPI | Đồng ý TypeScript (repo 100% TS) |
| 4 | Chi phí VPS cho Phase 2 (Postgres + pgvector) | Cần báo giá; tới lúc đó demo vẫn là mô phỏng, không tốn tiền |
| 5 | Nhà cung cấp model và API key | Thử Claude Haiku 5.5 + 1 nhà cung cấp thứ hai; DeepSeek/Z.ai cần tư vấn pháp lý về dữ liệu ra nước ngoài |
| 6 | Logo C tinh chỉnh 16/32/64px: làm song song hay sau | Làm song song, không chặn trang chủ (kế hoạch có dòng “không redesign logo”, cần Founder xác nhận) |
| 7 | “Muse AI” là sản phẩm nào | Cần đường dẫn |
| 8 | Giá gợi ý ở `architecture.md` §7.3 | Founder sửa hoặc duyệt; vẫn ẩn sau `PRICING_PUBLIC=false` |

## Đã kiểm tra, chưa kiểm tra

- Đã đọc trực tiếp: 17 trang công khai của preny.ai; bảng giá DeepSeek (api-docs.deepseek.com) và Z.ai (docs.z.ai); chính sách nhắn tin Messenger (developers.facebook.com).
- Chưa xác minh: tài liệu Zalo OA (trang render bằng JavaScript, không đọc được); TikTok Business Messaging; giá cache của Claude Haiku 5.5; giấy phép các dự án mã nguồn mở; hạn mức free tier Cloudflare; số token tiếng Việt thực tế; chất lượng bot Preny khi nhắn thật.
