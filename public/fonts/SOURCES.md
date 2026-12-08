# Self-hosted existing fonts

These are the exact Lora and Cormorant Garamond WOFF2 files emitted by the successful Next.js build of this site's existing Google Fonts configuration. No replacement typeface or font redesign was introduced. Original weights, Unicode ranges, font-display behavior, and fallback size/ascent/descent metrics are retained in styles/fonts.css.

The Latin subsets are preloaded by app/layout.tsx. Other subsets remain available on demand. Local hosting removes build-time dependence on Google Fonts response formatting and availability.

Upstream font licenses:
- https://github.com/google/fonts/tree/main/ofl/lora (Lora-OFL.txt)
- https://github.com/google/fonts/tree/main/ofl/cormorantgaramond (Cormorant-Garamond-OFL.txt)
