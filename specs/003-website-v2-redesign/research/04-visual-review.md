# Visual Review Report: V2 Exploration (2026-12-14)

**Phương pháp:**
- 2 agent review độc lập, chạy song song. Mỗi agent đóng 3 vai.
- Nhóm 1 gồm Senior UI Designer, Art Director, Japanese Market Reviewer. Nhóm này **chỉ chấm trên screenshot**.
- Nhóm 2 gồm UX Researcher, Frontend Engineer, Conversion Specialist. Nhóm này chấm trên screenshot và Lighthouse; riêng vai Frontend được xem source.
- Bằng chứng: `evidence/` (6 breakpoint × 3 phương án, full-page 390/1440, trạng thái tương tác, Lighthouse).
- Agent được dặn không thổi phồng điểm. Mọi điểm ≥ 8 phải kèm bằng chứng nhìn thấy được.

## 1. Kết quả chấm (rubric 1–10, trung bình của mỗi reviewer)
| Reviewer | A Minimal | B Editorial | C Interactive |
|---|---|---|---|
| Senior UI Designer | 6.1 | **6.7** | 5.8 |
| Art Director | 5.5 | **6.3** | 5.8 |
| Japanese Market | 6.0 | **6.4** | 5.8 |

| Tiêu chí (UX, FE, CRO) | A | B | C |
|---|---|---|---|
| Conversion clarity | 7 | 6 | **8** |
| Mobile UX | 7 | 6 | 6 |
| Perceived performance | **8** | 7 | **8** |
| Motion quality | 5 | 5 | **7** |
| Maintainability | **8** | 7 | 6 |

**Kết luận trung thực:** **chưa phương án nào đạt 9/10.** Cả 3 hiện ở mức khoảng 6–6.7/10 theo rubric thẩm mỹ.

So với V1 thì đã tốt hơn rõ rệt:
- Nền sáng, có sản phẩm ngay viewport đầu, không còn dấu hiệu AI rõ ràng.

Nhưng còn 3 lý do khiến chưa đạt 9:
1. **Thiếu hình ảnh thật:** mockup vẽ bằng code có giới hạn.
2. **Typography 3 phương án chưa đủ khác nhau ở cỡ lớn.**
3. **Thiếu tín hiệu tin cậy thật:** người đứng sau, pháp nhân, Zalo.

## 2. Khuyến nghị của 6 reviewer
| Vai | Chọn | Điều kiện |
|---|---|---|
| Senior UI | B | Cân lại 3 khung hero; bỏ dải nền tối ở Quy trình; một màu CTA; lấy timeline của A |
| Art Director | B + slider của C | Bản "trước" phải chân thực, không giễu nhại; mỗi hero một concept chủ đạo; typography có cá tính hơn; đưa "Human-crafted, AI-powered" lên |
| Japanese Market | B + "3 bước chưa trả phí" của C | 会社概要 và footer pháp lý; giải thích L1–L4 bằng ngôn ngữ thường; bộ scale chữ riêng cho tiếng Nhật |
| UX Researcher | C | Slider dễ dùng trên mobile; tabs chuẩn WAI-ARIA; menu 44px |
| Frontend Engineer | A làm khung + stage của C nạp lười | Token cho thang chữ và radius; radio/tabs hỗ trợ bàn phím; giảm JS |
| Conversion | C | "Chưa ưng thì chưa trả tiền" lên màn đầu; CTA giữa trang; hiện "từ X ₫/tháng"; Zalo; giải thích "khách phù hợp" là ai |

**Đồng thuận:** không reviewer nào chọn A thuần.
- Nhóm thẩm mỹ chọn **B**.
- Nhóm chuyển đổi chọn **C**: concept switcher ở hero, tức "Trải nghiệm trước" được làm thành tương tác thật.
- Phương án lai gợi ý: **hero C (switcher) + thân trang B (editorial) + timeline của A**.

## 3. Lỗi đã sửa ngay sau review (trên preview, không thuộc triển khai V2 đầy đủ)
| Lỗi | Trạng thái |
|---|---|
| Checkbox hiện như đã tick: root V1 đặt `color-scheme: dark` | ✅ `.v2 { color-scheme: light }` |
| Stage của C trống khi chụp full-page hoặc cuộn nhanh: animation chạy ngay khi tải | ✅ Chỉ animate sau khi người dùng đổi tab; lần render đầu là trạng thái cuối |
| Placeholder "[ Slider ảnh ]" và "!!!" trong bản "trước" | ✅ Bỏ, giọng trung tính ("Kiểu website thường gặp") |
| Slider khó dùng trên cảm ứng, không thấy focus | ✅ `touch-action: pan-y`, tay nắm 44px, viền focus quanh khung |
| Nút menu 40px | ✅ 44px |
| Gói L4 hiện "Theo dự án · Theo dự án" | ✅ |
| Tên miền giả định có thể là domain thật của doanh nghiệp khác | ✅ Đổi sang `demo.bizforge.io.vn/...` |
| Overflow 1px ở 768 (A) | ✅ Visual gate 18/18 pass |

## 4. Chưa sửa: chờ Founder quyết hoặc làm ở Phase 5
- Ghi chú "Bảng giá đề xuất, đang chờ duyệt": giữ nguyên vì đúng sự thật. Sẽ bỏ khi Founder duyệt giá.
- Footer pháp lý, Zalo, người đứng sau: cần Founder cung cấp thông tin. Không tự tạo.
- H2 "Build Fast. Grow Smart." bằng tiếng Anh: đề xuất dùng H2 tiếng Việt, giữ slogan tiếng Anh ở footer.
- "Human-crafted, AI-powered" chưa xuất hiện trên trang: cần Founder quyết có dùng câu này công khai không.
- Tabs và radio hỗ trợ phím mũi tên (WAI-ARIA đầy đủ), `aria-live` gọn hơn, slider dùng CSS variable: làm ở Phase 5.
- Thang chữ và radius thành token: làm ở Phase 5.
- Logo:
  - A (Dynamic) đọc ra "sóc" rõ nhất nhưng thành một đốm ở 16px, cần bỏ chân.
  - B (Monogram) chắc nhất ở 16px nhưng đuôi giống số "2/9".
  - C (Geometric) có tính hệ thống nhất nhưng con sóc quá nhỏ và vòm trùng motif của Mây Spa.
  - Phương án nào được chọn cũng cần một vòng vẽ tinh.

## 5. Ước lượng công triển khai V2 đầy đủ (1 dev + AI, tái dùng giá, form, SEO, test)
| Phương án | Ngày công |
|---|---|
| A | 6–8 |
| B | 8–10 |
| C | 10–13 |
| **Lai (hero C + thân B + timeline A)** | **9–11** |

Cộng thêm cho mọi phương án: vẽ tinh logo 1–2 ngày; bản `/ja` sau này 3–5 ngày.
