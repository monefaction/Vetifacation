# Vetifaction — Facebook and Instagram links (2026-11-07)

## Source and scope

This update is based on `Vetifaction_Cumulative_Cremation_Card_Urn_Updated_2026-11-07.zip` (not an older Hostinger package). The confirmed user-provided links are:

- Facebook: `https://www.facebook.com/profile.php?id=61595603895562`
- Instagram: `https://www.instagram.com/vetifaction/`

## Implementation

- Added `config/social.ts` as a single source of truth for both official URLs. They no longer depend on missing environment variables. The Facebook `id=` value is required to identify the profile, not a tracking parameter.
- Global utility/announcement bar: the two icons now link to the user-supplied accounts. Unconfigured placeholder icons no longer appear. An optional YouTube link still appears if `NEXT_PUBLIC_YOUTUBE_URL` is set to an HTTPS URL.
- Global footer: icons and accessible link labels use the same central URLs. Because the shared footer and header are rendered by the App Router root layout, they cover all website pages.
- Mobile navigation: added visible Facebook and Instagram links under booking.
- Contact page: added an accessible "Follow Vetifaction" area.
- Organization and VeterinaryCare JSON-LD: added `sameAs` references to those profiles to associate Vetifaction branding with the supplied social URLs.
- `.env.local.example`: documented that Facebook and Instagram no longer need deployment variables.

All existing route source, images, lockfile, vendor compatibility package, homepage spacing, speed, cremation image, SEO, payment, Concierge, city and blog content are retained. This update is not a deployment.

## Verification

Run in Node 22.x:

```bash
node --disable-warning=ExperimentalWarning scripts/verify-social-profiles.mjs
node scripts/validate-global-footer.mjs
node scripts/verify-contact-phone.mjs
node scripts/verify-home-mobile-layout.mjs
node scripts/verify-mobile-loading.mjs
node scripts/verify-full-responsive-regression.mjs
node --test tests/unit/blog-editorial-draft.test.cjs
```

Actual results and limits are reported in the final message. No live social-profile account ownership, live deployment, or real-device/iPhone testing is inferred from source checks.

## Results in this environment

Node.js v22.16.0, npm 10.9.2.

Passed (all exit 0): `verify-social-profiles`, `validate-global-footer`, `verify-contact-phone` (403 authored files), `verify-home-mobile-layout` (17/17), `verify-mobile-loading` (13/13 source assertions), `verify-full-responsive-regression` (148/148, three existing warnings), `verify-mobile-responsive` (16/16), `verify-concierge-spacing`, `verify-home-cremation-card`, and all five `tests/unit/blog-*.test.cjs` suites. TypeScript parser diagnostics for all six changed/new TS(X) files: 0.

Unavailable/failed due to missing dependencies: `npm ci --offline` reported `ENOTCACHED` for `zod@4.6.7`; `verify-city-pages` could not find `react`. Therefore full type-check, Next.js lint, production build, Lighthouse, and live-browser visual verification are **not reported as passing**. Nothing was deployed.

## File inventory

Existing files modified:

- `.env.local.example`
- `components/layout/AnnouncementBar.tsx`
- `components/layout/SiteFooter.tsx`
- `components/layout/MobileNavigation.tsx`
- `app/contact/_components/ContactDetails.tsx`
- `lib/seo/structured-data.ts`

New files:

- `config/social.ts`
- `scripts/verify-social-profiles.mjs`
- `SOCIAL_LINKS_UPDATE_2026-11-07.md`
