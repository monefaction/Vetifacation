# External links follow-up — 2026-11-25

Base: cumulative GTM, homepage SEO, titles and broken-link source ZIP. No original external link was confirmed 404/410, so no approved destination was deleted or substituted.

- Monefaction, pharmacy, Gateway PDF: direct retrieval unavailable. Preserve exact approved links. Pharmacy URL now shared across home/header/tablet navigation; home pharmacy CTA includes contact fallback. Memorial PDF retained; Gateway official family resources (https://www.gatewayservicesinc.com/gateway-for-families) and contact fallback added.
- AAHA three exact pages returned 403 on direct automated fetch but all three appeared in the search index. Keep original authoritative citations. Both relevant articles now additionally reference the matching PubMed record (https://pubmed.ncbi.nlm.nih.gov/27685363/), not a replacement for original citations. Draft status unchanged.
- Facebook and Instagram automated retrieval throttled; preserve approved profiles, global rendering and sameAs. Manual browser confirmation required.
- npm run check:seo-external audits external literal URLs from source inventory using GET, follows redirects and distinguishes 404/410, access restrictions, server and network errors. HTTP success is not content or human-browser verification. Exit codes: 0 HTTP success for all; 1 at least one 404/410; 2 unverified/other failure. Run after npm ci. No third-party HTTP checks run during website render.
- Source audit: 33 titles, 25 indexable, 22 external literal URLs, zero issues. All 19 selected unit tests passed, modified TS/TSX syntax parsed, social profile and footer checks passed. Direct DNS lookup failed and full external audit timed out in this environment. Production build and live crawl not verified. No new dependencies.
