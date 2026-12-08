# Vetifaction mobile homepage loading optimization — 2026-11-06

## Scope and source

- Updated **Vetifaction_Cumulative_Home_Mobile_Spacing_Fixed_2026-11-06.zip** (`Vetifaction_Updated/`).
- No new site, no deployment. All source ZIP entries retained, original images retained, package.json, lockfile and vendor unchanged.
- This is a source-level performance optimization, **not a validated Lighthouse speed increase**. The live site may run a different deployed build.

## Observed causes and mitigations

1. **Critical hero image loaded with normal/lazy priority** through `ViewportImage`; decorative background was preloaded at high priority. On both mobile and desktop, hero pet images are now loaded eagerly with high fetch priority, with mutually exclusive mobile/desktop responsive-image preload hints. The decorative hero background remains eager but is lower priority.
2. **Full-size artwork used as input for mobile and icons:** the dog-and-cat mobile hero is now a separate transparent WebP at up to 860px wide, retaining the original desktop source. The three 1,254px decorative hero icons now use 160px transparent WebP variants, served directly without per-request image re-encoding. The shared logo similarly uses a 240px transparent WebP variant. Original assets remain intact.
3. **Offscreen mobile service carousel images:** initially only the first two image elements render. The image for the active/neighboring service loads as the visitor swipes or navigates; the full text/links always remain available. Desktop cards are unchanged.
4. **Offscreen carousel CPU/network:** the veterinarian profile carousel pauses autoplay when outside a near-viewport IntersectionObserver region or when its tab is hidden; manual controls and swiping remain intact.
5. **Repeat visits:** immutable caching is applied to content-hashed self-hosted fonts; 24-hour cache with revalidation to non-hashed public images, logos, icons and patterns. Effectiveness also depends on Hostinger or any CDN respecting these Next.js headers.

## Measured asset *input* sizes (not Lighthouse network waterfall)

| Asset | Original size | Optimized variant | Relative reduction |
|---|---:|---:|---:|
| Mobile dog-and-cat hero WebP | 329,502 B | 196,390 B | 40% |
| Hero icon: heart/paw | 98,162 B | 5,138 B | 95% |
| Hero icon: medical cross | 82,918 B | 4,428 B | 95% |
| Hero icon: stethoscope | 81,992 B | 4,172 B | 95% |
| Shared header/footer logo | 131,722 B | 13,652 B | 90% |

**Do not interpret raw source-asset sizes as downloaded bytes or percent faster loading:** the prior build already used Next/Image dynamic responsive optimizations. These sizes measure local asset files only. No before/after mobile performance score, LCP, CLS, INP, TTFB, Speed Index, or total network bytes has been measured in a browser for the updated build.

## Checks executed

- Node `v22.16.0`, npm `10.9.2`.
- `node scripts/verify-mobile-loading.mjs`: **PASS 13/13** source assertions; WebP size comparisons passed.
- `node scripts/verify-home-hero.mjs`: **PASS** (prior test expectation updated to match correct LCP priority).
- `node scripts/verify-full-responsive-regression.mjs`: **PASS 148/148** static checks, 3 known scaffold warnings (privacy/terms/accessibility). This is not a browser test.
- `node scripts/verify-mobile-responsive.mjs`: **PASS 16/16** static checks.
- `node scripts/verify-home-mobile-layout.mjs`: **PASS 17/17** static checks.
- `node --test tests/unit/blog*.test.cjs`: **PASS 5/5** blog test files including blog draft isolation.
- `node scripts/validate-global-footer.mjs`, `node scripts/verify-contact-phone.mjs`, `node scripts/verify-concierge-spacing.mjs`: **PASS**.
- `node scripts/verify-city-pages.mjs`: **BLOCKED** (missing React dependencies; existing files/routes preserved and static responsive suite checked routes).
- `npm ci --offline --no-audit --no-fund`: **BLOCKED** `ENOTCACHED`: `zod@4.6.7` unavailable offline and npm registry inaccessible from this environment.
- `npm run typecheck`: **NOT VERIFIED** due missing React, Next, zod, Node types and other dependencies (multiple errors reflect missing node_modules).
- Production Next build, lint, Lighthouse, browser network waterfall, real iPhone/Safari and WebKit: **NOT RUN**, because dependencies could not be installed. Chromium is present but the project could not be started.

## Follow-up acceptance testing on a connected Node 22 / npm 10 machine

1. `npm ci`, `npm run typecheck`, `npm run build`, and any local lint/test scripts. Do not change lockfile/vendor to bypass the installation issue.
2. Run the built app locally, and check mobile 320/375/390/402/430px plus tablet/desktop. Verify LCP hero preloads have matching mobile/desktop image URLs, and **only one** media-query variant is requested per device.
3. Use Chrome DevTools/Lighthouse mobile throttling on the **same local build** before and after optimization for comparable LCP, FCP, TBT, Speed Index and network transfer. Validate menu, carousel controls and swipe, fixed CTA, FAQs, images and layout at device widths.
4. After explicit deployment approval, repeat PageSpeed Insights mobile on the actual deployed URL to obtain a verifiable score and Core Web Vitals data. No deployment was made here.
