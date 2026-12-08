# Technician profiles update — 2026-11-11

Base: Vetifaction_Cumulative_Cherry_Calculator_2026-11-11.zip.

Added Victoria and the second supplied technician to the homepage and About Us, with complete supplied bios and compressed WebP photos. The second technician's name has not been supplied; her heading is Veterinary Technician. No name or credentials were invented. No existing technician sample profiles were found in this source.

Removed sample-review notices and badges. Placeholder testimonial entries remain in source but are excluded from public display; no fabricated review is presented as a verified client review.

Existing pages and assets preserved, including Cherry integration. No deployment performed.

Validation: clean npm install with Node 22/npm 10; TypeScript, lint, production build passed. Chromium checks on homepage and About Us at 320, 375, 390, 430, 768, 1024, 1440px: two profiles, full second bio, loaded images, no technician-section overflow and no page JavaScript errors. Browser emulation only, not physical iPhone testing. No new Lighthouse score measured.

## Changed existing files
- app/_components/HomeReviewCard.tsx
- app/_components/HomeReviews.tsx
- app/_components/HomeReviewsSlider.tsx
- app/_components/HomeReviewsStaticPreview.tsx
- app/page.tsx
- app/about/_components/AboutContent.tsx

## Added implementation files
- components/TechnicianTeam.tsx
- components/technician-team.module.css
- data/technicians.ts
- public/images/team/victoria.webp
- public/images/team/veterinary-technician-pets.webp
