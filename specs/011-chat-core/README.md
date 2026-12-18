# 011 · Chatbot core (Phase 2): backend và AI, chạy local

Ngày 18/12/2026. Dựa trên `../010-ai-chatbot/architecture.md`. Founder đã duyệt: backend TypeScript, Claude Haiku 5.5 + một nhà cung cấp thứ hai, demo trên website vẫn mô phỏng cho tới khi có VPS.

## Phạm vi lần này (không phát sinh chi phí)

Làm và kiểm thử **trên máy local**, không deploy, không gọi API trả phí:

| # | Việc | Xong khi |
|---|---|---|
| T1 | `apps/chat-api`: Hono + Postgres, migration, RLS theo `tenant_id` | Test chứng minh tenant A không đọc được dữ liệu tenant B, kể cả khi quên điều kiện `WHERE` |
| T2 | Kho tri thức: `facts` (draft → approved → published), tìm kiếm full-text không dấu (chuẩn hoá trong app, dùng chung với demo) + trigram, gộp RRF. Cột vector để sẵn, chưa chọn model embedding | Câu không dấu tìm ra đúng mục; mục chưa publish không bao giờ lọt vào câu trả lời |
| T3 | Luồng trả lời: chặn prompt injection → yêu cầu gặp người / chủ đề nhạy cảm → FAQ khớp chính xác (không gọi AI, không tính phí) → truy xuất → không có bằng chứng thì chuyển người → gọi model → **kiểm chứng**: mọi mục được trích phải nằm trong kết quả truy xuất, mọi con số trong câu trả lời phải có trong mục được trích; sai thì chuyển người | Test với model giả lập cố tình bịa giá: câu trả lời bị chặn và chuyển người |
| T4 | Cổng model: Claude Haiku 5.5 (SDK chính thức, structured output), nhà cung cấp thứ hai (DeepSeek, cấu hình bật/tắt), model giả lập `mock` cho test. Lỗi hoặc từ chối ở model chính thì thử model phụ, cả hai lỗi thì chuyển người | Test chuyển model phụ khi model chính lỗi |
| T5 | Hạn mức: giới hạn độ dài tin, số tin mỗi phút mỗi hội thoại, phản hồi AI mỗi tháng theo gói (`config`), ghi `usage_events` (FAQ: `billable = false`) | Test vượt hạn mức trả về chuyển người, không gọi model |
| T6 | API: `POST /v1/chat`, `GET /health`; API quản trị local (token trong biến môi trường) để thêm/duyệt/publish mục | Test HTTP end-to-end |
| T7 | Seed 4 bot demo từ `apps/website/src/content/chat-demo/bots.mjs` thành 4 tenant riêng | Seed chạy lại được nhiều lần |
| T8 | Bộ đánh giá (eval): câu hỏi gợi ý + câu bẫy (giá không có, injection, nhạy cảm) cho 4 bot; chạy với `mock` miễn phí, chạy với model thật khi Founder cấp key | Báo cáo: tỉ lệ đúng loại (trả lời/chuyển người/từ chối), số câu có số liệu sai = 0 |
| T9 | Website: `createHttpTransport` sau cờ `NEXT_PUBLIC_CHAT_API_URL`; không đặt thì giữ mô phỏng | Preview không đổi |
| T10 | `docker-compose.yml` cho VPS sau này (chỉ file, không chạy) | — |

## Ngoài phạm vi (chờ Founder)

- Thuê VPS, đăng ký tài khoản API (Anthropic, DeepSeek), nạp tiền: cần Founder duyệt. Key nhập qua kho bí mật của môi trường, **không gửi trong chat**.
- Model embedding, quét website, tải file PDF/Word, hộp thư nhân viên, Messenger/Zalo: Phase 3.

## Quy tắc giữ nguyên từ kế hoạch

AI không tự tạo giá hay chính sách; giá lấy từ DB. Tách tenant bằng RLS ở mọi bảng. Không key trong code hay trình duyệt. Chạy lại eval khi đổi model, prompt hoặc cách truy xuất.

## Trạng thái (18/12/2026, chạy local, chi phí 0)

| Việc | Kết quả |
|---|---|
| T1–T7 | Xong. `npm test`: 17/17 (RLS, bản nháp không lọt, FAQ không tính phí, chặn số bịa, chặn trích dẫn sai, model phụ, hạn mức, gặp người, quản trị draft→approved→published, HTTP) |
| T8 | `npm run eval` với `mock`: 54/54 đúng loại, 0 số liệu bịa. `mock` chỉ là mức sàn; chất lượng model thật **chưa đo** (chưa có key) |
| T9 | Website gọi engine thật khi đặt `NEXT_PUBLIC_CHAT_API_URL`; mặc định vẫn mô phỏng, nhãn "Demo mô phỏng" giữ nguyên. Engine lỗi → dùng câu trả lời mô phỏng. `tests/ai-site.mjs`: 316/316 |
| T10 | `docker-compose.yml` (chỉ file, chưa chạy) |

Chờ Founder: VPS; tài khoản + key Anthropic/DeepSeek (qua secret store); duyệt việc dữ liệu đi qua DeepSeek; model embedding.

## Phase 2c + Phase 3 (bản local, 18/12/2026, chi phí 0)

| Việc | Kết quả |
|---|---|
| Widget nhúng | `public/widget.js`: 1 thẻ script, Web Component + Shadow DOM (không ảnh hưởng CSS website khách), VI/EN/JA, nhãn "Demo" cho bot demo, hiện nguồn, sau khi chuyển người thì nhận tin nhân viên (hỏi lại mỗi 5 giây, tối đa 30 phút). Kiểm tra bằng Chromium (máy tính + giả lập iPhone 13): 14/14. **Chưa thử trên điện thoại thật/Safari thật** |
| Chặn website lạ | `bots.allowed_origins`; trống = mọi website (chỉ dùng cho demo) |
| Nhập dữ liệu | CSV → bản nháp (slug, kind fact/faq, keys, vi/en/ja, source). Dòng lỗi được báo, không nhập nửa vời |
| Quản trị local `/ui/admin` | Hộp thư (cần nhân viên lên đầu, lý do chuyển), nhân viên trả lời/tiếp quản/trả lại AI, kho kiến thức (Nháp → Đã duyệt → Đang dùng), mã nhúng + website được phép, thống kê tháng (hạn mức, FAQ, lý do chuyển người) |
| Test | `npm test`: 25/25; eval mock 54/54 |

Chưa làm, chờ Founder: đăng nhập nhiều nhân viên (cần quyết định nơi chạy: VPS), Messenger (cần app Meta + duyệt quyền), Zalo OA (Phase 4, điều kiện chưa xác minh).

## Messenger (chuẩn bị local, 18/12/2026, chi phí 0, chưa nối Meta)

Đã làm (`src/channels/messenger.ts`, test với Meta giả lập, không gọi mạng: 12 ca):
- Webhook: bắt tay xác minh, kiểm tra chữ ký `X-Hub-Signature-256` trên đúng dữ liệu thô, trả 200 ngay rồi xử lý sau (Meta yêu cầu ≤ 5 giây), bỏ tin trùng.
- Tin khách → cùng luồng trả lời như website (dữ liệu đã duyệt, chặn số bịa, chuyển người). Ảnh/sticker → báo nhân viên.
- Nhân viên trả lời trong Page inbox của Facebook (echo) → bot tự dừng trong cuộc đó. Tin do bot gửi có `metadata` riêng nên không bị nhầm.
- Nhân viên trả lời từ trang quản trị BizForge: trong 24 giờ gửi `RESPONSE`; 24 giờ–7 ngày gửi với tag Human Agent; quá 7 ngày chặn, không gửi. Lỗi gửi được lưu và hiện cho nhân viên.
- Token của Page để trong biến môi trường của server, không lưu trong database.

Chưa xác minh được trên trang tham chiếu của Meta (trang không đọc được bằng công cụ): chuỗi tag Human Agent, giá trị `messaging_type` khi gắn tag, độ dài tối đa tin nhắn. Đã để thành cấu hình, cần xác nhận khi thiết lập app.

Founder cần làm khi muốn nối thật (em không tự làm vì cần tài khoản và xác minh doanh nghiệp):
1. Có server HTTPS công khai (VPS + tên miền) để Meta gọi webhook.
2. Tạo app trên developers.facebook.com (Business), thêm sản phẩm Messenger, nối Page.
3. Xin quyền `pages_messaging` (và quyền Human Agent nếu nhân viên trả lời sau 24 giờ) qua App Review; có thể phải xác minh doanh nghiệp.
4. Lưu App Secret, Verify Token và Page token vào kho bí mật của server; nhập Page ID trong Quản trị → Kênh.
5. Đăng ký webhook `https://<tên miền>/webhooks/messenger` với các trường `messages` và `message_echoes`.
6. Thử bằng tài khoản tester trước khi bật cho khách thật.
