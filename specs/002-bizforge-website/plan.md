# Implementation Plan: BizForge Website (WS2)

## Technical Context
Next.js 16.5 (App Router, React 19, TypeScript) · Tailwind CSS 4 · Motion (micro-interactions) · CSS scroll-driven/View Transitions khi hỗ trợ · 3D: không ở v1 (L3 demo nằm ở `apps/samples`) · Fonts tự host qua Fontsource (Fraunces, Be Vietnam Pro, JetBrains Mono; OFL) · Test: Playwright + Lighthouse.
i18n: mẫu chính thức của Next (`app/[lang]` + dictionaries + `next/root-params`), không thêm thư viện.

## Constitution Check
I Lean ✅ (1 app, không backend riêng) · II Sự thật ✅ (FR-007) · III Founder ✅ (giá/deploy chờ duyệt) · IV Performance-first ✅ (SC-001) · V Bảo mật ✅ (server-side validation, không secret trong repo) · VI Cấu hình ✅ (FR-002).

## Structure
```
apps/website/src/
  app/[lang]/{layout,page}.tsx, sitemap.ts, robots.ts
  dictionaries/{vi}.json
  config/{site,pricing,policies}.ts|json
  components/sections/*  components/ui/*
  lib/{i18n,seo,contact}.ts
tests/ (Playwright)
```

## Decisions
- D-W1 Không dùng GSAP/Lenis ở v1: Motion + CSS đủ cho hiệu ứng; giảm JS (đánh giá lại sau khi có báo cáo OSS).
- D-W2 Form gửi qua Server Action → webhook cấu hình (ví dụ Google Apps Script ghi vào CRM sheet).
