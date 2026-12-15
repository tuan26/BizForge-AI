import { live } from "@/content/showroom";
// Copy shared by the three directions. Proposals (specs/009-v6/README.md §Nội dung đề xuất), not yet approved by the Founder.
export const copy = {
  h1a: "Bấm thử website",
  h1b: "trước khi bạn quyết định.",
  lede: `Website riêng cho quán ăn, spa, xưởng sản xuất, cửa hàng. Bạn xem bản mẫu chạy thật trên điện thoại của mình, góp ý, rồi mới trả tiền. Hiện có ${live.length} mẫu Concept để bấm thử ngay.`,
  p1: "Website đẹp là điểm bắt đầu.",
  p2: "Website mang lại khách hàng mới là mục tiêu.",
  principles: [
    ["Hỏi về khách hàng của bạn trước khi hỏi về màu sắc.", "Ai đang tìm bạn, họ tìm bằng gì, điều gì làm họ gọi điện. Thiết kế đi sau câu trả lời."],
    ["Mỗi trang có một việc.", "Gọi, đặt bàn, đặt lịch hay nhận báo giá. Trang nào không giúp khách làm việc đó thì bỏ."],
    ["Thấy bản mẫu chạy thật trước khi trả tiền.", "Không phải ảnh phác thảo. Bạn bấm thử trên điện thoại của mình, như khách hàng của bạn sẽ bấm."],
  ] as const,
  contact: "Hãy kể cho chúng tôi về doanh nghiệp của bạn.",
  contactSub: "Một cuộc trò chuyện ngắn: bạn bán gì, khách của bạn là ai, website cần làm việc gì. Bản mẫu đến sau.",
};
export const count = live.length;
