# Vetifaction Font Optimization Report

## Scope
Font-loading optimization only. Approved typography, font families, visual hierarchy, font sizes, line heights, desktop layout, and content were not redesigned.

## Fonts retained
- Body/copy: Lora
- Editorial/headings/subheadings: Cormorant Garamond

## Before
`app/layout.tsx` loaded four explicit normal-style weights for each family:
- Lora: 400, 500, 600, 700
- Cormorant Garamond: 400, 500, 600, 700

Both already used `next/font/google` and `display: "swap"`.

## Usage audit
- Lora needs the 400–700 range: 400 is the body/default copy weight and 500/600/700 are used by utility classes.
- Cormorant Garamond editorial text uses 500, 600 and 700. No authored `font-normal`, `font-light`, or 400-weight Cormorant usage was found.
- Existing `font-extrabold` / `font-black` utilities continue to resolve against the heaviest available family face as they did before; Cormorant Garamond's source family tops out at 700.
- No runtime `fonts.googleapis.com` / `fonts.gstatic.com` stylesheet chain, custom `@font-face`, or external font `@import` was found.

## After
The same two approved families remain on `next/font/google`, but use variable weight ranges:
- Lora: `weight: "400 700"`
- Cormorant Garamond: `weight: "500 700"`

Both now explicitly use:
- `style: "normal"`
- `display: "swap"`
- `preload: true`
- `adjustFontFallback: true`
- the existing CSS variables (`--font-lora`, `--font-cormorant`)

This avoids declaring separate static weight files while preserving every authored weight currently used by the UI.

## CLS protection
- `adjustFontFallback: true` keeps Next.js metric-adjusted fallback behavior enabled.
- Existing explicit heading line-heights, clamps, and containers were not changed.
- Existing fallback stacks (`Georgia, serif`) were preserved.
- No font-size, tracking, or typography class changes were made.

## Files changed
- `app/layout.tsx`
- `FONT_OPTIMIZATION_REPORT.md` (this report)

## Validation
- External font stylesheet chain audit: none found.
- Approved font-family CSS variables remain unchanged.
- Typography CSS and Tailwind font-family mappings remain unchanged.
- `npm install` / production build verification was attempted, but dependency installation did not complete within the execution window; therefore production build is not claimed as PASS.
