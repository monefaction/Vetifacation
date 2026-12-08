# Vetifaction — Homepage Service Cards Reordering

Source: `Vetifaction_Cumulative_Cypress_Windows_Build_Repair_2026-10-28.zip` (latest available cumulative source).

## Requested order (homepage only)

1. In-Home Euthanasia
2. Cremation & Aftercare
3. Hospice & Palliative Care
4. Senior Care
5. Wellness Care
6. Sick Pet Care
7. In-Home Diagnostics

This order is shared by desktop/tablet cards and mobile swipe slider (including its positional counter, next/previous buttons, and pagination). New service entries outside the top four will automatically follow them in the service catalog's existing order. The original service catalog order, routes, content, branding, images, booking URLs, global footer and all nine city pages were preserved.

## Source changes

- `data/services.ts` adds `homepageServices`, a specific four-service priority order followed by all remaining services.
- `app/_components/QuickServices.tsx` renders the ordered list on larger screens.
- `app/_components/QuickServicesMobileSlider.tsx` uses the same ordered list on mobile, for rendering, navigation bounds, and pagination.

## Tests actually run (Node.js 22.16.0, npm 10.9.2)

- Existing 4 Node.js unit-test files: PASS.
- Global footer lock validation: PASS.
- Standalone strict TypeScript type check of `data/services.ts`: PASS.
- TypeScript compiler syntax diagnostics for all three changed TS/TSX files: PASS.
- Runtime assertions for 7 service IDs, uniqueness, intended order, unchanged base catalog, and both responsive components using shared order: PASS.
- ZIP byte-level integrity and original assets preservation: verified after packaging.

Complete Next.js production build and browser tests were not performed because dependencies are not installed in this environment. The previous production build issue is not claimed resolved by this change.
