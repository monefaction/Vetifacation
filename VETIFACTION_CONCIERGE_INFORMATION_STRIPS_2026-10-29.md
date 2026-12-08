# Concierge — Information Strips, Section Update (2026-10-29)

## Cumulative source
Latest Concierge Full Redesign ZIP, retaining its hero, page sections, navigation, official number +1 (346) 558-0379 and all nine city routes.

## Scope completed
- The first diagnostics strip now has two distinct rounded desktop panels with a gap, matching the reference's layout.
- Replaced the previous 286 × 94 cropped diagnostic image with the supplied 1896 × 829 WebP; photo uses Next Image with responsive object-cover and an accessible alt description.
- Rebalanced spacing, backgrounds, legibility and responsive mobile stacking, with a small paw badge on the image.
- The second client/non-client strip retains the supplied copy and gains stronger visual layout and decorative botanical leaf.
- Optimized four separately supplied transparent service icons to 320px WebP and included them under `public/images/concierge/service-icons/` for the subsequent card-section pass. The four existing card visuals have NOT been modified in this section-specific update.

## Validation
- Verify `npm run check:footer-lock`, `npm run check:phone`, unit tests, `npm run typecheck`, `npm run build` with Node 22/npm 10.
- No claim of full production build or browser validation until run successfully.
