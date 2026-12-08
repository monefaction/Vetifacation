# Vetifaction typography — shared site rules

## Font roles

- **Editorial headings and card headings:** Cormorant Garamond, including `h1`–`h6`, `font-display`, and `font-subheading`.
- **Body copy, card descriptions, lists, forms, and buttons:** Lora via the site-wide `font-body` alias / inherited body font.
- Font definitions live in `app/layout.tsx`, `tailwind.config.ts`, `styles/typography.css`, and the final typography section of `app/globals.css`.

## Responsive sizes

- Heading/title sizes were intentionally **not changed** in this consistency pass.
- Phone-width paragraph and card-copy classes were gently increased where they were unusually small. Tablet/desktop copy below common readability thresholds was also normalized, while retaining the intended visual hierarchy.
- In components, use Tailwind's responsive `text-*` utilities for deliberate role-specific sizes. Prefer consistent **body text about 15–17 px on phones**; use smaller labels only for genuinely secondary metadata.
- Avoid adding blanket `!important` font-size overrides in `app/globals.css`. They conflict with component-level responsive styling.
- Avoid forcing larger font sizes on text positioned absolutely over artwork without checking for overflow.

## Artwork containing text

Some Vetifaction cards are WebP/PNG graphics with text **baked into the image**. CSS cannot change the typography inside those pixels. This pass preserves all uploaded imagery unchanged. To change embedded lettering, update the actual image asset separately, preserving the established Cormorant Garamond-style typography.
