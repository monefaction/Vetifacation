# Vetifaction — Dr. Obaid Ullah photo consistency update (2026-11-13)

The user uploaded `doctor-obaid-ullah-cat-cutout.jpg` showing Dr. Obaid Ullah holding a tabby cat. The project already contained a **matching photo with the same pose** as a transparent, optimized WebP cutout. The uploaded JPEG has a solid black background, while the matching existing WebP has a transparent background, so the WebP was selected as the approved canonical photo for on-site display to preserve the cream and teal design.

Canonical source: `/images/doctor/doctor-obaid-ullah-cat-cutout.webp` (original existing optimized RGBA WebP).

## Changed source references
- `data/doctor.ts`: added `doctor.image` as the centralized reference.
- `app/_components/HomeTeamProfileSlider.tsx`: first veterinarian carousel profile uses `doctor.image`.
- `app/about/_components/AboutContent.tsx`: About Us founder portrait uses `doctor.image`.
- `app/about/_components/FounderLetter.tsx`: founder letter portrait uses `doctor.image`.
- `app/about/_components/aboutData.ts`: archived/alternate About team data points to `doctor.image`.
- `data/images.ts`: `siteImages.doctor` uses `doctor.image` with accurate alt text.

## Removed unused old Dr. Obaid photos
- `/images/about/team-founder/founder-obaid.webp` (different portrait)
- `/images/about/team-founder/team-obaid.webp` (different portrait)
- `/images/doctor/doctor-obaid-ullah-cat-concept.webp` (different scene)

Generic veterinarian/service illustrations were NOT altered. Technician photos (Laura, Victoria, Jamie and Sam) and all other site pages were preserved.

## Validation
A source-level scan should show no remaining references to the retired assets, and all Dr. Obaid portrait refs should point to the canonical image.
