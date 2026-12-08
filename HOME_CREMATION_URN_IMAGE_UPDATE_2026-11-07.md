# Homepage Cremation & Aftercare Card Image Update — 2026-11-07

## Scope

Updated the **existing** homepage services card in both the mobile horizontal service carousel and desktop grid. The card now uses the supplied beige paw-print memorial urn with white lily instead of the previous cat illustration. No other service imagery or Cremation & Aftercare page content was changed.

## Files changed

- `data/services.ts`: maps the homepage Cremation & Aftercare service to the new image.
- `app/_components/QuickServiceCard.tsx`: supplies accurate alt text and image dimensions, and gives the urn cutout its own responsive pop-out positioning so its lid rises above the inset frame.
- `public/images/home/care-stage/aftercare-urn-lily.webp`: optimized, transparent WebP from the user's uploaded urn/lily cutout (902 × 725). The original source cutout was not overwritten.
- `HOME_CREMATION_URN_IMAGE_UPDATE_2026-11-07.md`: change summary and verification status.

The orange card, badge, headline, description, CTA, service route and other image cards are unchanged. Existing mobile image loading rules remain in place.

## Testing / constraints

Source-level asset and component checks, relevant existing regression scripts, and full cumulative archive integrity are run separately and reported in the answer. Full Next.js build and real-device screenshot tests are not claimed unless successfully run in this environment. Production deployment was not performed.

## Tests actually run

- `node scripts/verify-home-cremation-card.mjs` — passed.
- `node scripts/verify-home-hero.mjs` — passed.
- `node scripts/verify-home-mobile-layout.mjs` — 17/17 source checks passed.
- `node scripts/verify-mobile-loading.mjs` — 13/13 source checks passed.
- `node scripts/verify-mobile-responsive.mjs` — 16/16 source checks passed.
- `node scripts/verify-full-responsive-regression.mjs` — 148/148 source checks passed, three pre-existing scaffold warnings.
- `node scripts/validate-global-footer.mjs` — passed.
- `node scripts/verify-contact-phone.mjs` — passed.
- `node scripts/verify-concierge-spacing.mjs` — passed.
- `node --test tests/unit/blog-*.test.cjs` — 5 test suites passed.
- Modified TSX was parsed with TypeScript 5.8.3 without syntax errors.
- Visual composition of the isolated card (not a full running Next.js page) was rendered by Chromium at 310px, 375px, 430px, 768px, and 1440px viewport widths; at all preview widths the urn lid rose above the inner image frame and the lily remained clear of the card heading.
- `npm ci --offline --ignore-scripts --no-audit --no-fund` — failed because the `zod@4.6.7` tarball is not cached. Consequently, a full Next.js build, live-page Lighthouse test, and real-device Safari test were **not** run.
- Full cumulative ZIP path, CRC, preservation, and exclusion verification — run when packaging.

## Manual acceptance before production deployment

With dependencies installed on Node 22/npm 10, start the project, inspect the homepage slider and desktop services grid at 320px, 375px, 390px, 430px, 768px, 1024px, and 1440px widths, and verify that the picture does not overlap the text or carousel controls. Deployment is intentionally not part of this change.
