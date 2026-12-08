# Vetifaction homepage service cards: order without visible numbering

Based on Vetifaction_Cumulative_Home_Services_Reordered_2026-10-28.zip.

The homepage care cards retain this order, but **titles do not show 1., 2., 3., etc.**:

- In-Home Euthanasia
- Cremation & Aftercare
- Hospice & Palliative Care
- Senior Care
- All other services in their existing order

Modified `QuickServiceCard.tsx`: removes a leading numeric enumerator from the
rendered title if anyone accidentally includes it in the data later.

Modified `QuickServicesMobileSlider.tsx`: changes its visible numeric progress
counter to "Explore all services". Mobile navigation controls and pagination
dots remain operational.

The shared service order is still governed by `homepageServices` in
`data/services.ts`. No design, images, booking links, routes, or footer changes.

Verification: archived source strings, card order, footer source preservation,
and ZIP integrity. Production build not run during this change.
