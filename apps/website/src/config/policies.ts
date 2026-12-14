/**
 * Commercial models, warranty and maintenance scope (draft, pending Founder approval).
 * Based on docs/planning/08 and docs/research/pricing-and-warranty-research.md.
 */
export const commercialModels = [
  {
    id: "A" as const,
    name: "Mua website — BizForge vận hành",
    tag: "Khuyên dùng",
    pay: "Trả phí thiết kế một lần; năm đầu đã gồm vận hành 12 tháng; từ năm thứ hai gia hạn vận hành theo năm.",
    own: "Bạn sở hữu website theo hợp đồng, tên miền, nội dung và dữ liệu của mình.",
    infra: "BizForge lo hosting, CMS, SSL, backup, giám sát, cập nhật bảo mật.",
    leave: "Ngừng gia hạn: được thông báo trước, hỗ trợ xuất dữ liệu và chuyển hạ tầng theo thỏa thuận.",
  },
  {
    id: "B" as const,
    name: "Thuê website theo tháng/năm",
    tag: "Chi phí ban đầu thấp",
    pay: "Phí khởi tạo thấp hoặc miễn; trả phí thuê hàng tháng hoặc hàng năm; có thời hạn tối thiểu.",
    own: "BizForge sở hữu mã nguồn; bạn có quyền sử dụng trong thời gian thuê và sở hữu tên miền, nội dung, dữ liệu.",
    infra: "Dùng chung hạ tầng vận hành của gói A.",
    leave: "Ngừng thuê: hỗ trợ xuất dữ liệu; có thể mua lại website nếu hợp đồng cho phép.",
  },
  {
    id: "C" as const,
    name: "Mua đứt — bàn giao độc lập",
    tag: "Toàn quyền tự quản",
    pay: "Trả một lần cho thiết kế, phát triển và bàn giao. Không bắt buộc phí định kỳ cho BizForge.",
    own: "Bàn giao mã nguồn theo hợp đồng, CMS độc lập, dữ liệu, tài liệu triển khai và sử dụng.",
    infra: "Bạn tự thuê và vận hành server, backup, bảo mật; có thể ký thêm hợp đồng bảo trì.",
    leave: "Website hoạt động độc lập, không phụ thuộc hệ thống của BizForge.",
  },
];

export const warranty = {
  status: "draft" as const,
  items: [
    {
      title: "Bảo hành lỗi",
      body: "Sửa miễn phí lỗi do BizForge gây ra so với phạm vi đã nghiệm thu, trong thời hạn bảo hành ghi trên hợp đồng.",
      included: "Mọi gói",
    },
    {
      title: "Bảo trì kỹ thuật",
      body: "Cập nhật thư viện, bản vá bảo mật, kiểm tra định kỳ để website chạy ổn định.",
      included: "Gói A, B (C: ký thêm)",
    },
    {
      title: "Hosting, SSL, CDN",
      body: "Hạ tầng do BizForge quản lý, theo hạn mức lưu lượng và lưu trữ của gói.",
      included: "Gói A, B",
    },
    {
      title: "Backup & giám sát",
      body: "Sao lưu định kỳ, giám sát tự động 24/7, khôi phục theo chính sách của gói.",
      included: "Gói A, B",
    },
    {
      title: "Hỗ trợ chỉnh nội dung",
      body: "Hỗ trợ thay nội dung, hình ảnh theo số giờ/tháng của gói. Bạn cũng có thể tự sửa qua CMS.",
      included: "Theo hạn mức gói",
    },
    {
      title: "Chức năng mới",
      body: "Ngoài phạm vi ban đầu: được estimate và báo giá riêng trước khi làm.",
      included: "Báo giá riêng",
    },
  ],
  notes: [
    "Giám sát hệ thống chạy tự động 24/7; hỗ trợ của nhân sự trong giờ làm việc.",
    "Không cam kết hỗ trợ không giới hạn hay uptime tuyệt đối.",
    "Bạn chịu trách nhiệm về tính chính xác của nội dung, hình ảnh và quyền sử dụng tài liệu bạn cung cấp.",
  ],
};

export const process = [
  { step: "01", title: "Đánh giá miễn phí", body: "Phân tích hiện trạng website hoặc kênh online của bạn, kèm bằng chứng cụ thể." },
  { step: "02", title: "Đề xuất phương án", body: "1–3 phương án theo mục tiêu kinh doanh, cấp độ thiết kế và ngân sách." },
  { step: "03", title: "Bản thiết kế trải nghiệm được", body: "Prototype chạy trực tiếp trên trình duyệt để bạn xem trước khi quyết định." },
  { step: "04", title: "Hoàn thiện & kiểm thử", body: "Hoàn thiện nội dung, CMS, kiểm thử trên desktop/mobile, đo hiệu năng và SEO." },
  { step: "05", title: "Bàn giao & vận hành", body: "Bàn giao, hướng dẫn sử dụng, vận hành và bảo trì theo gói đã chọn." },
];
