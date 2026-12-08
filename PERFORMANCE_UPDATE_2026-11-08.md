# Vetifaction mobile and desktop performance update — 8 November 2026

Source: Vetifaction_Cumulative_About_Us_Updated_2026-11-07.zip, the latest cumulative source delivered in this chat. No live deployment was performed.

## Findings and fixes
- Root loading fallback occupied only 45vh, displaying the footer before streamed content arrived. Browser observation reproduced approximately 0.40 CLS; Lighthouse desktop measured 0.399. The root loading boundary was removed so static page content can render directly rather than first streaming a short skeleton. The blog-specific fallback now reserves a full viewport instead of returning null; the existing payment fallback already reserves space.
- Homepage motion wrappers switched element types after mobile hydration, remounting subtrees. Stable server-rendered wrappers now expose content immediately without entrance animations or viewport subscriptions. Hover feedback remains for pointer users who allow motion. Carousels and menus remain interactive.
- The hero background was the measured LCP element but had low fetch priority. It now has viewport-specific high-priority preload hints and static compressed WebP variants (8,672 bytes mobile; 20,534 bytes desktop), avoiding on-demand image encoding for this asset. Original artwork remains included.
- Shared header/footer navigation no longer automatically prefetches other routes on initial view. Links work normally when clicked. This reduces incidental network work, with a tradeoff of fetching destination routes on navigation.

## Local Lighthouse results
Lighthouse 12.8.2, Chromium, Node 22.23.4, production Next.js server on localhost. Mobile uses Lighthouse simulated mobile throttling; desktop uses 1350x940, 40ms RTT, 10Mbps and CPU multiplier 1. These are single-run local lab results, NOT live Hostinger/PageSpeed scores. Network, server cache, device and run-to-run variance affect results. The supplied screenshot score of 67 is not directly comparable.

| Mode | Score before → after | LCP before → after | CLS before → after | TBT before → after |
| --- | --- | --- | --- | --- |
| Mobile | 73 → 88 | 4.029s → 3.712s | 0 → 0 | 526.1ms → 79.5ms |
| Desktop | 80 → 99 | 1.043s → 0.934s | 0.3989 → 0 | 36.6ms → 42.5ms |

Mobile LCP remains above the 2.5s good threshold in this simulated run (3.712s). It is not claimed fully resolved; live hosting and further rendering work may improve it.

## Verification actually performed
- Node 22 npm dependency installation: passed (existing deprecation notices retained in log).
- TypeScript and ESLint: passed; final production build includes its own type/lint validation.
- Production build: passed.
- Shared footer lock, official phone consistency and Concierge spacing validation: passed.
- Full dependency security audit: zero vulnerabilities at test time. No dependency changes were needed.
- Chromium responsive tests: 320, 375, 390, 768, 1024 and 1440px; no document horizontal overflow or browser page errors; one visible homepage H1; official telephone and booking links present; mobile menu opens/closes.
- 39 statically generated routes returned HTTP 200 or an intentional redirect, including About, payment options, blogs, services and city pages. The booking route redirects to the official Digitail URL; the external destination was not fetched.
- Separate Layout Shift API observations at 390px and 1440px are included in verification JSON.
- ZIP CRC and byte comparison against source verified; all existing files outside the list below preserved exactly.

Physical Safari/iPhone, live Hostinger caching/TTFB, external booking transactions and a post-deployment PageSpeed test were not performed. No guarantee of a particular live score is made. Deploy this cumulative source using Node 22, then rerun mobile/desktop PageSpeed on the live domain.

## Changed source files (app/loading.tsx removed)
- app/_components/HomeHero.tsx
- app/blog/loading.tsx
- app/globals.css
- app/loading.tsx
- components/effects/HomePageMotion.tsx
- components/layout/DesktopNavigation.tsx
- components/layout/FooterNavigation.tsx
- components/layout/MobileNavigation.tsx
- components/layout/TabletNavigation.tsx

Added assets: public/images/home/hero-premium/background-mobile.webp and background-desktop.webp. Existing pages, content, About update, blogs, city pages, hours, social links and official phone preserved.
