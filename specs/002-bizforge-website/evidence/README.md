# Evidence — WS2 website (2026-12-14, build local `next start`)

| Kiểm tra | Kết quả | Mục tiêu (Constitution IV / SC-001) |
|---|---|---|
| Lighthouse mobile — Performance | **94** (LCP 0.9 s, CLS 0, TBT ~270–300 ms) | ≥ 90 ✅ |
| Lighthouse mobile — Accessibility | **100** | ≥ 90 ✅ |
| Lighthouse mobile — Best practices | **100** | — |
| Lighthouse desktop | Perf 100 · A11y 100 · BP 100 | — |
| Lighthouse SEO (bản thật, noindex) | 66 — chỉ do `noindex` có chủ đích | — |
| Lighthouse SEO (build thử `NEXT_PUBLIC_INDEXABLE=true`) | **100** | ≥ 95 ✅ |
| Playwright (`apps/website/tests/site.mjs`) | **16/16 pass** | SC-003 ✅ |

Ghi chú:
- Lighthouse chạy trong container (CPU giả lập 4×), không phải mạng thật; cần đo lại trên domain production.
- Lần đo đầu CLS mobile = 0.30 do font swap → chuyển sang `next/font` (fallback có size-adjust) → CLS 0.
- Ảnh `home-*.png` = màn hình đầu; `home-*-full.jpg` = cả trang (chụp với reduced-motion để thấy hết nội dung).
- Chạy lại: `cd apps/website && npm run build && npm start -- -p 3100` rồi `node tests/site.mjs`.
