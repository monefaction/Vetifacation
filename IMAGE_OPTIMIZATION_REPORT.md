# Vetifaction Image Optimization Report

## Summary

- Optimized referenced raster assets: **68**
- Optimized assets total: **81.02 MB → 11.13 MB**
- Savings across optimized assets: **69.90 MB (86.3%)**
- Dimensions/crops were preserved for every converted asset.
- Next.js image delivery is configured for AVIF first, WebP fallback, and mobile-specific responsive candidate widths.
- Every `next/image` instance now includes a `sizes` hint; `fill` images retain stable parent sizing.
- Existing vector icons rendered by Lucide remain SVG. Tiny custom raster icons were not auto-vectorized because tracing them could change the approved artwork.

## Optimized assets

| Original | Old | New | New size | Saved | Dimensions |
|---|---:|---|---:|---:|---:|
| `/images/about/beliefs/belief-decisions-people.png` | 186.2 KB | `/images/about/beliefs/belief-decisions-people.webp` | 65.1 KB | 65.1% | 1034x682 |
| `/images/about/beliefs/belief-listen-ear.png` | 148.7 KB | `/images/about/beliefs/belief-listen-ear.webp` | 47.3 KB | 68.2% | 826x923 |
| `/images/about/beliefs/belief-look-search.png` | 134.4 KB | `/images/about/beliefs/belief-look-search.webp` | 39.2 KB | 70.9% | 1005x1169 |
| `/images/about/beliefs/belief-understand-document.png` | 128.9 KB | `/images/about/beliefs/belief-understand-document.webp` | 35.3 KB | 72.6% | 788x807 |
| `/images/about/clinical-foundation/clinical-10-plus.png` | 223.3 KB | `/images/about/clinical-foundation/clinical-10-plus.webp` | 58.4 KB | 73.9% | 1098x982 |
| `/images/about/clinical-foundation/clinical-chronic.png` | 269.1 KB | `/images/about/clinical-foundation/clinical-chronic.webp` | 109.4 KB | 59.3% | 1681x696 |
| `/images/about/clinical-foundation/clinical-complex.png` | 261.2 KB | `/images/about/clinical-foundation/clinical-complex.webp` | 109.5 KB | 58.1% | 1735x791 |
| `/images/about/clinical-foundation/clinical-foundation-label.png` | 259.8 KB | `/images/about/clinical-foundation/clinical-foundation-label.webp` | 145.5 KB | 44.0% | 1239x1177 |
| `/images/about/clinical-foundation/clinical-senior.png` | 291.3 KB | `/images/about/clinical-foundation/clinical-senior.webp` | 116.1 KB | 60.2% | 1625x839 |
| `/images/about/hero/healthier-happier-at-home.png` | 582.0 KB | `/images/about/hero/healthier-happier-at-home.webp` | 255.7 KB | 56.1% | 1448x1086 |
| `/images/about/hero/orbit-frame.png` | 818.9 KB | `/images/about/hero/orbit-frame.webp` | 95.0 KB | 88.4% | 1448x1086 |
| `/images/about/hero/paw-badge.png` | 1584.9 KB | `/images/about/hero/paw-badge.webp` | 129.0 KB | 91.9% | 1254x1254 |
| `/images/about/home-context/connect-heart.png` | 321.9 KB | `/images/about/home-context/connect-heart.webp` | 37.9 KB | 88.2% | 1254x1254 |
| `/images/about/home-context/eat-bowl.png` | 210.8 KB | `/images/about/home-context/eat-bowl.webp` | 37.5 KB | 82.2% | 1254x1254 |
| `/images/about/home-context/live-leaf.png` | 206.9 KB | `/images/about/home-context/live-leaf.webp` | 43.8 KB | 78.8% | 1254x1254 |
| `/images/about/home-context/move-home.png` | 440.6 KB | `/images/about/home-context/move-home.webp` | 87.5 KB | 80.1% | 1254x1254 |
| `/images/about/home-context/rest-moon.png` | 188.9 KB | `/images/about/home-context/rest-moon.webp` | 31.2 KB | 83.5% | 1254x1254 |
| `/images/about/human-side/aqua-blob.png` | 427.2 KB | `/images/about/human-side/aqua-blob.webp` | 45.0 KB | 89.5% | 1380x911 |
| `/images/about/life-around-patient/vet-cat-circle.png` | 2404.8 KB | `/images/about/life-around-patient/vet-cat-circle.webp` | 318.3 KB | 86.8% | 1254x1254 |
| `/images/about/origin-story/real-homes.png` | 318.3 KB | `/images/about/origin-story/real-homes.webp` | 140.8 KB | 55.8% | 1448x1086 |
| `/images/about/origin-story/same-great-pets.png` | 358.2 KB | `/images/about/origin-story/same-great-pets.webp` | 160.3 KB | 55.2% | 1448x1086 |
| `/images/about/origin-story/story-cat.png` | 1920.0 KB | `/images/about/origin-story/story-cat.webp` | 328.4 KB | 82.9% | 1122x1402 |
| `/images/about/origin-story/story-dog.png` | 2075.3 KB | `/images/about/origin-story/story-dog.webp` | 320.0 KB | 84.6% | 1122x1402 |
| `/images/about/origin-story/story-shapes.png` | 714.8 KB | `/images/about/origin-story/story-shapes.webp` | 80.7 KB | 88.7% | 1448x1086 |
| `/images/about/team-founder/founder-obaid.png` | 1970.6 KB | `/images/about/team-founder/founder-obaid.webp` | 194.6 KB | 90.1% | 1122x1402 |
| `/images/about/team-founder/founder-orbs.png` | 1439.0 KB | `/images/about/team-founder/founder-orbs.webp` | 97.8 KB | 93.2% | 1254x1254 |
| `/images/about/team-founder/team-emily.png` | 1907.9 KB | `/images/about/team-founder/team-emily.webp` | 186.7 KB | 90.2% | 1122x1402 |
| `/images/about/team-founder/team-james.png` | 1938.1 KB | `/images/about/team-founder/team-james.webp` | 175.7 KB | 90.9% | 1122x1402 |
| `/images/about/team-founder/team-michael.png` | 1866.3 KB | `/images/about/team-founder/team-michael.webp` | 161.0 KB | 91.4% | 1122x1402 |
| `/images/about/team-founder/team-obaid.png` | 1967.4 KB | `/images/about/team-founder/team-obaid.webp` | 187.7 KB | 90.5% | 1122x1402 |
| `/images/about/team-founder/team-sarah.png` | 1919.0 KB | `/images/about/team-founder/team-sarah.webp` | 181.3 KB | 90.6% | 1122x1402 |
| `/images/contact/calendar-check.png` | 1330.1 KB | `/images/contact/calendar-check.webp` | 146.9 KB | 89.0% | 1254x1254 |
| `/images/contact/calendar-clock.png` | 856.0 KB | `/images/contact/calendar-clock.webp` | 98.3 KB | 88.5% | 1254x1254 |
| `/images/contact/dog.png` | 2938.8 KB | `/images/contact/dog.webp` | 521.6 KB | 82.3% | 1122x1402 |
| `/images/contact/email.png` | 1325.5 KB | `/images/contact/email.webp` | 125.3 KB | 90.5% | 1254x1254 |
| `/images/contact/emergency.png` | 801.3 KB | `/images/contact/emergency.webp` | 137.1 KB | 82.9% | 1254x1254 |
| `/images/contact/location-paw.png` | 719.7 KB | `/images/contact/location-paw.webp` | 87.0 KB | 87.9% | 1254x1254 |
| `/images/contact/pets.png` | 2059.6 KB | `/images/contact/pets.webp` | 371.9 KB | 81.9% | 1122x1402 |
| `/images/contact/phone.png` | 772.2 KB | `/images/contact/phone.webp` | 229.0 KB | 70.3% | 1254x1254 |
| `/images/contact/vet-dog.png` | 2435.6 KB | `/images/contact/vet-dog.webp` | 323.4 KB | 86.7% | 1122x1402 |
| `/images/cremation-aftercare/paths/communal-family.png` | 346.9 KB | `/images/cremation-aftercare/paths/communal-family.webp` | 64.7 KB | 81.3% | 1254x1254 |
| `/images/doctor/doctor-obaid-ullah-cat-cutout.png` | 2419.5 KB | `/images/doctor/doctor-obaid-ullah-cat-cutout.webp` | 325.7 KB | 86.5% | 1254x1254 |
| `/images/home/care-stage/aftercare-cat.png` | 2125.4 KB | `/images/home/care-stage/aftercare-cat.webp` | 372.8 KB | 82.5% | 1254x1254 |
| `/images/home/care-stage/diagnostics-cat.png` | 1942.5 KB | `/images/home/care-stage/diagnostics-cat.webp` | 350.8 KB | 81.9% | 1254x1254 |
| `/images/home/care-stage/euthanasia-comfort-dog.png` | 1850.1 KB | `/images/home/care-stage/euthanasia-comfort-dog.webp` | 312.0 KB | 83.1% | 1254x1254 |
| `/images/home/care-stage/hospice-cat.png` | 2755.0 KB | `/images/home/care-stage/hospice-cat.webp` | 496.3 KB | 82.0% | 1254x1254 |
| `/images/home/care-stage/senior-dog.png` | 2448.2 KB | `/images/home/care-stage/senior-dog.webp` | 428.5 KB | 82.5% | 1254x1254 |
| `/images/home/care-stage/sick-pet-cat.png` | 2236.9 KB | `/images/home/care-stage/sick-pet-cat.webp` | 408.8 KB | 81.7% | 1254x1254 |
| `/images/home/care-stage/wellness-dog.png` | 1388.6 KB | `/images/home/care-stage/wellness-dog.webp` | 233.7 KB | 83.2% | 1254x1254 |
| `/images/home/cta-cat-cutout.png` | 1990.7 KB | `/images/home/cta-cat-cutout.webp` | 348.9 KB | 82.5% | 1122x1402 |
| `/images/home/faq-dog-cutout.png` | 1465.5 KB | `/images/home/faq-dog-cutout.webp` | 225.0 KB | 84.6% | 1448x1086 |
| `/images/home/hero-premium/icon-heart-paw.png` | 938.1 KB | `/images/home/hero-premium/icon-heart-paw.webp` | 95.9 KB | 89.8% | 1254x1254 |
| `/images/home/hero-premium/icon-medical-cross.png` | 825.3 KB | `/images/home/hero-premium/icon-medical-cross.webp` | 81.0 KB | 90.2% | 1254x1254 |
| `/images/home/hero-premium/icon-stethoscope.png` | 885.5 KB | `/images/home/hero-premium/icon-stethoscope.webp` | 80.1 KB | 91.0% | 1254x1254 |
| `/images/home/hero-veterinarian-golden-retriever.png` | 246.7 KB | `/images/home/hero-veterinarian-golden-retriever.webp` | 29.3 KB | 88.1% | 443x330 |
| `/images/home/how-it-works-vet-dog-premium.png` | 2605.6 KB | `/images/home/how-it-works-vet-dog-premium.webp` | 319.6 KB | 87.7% | 1122x1402 |
| `/images/home/team-profile-backgrounds/team-profile-bg-01-teal.png` | 1894.1 KB | `/images/home/team-profile-backgrounds/team-profile-bg-01-teal.webp` | 57.6 KB | 97.0% | 1672x941 |
| `/images/home/team-profile-backgrounds/team-profile-bg-02-sage.png` | 1979.6 KB | `/images/home/team-profile-backgrounds/team-profile-bg-02-sage.webp` | 55.8 KB | 97.2% | 1672x941 |
| `/images/home/team-profile-backgrounds/team-profile-bg-03-blue.png` | 1975.5 KB | `/images/home/team-profile-backgrounds/team-profile-bg-03-blue.webp` | 55.2 KB | 97.2% | 1672x941 |
| `/images/home/team-profile-backgrounds/team-profile-bg-04-orange.png` | 1978.7 KB | `/images/home/team-profile-backgrounds/team-profile-bg-04-orange.webp` | 63.0 KB | 96.8% | 1672x941 |
| `/images/home/team-profile-backgrounds/team-profile-bg-05-gold.png` | 1866.0 KB | `/images/home/team-profile-backgrounds/team-profile-bg-05-gold.webp` | 63.4 KB | 96.6% | 1672x941 |
| `/images/hospice/final-cta/same-love-more-good-days.png` | 637.3 KB | `/images/hospice/final-cta/same-love-more-good-days.webp` | 248.0 KB | 61.1% | 1122x1402 |
| `/images/hospice/planning/planning-mobile-background.png` | 2158.8 KB | `/images/hospice/planning/planning-mobile-background.webp` | 43.9 KB | 98.0% | 941x1672 |
| `/images/locations/service-area-map.png` | 2053.8 KB | `/images/locations/service-area-map.webp` | 278.8 KB | 86.4% | 1672x941 |
| `/logo/vetifaction-final-mark-header.png` | 493.5 KB | `/logo/vetifaction-final-mark-header.webp` | 128.6 KB | 73.9% | 1200x927 |
| `/logo/vetifaction-final-mark.png` | 566.8 KB | `/logo/vetifaction-final-mark.webp` | 117.9 KB | 79.2% | 1335x1031 |
| `/images/about/beliefs/belief-individual-heart.png` | 109.1 KB | `/images/about/beliefs/belief-individual-heart.webp` | 38.8 KB | 64.4% | 905x718 |
| `/images/doctor/doctor-obaid-ullah-cat-concept.png` | 60.5 KB | `/images/doctor/doctor-obaid-ullah-cat-concept.webp` | 8.9 KB | 85.3% | 171x171 |

## Delivery changes

- `next.config.ts`: AVIF + WebP output formats, 30-day optimized-image cache, and mobile QA widths (320/360/375/390/412/430/480 etc.).
- `next/image` `sizes`: all 251 image components now declare an explicit responsive/fixed size hint.
- Decorative hero artwork no longer consumes unnecessary preload priority on About, Diagnostics, and Hospice where it was not the primary visual.
- Home hero pet image quality changed from 100 to 88; other explicit `quality={100}` overrides in photo/editorial sections were normalized to 88–90 to avoid oversized Next.js derivatives while keeping premium visual quality. The previously optimized LCP background remains priority-loaded at quality 82.
- Added missing metadata icons (`/icon.png`, `/apple-icon.png`, `/favicon.ico`) from the existing Vetifaction mark so metadata no longer references absent files.