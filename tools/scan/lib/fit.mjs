// Starting suggestion by industry (level name + features). Founder adjusts. Level names only: prices are pending approval.
import { fold } from "./dedupe.mjs";
const FIT = {
  "nha hang": ["L1 Premium Design", "thực đơn có ảnh, đặt bàn, bản đồ, song ngữ Việt–Anh cho khách du lịch"],
  "ca phe": ["L1 Premium Design", "thực đơn có ảnh, giờ mở cửa, bản đồ, đặt bàn nhóm"],
  spa: ["L1 Premium Design", "bảng dịch vụ, đặt lịch, ảnh không gian"],
  "nha khoa": ["L1 Premium Design", "dịch vụ, đội ngũ, đặt lịch khám, câu hỏi thường gặp"],
  "noi that": ["L2 Creative Motion", "bộ sưu tập dự án, xem sản phẩm, đặt lịch tư vấn"],
  creator: ["L1 Premium Design", "trang giới thiệu kênh, media kit, bảng giá hợp tác, form liên hệ nhãn hàng, bán khoá học/sản phẩm"],
};
export const fitFor = (industry) => Object.entries(FIT).find(([k]) => fold(industry).includes(k))?.[1] || ["Starter hoặc L1", "trang giới thiệu, dịch vụ, liên hệ"];
export const isTouristArea = (p) => /[a-z]/i.test(p.name) && /hoan kiem|pho co|old quarter/i.test(fold(`${p.address} ${p.province_city}`));
