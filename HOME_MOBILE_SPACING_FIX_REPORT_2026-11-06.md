# Vetifaction — homepage mobile spacing and clipping source update

**Base source:** `Vetifaction_Cumulative_Blog_Readability_Fixed_2026-11-06(1).zip`, directory `Vetifaction_Updated/`. No new site was created. No deployment was performed.

## Findings in actual source and fixes

- The mobile veterinarian-panel heading had a 2.65rem minimum despite a narrow viewport and an `.88` line height; its portrait was shifted 3% right inside an overflow-clipped carousel shell. The heading now scales down fluidly with roomier line height, and the portrait is centered. Carousel outgoing slides still clip locally, and horizontal touch gestures change profiles only when clearly horizontal.
- Mobile sections used 12px, 14px, and 16px outer padding, while the header used 12px and the bottom bar 8px. Updated affected homepage sections, header, mobile menu and bottom action bar to 16px outer gutters. The fixed bar now has safe-area-aware padding, and the body reserves enough bottom space so the footer remains reachable.
- Several component grids used fractional `fr` tracks without explicit zero minimums, which could allow intrinsic-width content to widen a column. Updated the service-area/map, Why Choose and FAQ/How It Works grids with `minmax(0, ...)` tracks and shrinkable nested wrappers. Service-area cards avoid overly tight two-column layouts below 430px; mobile highlight tiles stack icon above text on narrow screens.
- The FAQ dog was intentionally `width:108%` with `max-width:none` inside an `overflow-hidden` panel. On mobile it now stays within the panel width; desktop's approved artwork sizing is preserved. The Greater Houston map uses `object-contain` rather than a cropped `object-cover` in its fixed-ratio frame. The orange How It Works photo no longer loses its bottom to a negative mobile margin. Long headings now have mobile-specific fluid sizes.
- Mobile Quick Services used `item.scrollIntoView()`, which can move ancestor scroll containers and jump the main document. Navigation now uses the track's own `scrollTo()`; slides and the viewport include accessible carousel roles/labels. The FAQ's static and hydrated accordion rows use matching narrow-phone padding.
- Above-the-fold and scrolled homepage reveal wrappers could initially render desktop-scale X translations until the phone media query hydrated, while some parents deliberately clipped. Phone layouts now render those wrappers statically; a narrowly targeted mobile CSS rule neutralizes the server-rendered animation styles before hydration. It does not add global `overflow-x:hidden`. The pre-existing global `overflow-x:clip` rule was not introduced or relied on as a substitute for the element fixes.

## Verification actually performed here

Environment: Node.js **22.16.0**, npm **10.9.2**. Base ZIP CRC inspection: passed. Global TypeScript compiler parsed every modified TSX file with **zero syntax diagnostics**; this is a syntax check, not a full project type check.

**Passed source-level checks:**

- `node scripts/verify-home-mobile-layout.mjs` — 17/17 structural assertions.
- `node scripts/verify-mobile-responsive.mjs` — 16/16 static responsive checks (updated prior 360px assertion to match 430px layout).
- `node scripts/verify-full-responsive-regression.mjs` — 148/148 source checks (3 pre-existing scaffold warnings).
- `node scripts/verify-global-typography.mjs` — passed; fixed historical stale assertions to validate the already self-hosted font CSS instead of removed `next/font` imports.
- `node scripts/verify-home-hero.mjs` — passed.
- `node scripts/validate-global-footer.mjs` — passed.
- `node scripts/verify-contact-phone.mjs` — passed (official +1 (346) 558-0379).
- `node scripts/verify-concierge-spacing.mjs` — passed.
- Five existing `tests/unit/blog-*.test.cjs` — each passed, including the Blog #2 publication guard.
- Source inventory confirms nine mobile-vet city route directories and the existing `/payment-options`, `/concierge`, and dynamic `/blog/[slug]` routes.

**Blocked, NOT passed:**

- `npm ci` cannot fetch npm packages because the environment cannot resolve `registry.npmjs.org`. `npm ci --offline` fails with `ENOTCACHED` for `zod-4.6.7.tgz`. The supplied lockfile and `vendor/minimatch-compat` are unchanged.
- `npm run typecheck` exits 2 because `react`, `next` and other dependency types are unavailable. A complete TypeScript type check **was not possible**.
- `npm run lint` and `npm run build` exit 127 with `next: not found`; dependency install is required.
- `node scripts/verify-city-pages.mjs` and `node --test tests/security/dependency-compat.test.cjs` could not execute due to missing installed packages. They are **not reported as passing**.
- The archive in this task contained source ZIP only; no standalone iPhone screenshot files were available for a pixel-level before/after comparison. Without a running Next.js server, **live DOM overflow measurement, full-width Chromium screenshots, menu/FAQ/swipe interactions, and Safari/WebKit tests could not be performed**. Do not interpret source checks as real-device testing. No Lighthouse or production deployment claim is made.

## Reproduction in an internet-enabled development environment

1. Use Node 22.x/npm 10.x; run `npm ci` in `Vetifaction_Updated/` and preserve the lockfile/vendor package.
2. Run `npm run typecheck`, `npm run lint`, `npm run build`, the source regression scripts, and existing blog/city/security tests.
3. Run the app locally and inspect the whole homepage at **320, 375, 390, 402, 430, 768, 1024, 1440px** after fonts/images load. Measure `document.documentElement.scrollWidth - document.documentElement.clientWidth`, and inspect any overflowing element via `getBoundingClientRect()`; test scrolling, header/menu, both carousels, FAQ open/close, bottom CTA and landscape. Capture before/after real-browser screenshots and test WebKit if available.
4. Confirm local production Blog #2 remains a 404 with draft metadata excluded from listings and sitemap; do not publish without veterinary approval.

The ZIP contains the full original source and all existing public assets, route content, SEO data and compatibility package, plus the listed source updates and this report; generated `node_modules`/`.next` folders are excluded.
