// Starting suggestion by industry (level name + features). Founder adjusts. Level names only: prices are pending approval.
import { fold } from "./dedupe.mjs";
const FIT = {
  "nha hang": ["L1 Premium Design", "thực đơn có ảnh, đặt bàn, bản đồ, song ngữ Việt–Anh cho khách du lịch"],
  "ca phe": ["L1 Premium Design", "thực đơn có ảnh, giờ mở cửa, bản đồ, đặt bàn nhóm"],
  spa: ["L1 Premium Design", "bảng dịch vụ, đặt lịch, ảnh không gian"],
  "nha khoa": ["L1 Premium Design", "dịch vụ, đội ngũ, đặt lịch khám, câu hỏi thường gặp"],
  "noi that": ["L2 Creative Motion", "bộ sưu tập dự án, xem sản phẩm, đặt lịch tư vấn"],
  gara: ["L1 Premium Design", "bảng giá dịch vụ, ước tính chi phí theo loại xe, đặt lịch mang xe đến"],
  "thu cung": ["L1 Premium Design", "bảng giá theo size, đặt hẹn, ảnh trước/sau"],
  "tiem hoa": ["L2 Creative Motion", "tự chọn bó hoa, thiệp, đặt giao theo khung giờ"],
  luat: ["Starter hoặc L1", "lĩnh vực, giấy tờ cần chuẩn bị, phí tư vấn ghi rõ, đặt lịch"],
  "in an": ["L1 Premium Design", "bảng giá tính ngay, gửi file, xem trước thiết kế"],
  "don dep": ["Starter hoặc L1", "tính giờ công theo diện tích, gói định kỳ, đặt lịch"],
  creator: ["L1 Premium Design", "trang giới thiệu kênh, media kit, bảng giá hợp tác, form liên hệ nhãn hàng, bán khoá học/sản phẩm"],
};
const FIT_BYLEN = Object.entries(FIT).sort((a, b) => b[0].length - a[0].length);
export const fitFor = (industry) => FIT_BYLEN.find(([k]) => fold(industry).includes(k))?.[1] || ["Starter hoặc L1", "trang giới thiệu, dịch vụ, liên hệ"];
export const isTouristArea = (p) => /[a-z]/i.test(p.name) && /hoan kiem|pho co|old quarter/i.test(fold(`${p.address} ${p.province_city}`));
