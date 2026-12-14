/** V3 portfolio = three fictional brands BizForge designed and built end-to-end (routes under /[lang]/concepts). */
export const portfolio = [
  {
    id: "suong", slug: "suong", brand: "Sương", field: "Mỹ phẩm thiên nhiên", tab: "Sương · Mỹ phẩm",
    pitch: "Cửa hàng ba sản phẩm: chọn dung tích, thêm vào giỏ, xem thành phần và nồng độ rõ ràng.",
    features: ["Giỏ hàng trượt, đổi số lượng", "Khám phá thành phần & nồng độ", "Ảnh sản phẩm 3D tự dựng"],
    type: "Cormorant Garamond + Hanken Grotesk", palette: ["#FFFFFF", "#EEEDE8", "#8C6B3F"],
  },
  {
    id: "spa", slug: "lang-spa", brand: "Lặng", field: "Spa & wellness", tab: "Lặng · Spa",
    pitch: "Khách chọn liệu trình và giữ lịch trong ba bước, không cần nhắn tin hỏi giá.",
    features: ["Chọn liệu trình có mô tả & giá", "Đặt lịch 3 bước, giờ kín tự khoá", "Ảnh không gian dựng riêng"],
    type: "Newsreader + Be Vietnam Pro", palette: ["#F4EEE6", "#8A5636", "#221E1A"],
  },
  {
    id: "moc", slug: "moc", brand: "Mộc", field: "Nhà hàng fine dining", tab: "Mộc · Nhà hàng",
    pitch: "Thực đơn theo mùa đọc như một tạp chí, đặt bàn có tạm tính và số chỗ còn lại.",
    features: ["Thực đơn đổi theo mùa", "Đặt bàn: số khách, chỗ ngồi, lượt", "Tạm tính hiển thị ngay"],
    type: "Noto Serif Display + Archivo", palette: ["#F5F0E7", "#7A1A14", "#5E7A66"],
  },
] as const;
export type Concept = (typeof portfolio)[number];
