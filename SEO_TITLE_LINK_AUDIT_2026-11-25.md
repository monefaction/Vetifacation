# Vetifaction — title and link audit (2026-11-25)

Base: Vetifaction_Cumulative_GTM_Homepage_SEO_Canonical_Updated_2026-11-25.zip.

## Changes
- Five service routes used a title already containing Vetifaction with the shared `%s | Vetifaction` template. Removed the embedded brand and kept the locality/service intent; the root template now supplies the brand once. Hospice and wellness titles were reordered for a natural Houston phrase. No page URLs, headings, canonical settings, descriptions, GTM or service content changed.
- Removed the three footer links to unfinished, empty privacy/terms/accessibility routes. Replaced them with a clearly labeled link to the existing contact page for policy and accessibility inquiries. Unfinished routes remain noindex and excluded from the sitemap. This is not a replacement for approved legal policies; publish those and restore footer links when approved.
- Added `npm run check:seo-source` to audit source title resolution, current public article/category inventory, route and literal fragment references, and data-derived city/category relationships. JSON results are in `verification/seo-source-audit-2026-11-25.json`.
- Added `npm run check:seo-live -- https://vetifaction.com` to check rendered titles on sitemap URLs and HTTP status/fragment targets of HTML anchor links one hop from sitemap pages. External URLs are inventoried, not fetched. This is a server-rendered HTML smoke audit, not a browser crawler.

## Results and limits
- 33 route titles checked, including 25 indexable titles: no exact duplicate title and no repeated brand remaining in the source audit.
- 288 internal literal/data-derived references, 65 distinct link strings (including query strings and fragments); zero source audit issues. 125 dynamic expressions inventoried; only selected data-derived relationships resolved. 20 external literal URLs inventoried; their HTTP status not verified.
- 17 relevant existing source regression tests passed; shared footer, phone and hours checks passed. Both new scripts passed Node syntax checks.
- Node 22.16.0 / npm 10.9.2. `npm ci` failed because registry DNS resolution returned EAI_AGAIN. The dependency compatibility suite could not load dependencies. Production build, full typecheck, and rendered/live audit not verified. Live audit attempt also returned EAI_AGAIN. Do not treat these source checks as proof that every runtime URL works.
- No dependencies added; existing lockfile preserved. No node_modules included.
