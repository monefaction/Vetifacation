# Cumulative mobile responsiveness and security fixes — 2026-10-31

## Mobile fixes

- Fixed the sticky booking button overflowing 320px and 390px viewports. Two shrinkable columns, wrapped full labels, and 48px minimum targets keep both actions visible.
- Added bottom safe-area padding and matching document spacing for devices with home indicators.
- Constrained the mobile menu to the small viewport height, including landscape; menu scrolling stays inside the panel.
- Reduced compact brand spacing on <=360px screens so fallback fonts cannot push the menu button outside the screen while web fonts load.
- Added shrinkable text/grid tracks, heading wrapping, and explicit hero/CTA pet aspect ratios. Existing page sections, images, desktop design, and phone/booking links remain.
- Preserved all seven previous performance edits (SVG arrows and Home prefetch controls).

## Dependency security

The reproduced starting audit was 24 findings: 4 low, 18 moderate, 2 high.
After updates, both full and production npm audit commands report **0 vulnerabilities** as of this verification. This means no known advisories in those audit results; it is not a guarantee against future disclosures.

| Package | Updated version |
|---|---|
| Zod | 4.6.7 |
| React Hook Form resolvers | 7.0.0 |
| Resend | 6.37.0 |
| follow-redirects | 1.16.2 |
| @react-email/render (transitive) | 2.2.0 |
| Patched upstream minimatch | 11.0.1 |

Next.js 15.5.28, Tailwind 3, existing React and page architecture are retained. No `npm audit fix --force`, advisory suppression, or disabled lint/build checks were used.

### Lint-tool compatibility

Existing ESLint 8/plugins expect a callable CommonJS minimatch export and glob 7 segment metadata. `vendor/minimatch-compat` adapts those interfaces to upstream minimatch 11.0.1; every pattern match delegates to the patched implementation. It is a project-maintained adapter, not an upstream release or a renamed vulnerable implementation. The upstream npm alias remains in the lockfile/audit tree. Keep the vendor directory when deploying. A clean `npm ci`, real lint/build, and compatibility tests passed. Local link targets in the lockfile are relative to the project root for portable extraction.

## Verification

- Node 22.23.0 and npm 10 used.
- Fresh `npm ci`: PASS. Existing deprecated-tool notices remain; these are distinct from the zero advisory count.
- Production build: PASS, including generated routes, TypeScript and Next lint checks.
- Explicit TypeScript and lint scripts: PASS.
- Full and production security audit scripts: PASS, zero findings in each.
- Four security compatibility tests: PASS (legacy/new matcher and glob discovery, valid/invalid form schemas, Zod resolver field errors, mocked Resend HTML/text and idempotency). No real email was sent.
- Footer lock, phone consistency, Concierge spacing scripts: PASS.
- Browser checks: PASS at 320, 360, 390, 430, 667, 700, 701, 768, 900, 901, 1024, 1440px. Checks include initial DOM and loaded layout, delayed font/image responses on phones, menu opening/closing, 390px portrait-to-landscape rotation, 125% root text size, all lazy images after scrolling, and browser errors.
- No detected horizontal overflow, broken images, or runtime errors in final browser checks. Menu panels fit inside tested short viewports.
- Observed maximum initial-load layout-shift sum under forced loading delays: 0.0527. This is a browser PerformanceObserver measurement, not a new Lighthouse score. Font swap may still cause small reflow; no universal zero-shift or all-device guarantee is claimed.
- Route verification: all 15 tested existing URLs return HTTP 200, including Payment Options, Home, Concierge, Contact, service areas, sitemap and all nine city pages.
- Repository-wide `format:check`: fails on existing/mixed formatting; see log. No unrelated repository-wide formatting changes were made.
- No live hosting deployment, real iPhone/Safari test, live email/SMS delivery, or new Lighthouse performance-score measurement in this pass. Chromium viewport emulation is not a substitute for all physical devices.

## Archive recovery and preservation

The saved Mobile Performance ZIP was truncated at 77,063,524 bytes and lacked its central directory. Recovered its first 989 complete entries and verified each entry's CRC. All seven code differences from the prior complete Payment Options ZIP were present and recovered. Restored the remaining unchanged files from that complete ZIP (SHA-256 `759de0f6e832f308689152089aea1b5f612691068971049e02e7a6222d52daf1`). No missing site pages or assets were recreated from guesses.

This new archive contains all 1,067 original complete-project files plus new tests, adapter and reports. All original files outside the change list below remain byte-identical to the complete source ZIP. Build output, installed node modules, and temporary caches are excluded. ZIP CRC and source preservation checks pass.

## Changed files (including retained performance changes)

- `app/globals.css`
- `app/payment-options/page.tsx`
- `app/payment-options/payment-options.module.css`
- `components/layout/BrandLogo.tsx`
- `components/layout/DesktopNavigation.tsx`
- `components/layout/FooterNavigation.tsx`
- `components/layout/MobileNavigation.tsx`
- `components/layout/MobileStickyCTA.tsx`
- `components/layout/SiteFooter.tsx`
- `components/layout/SiteHeader.tsx`
- `components/layout/TabletNavigation.tsx`
- `package-lock.json`
- `package.json`
- `scripts/security/verify-audit.mjs`

New source/test files: `vendor/minimatch-compat/package.json`, `vendor/minimatch-compat/index.cjs`, `vendor/minimatch-compat/README.md`, `tests/security/dependency-compat.test.cjs`.

## Run from a fresh extracted folder

Use Node.js 22.x and run `npm ci`, `npm run security:audit:full`, then `npm run build` and `npm start` from `Vetifaction_Updated`. Do not reuse the old node_modules folder or replace the supplied lockfile. Configure the existing environment variables separately for real email/SMS services.

Advisory references: https://github.com/advisories/GHSA-g3hv-75wg-m249 ; https://github.com/advisories/GHSA-mrhx-c7xc-m3w5 ; https://github.com/advisories/GHSA-mrwp-f3q8-3g9p .
