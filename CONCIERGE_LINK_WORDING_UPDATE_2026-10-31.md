# Concierge booking link and website wording — 2026-10-31

Both requested edits are integrated into the latest complete cumulative source.

- All “Request a Concierge Service” / compact “Request Concierge” actions now use https://vet.digitail.io/clinics/vetifaction through the existing booking configuration. This covers header, mobile navigation, sticky action, hero and final CTA. Labels and styling are preserved.
- Removed “and” / “&” between “Mobile” and “In-Home” in 28 occurrences across 15 authored files. Includes announcement bar, home hero, mobile menu, footer, Contact page, FAQs, city content, structured data and SEO descriptions/titles. Historical reports remain untouched.
- Previous Payment Options, responsive, security and performance changes are preserved. No dependency or lockfile changes.

Validation performed using Node 22.x: fresh npm ci, production build including TypeScript, lint, footer lock, phone consistency, Concierge spacing, and full npm audit all passed. Audit reported zero vulnerabilities. Browser checks passed for Concierge and Contact at 320, 390, 768 and 1440px, including the open mobile menu: all matching Concierge buttons have the exact approved URL, old wording is absent, and no document overflow or runtime errors were detected. These are local tests; no live deployment, real appointment submission, new Lighthouse measurement or repository-wide formatting check was performed.

ZIP integrity and original-file preservation verified. All original 1,092 files are retained. Unchanged files are byte-identical to the input ZIP. Reports and checks are included in verification/concierge-link-wording-2026-10-31.

Changed source files:
- `app/_components/HomeHero.tsx`
- `app/about/page.tsx`
- `app/concierge/_components/ConciergeHero.tsx`
- `app/concierge/_components/ConciergeSections.tsx`
- `app/contact/_components/ContactDetails.tsx`
- `app/contact/_components/EmergencyBoundaryNotice.tsx`
- `app/contact/page.tsx`
- `app/hospice-palliative-care/_components/hospiceFaqData.ts`
- `app/layout.tsx`
- `components/buttons/BookingButton.tsx`
- `components/layout/AnnouncementBar.tsx`
- `components/layout/MobileNavigation.tsx`
- `components/layout/SiteFooter.tsx`
- `components/locations/EditorialCityPage.tsx`
- `config/seo.ts`
- `config/site.ts`
- `data/editorial-city-pages.ts`
- `data/home-faqs.ts`
