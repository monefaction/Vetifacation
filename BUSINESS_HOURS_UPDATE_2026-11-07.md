# Vetifaction — Business Hours Update (2026-11-07)

**Source of truth:** `Vetifaction_Cumulative_Social_Links_Updated_2026-11-07.zip`.

## Updated business hours

- New published business hours: **8:00 AM – 5:00 PM**.
- Central `data/business.ts`: `opens: "08:00"`, `closes: "17:00"`, display label `8:00 AM – 5:00 PM`.
- Shared homepage hours card, homepage FAQ/contact card, announcement bar, footer and Contact page continue to read this central configuration. No duplicated header/footer components were added.
- All nine city-page authored `Listed hours` strings were synchronized; city-page rendering already uses the central label as a safeguard.
- Added `openingHoursSpecification` to the VeterinaryCare JSON-LD schema, using the central opening and closing times. **No day-of-week schedule was supplied, so no weekdays were invented.**
- Removed the now-out-of-hours `5:00 PM – 8:00 PM` visit-request selection. Existing three daytime selections and Flexible remain. Existing server validation automatically uses the same enum.

## Changed files

1. `data/business.ts`
2. `data/editorial-city-pages.ts`
3. `types/form.ts`
4. `lib/seo/structured-data.ts`

## New files

1. `scripts/verify-business-hours.mjs`
2. `BUSINESS_HOURS_UPDATE_2026-11-07.md`

## Notes

- No external booking provider availability or calendar hours were changed. Update those independently if needed.
- Historical reports and verification snapshots were not rewritten; they document earlier states, not current website copy.
- No live website deployment was attempted.
- See actual tool-check results in the assistant's delivery message. Source-level assertions do not replace production build, browser tests or verification of live deployment.

## Verification performed in this update

- `node scripts/verify-business-hours.mjs`: PASS; 366 authored source files scanned.
- `node scripts/validate-global-footer.mjs`: PASS.
- `node scripts/verify-contact-phone.mjs`: PASS; 404 authored files scanned.
- `node scripts/verify-social-profiles.mjs`: PASS.
- `node scripts/verify-home-mobile-layout.mjs`: PASS 17/17.
- `node scripts/verify-mobile-loading.mjs`: PASS 13/13 (source-level, not Lighthouse).
- `node scripts/verify-full-responsive-regression.mjs`: PASS 148/148 source assertions, 3 preexisting scaffold-route warnings.
- `node scripts/verify-concierge-spacing.mjs`: PASS.
- `node scripts/verify-home-cremation-card.mjs`: PASS.
- `node --test tests/unit/blog-*.test.cjs`: PASS 5/5 test files.
- `npm ci --offline --ignore-scripts --no-audit --no-fund`: FAILED (`ENOTCACHED` for `zod@4.6.7`). No Next.js production build or full TS/lint/browser testing was possible. Node.js v22.16.0, npm v10.9.2.
