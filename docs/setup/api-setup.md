# Hướng dẫn thiết lập API và môi trường (cho Founder)

> Không gửi API key hoặc token vào chat. Key chỉ đặt trong file `.env.local` trên máy bạn (file này đã nằm trong `.gitignore`, không bị commit).
> Giao diện Google Cloud/Vercel có thể thay đổi tên menu; nếu không thấy đúng tên, tìm theo từ khóa trong ô tìm kiếm của console.

## 1. Google Cloud (~15 phút)

1. Vào https://console.cloud.google.com → đăng nhập → **Select a project → New Project** → đặt tên `bizforge-scan` → Create.
2. **Billing**: Menu → Billing → liên kết tài khoản thanh toán (bắt buộc để dùng Places API; có hạn mức miễn phí hàng tháng).
3. **Đặt ngân sách**: Billing → **Budgets & alerts → Create budget**
   - Phạm vi: project `bizforge-scan`
   - Số tiền: **20 USD/tháng**
   - Cảnh báo email ở 50%, 90%, 100%.
   - Lưu ý: budget chỉ **cảnh báo**, không tự chặn chi tiêu → cần thêm quota ở bước 5.

## 2. Bật API

Menu → **APIs & Services → Library**, tìm và **Enable**:

- **Places API (New)**
- **YouTube Data API v3**

## 3. Tạo API key

APIs & Services → **Credentials → Create credentials → API key**. Sau đó bấm vào key vừa tạo:

- **Name:** `bizforge-scan-local`
- **Application restrictions:** *IP addresses* → thêm IP công cộng của máy bạn (xem tại https://ifconfig.me). Nếu IP hay đổi, tạm chọn *None* nhưng bắt buộc làm bước API restrictions.
- **API restrictions:** *Restrict key* → chỉ chọn **Places API (New)** và **YouTube Data API v3**.
- Save.

## 4. Đặt key trên máy bạn

Trong thư mục repo trên máy bạn, tạo file `.env.local`:

```
GOOGLE_MAPS_API_KEY=dán_key_vào_đây
YOUTUBE_API_KEY=dán_key_vào_đây
SCAN_MAX_USD_PER_CAMPAIGN=20
```

(Có thể dùng chung một key cho cả hai nếu key đã giới hạn đúng 2 API.)

## 5. Giới hạn quota (chặn chi tiêu thật)

APIs & Services → chọn **Places API (New)** → tab **Quotas & System Limits** → giảm *Requests per day* của các mục Text Search / Place Details xuống **500/ngày** trong giai đoạn thử.
YouTube Data API v3 có quota miễn phí mặc định 10.000 đơn vị/ngày (1 lần tìm kiếm = 100 đơn vị) — giữ nguyên.

## 6. Search API (để tìm creator/cá nhân)

Chưa cần ngay. Tool quét sẽ dùng YouTube Data API + thông tin công khai từ Google Places/website. Nếu cần mở rộng, mình sẽ đề xuất 1 nhà cung cấp Search API kèm giá để bạn duyệt trước khi đăng ký.

## 7. Vercel (khi bạn xác nhận deploy)

1. Đăng ký https://vercel.com bằng tài khoản GitHub.
2. Dùng cho mục đích thương mại cần gói **Pro** (gói Hobby không cho phép dùng thương mại) — **chờ bạn xác nhận** trước khi nâng cấp.
3. **Add New → Project → Import** repo `BizForge-AI`, Root Directory: `apps/website`.
4. Environment Variables: sẽ liệt kê cụ thể khi website cần (hiện tại website không cần secret).
5. Preview deployment cho prototype: bật **Deployment Protection** (Vercel Authentication hoặc password) để link không công khai.

## 8. Chạy tool quét trên máy bạn

Yêu cầu: Node.js 20+ và Git. Lệnh chạy cụ thể sẽ có trong `tools/scan/README.md` khi tool hoàn thành.
