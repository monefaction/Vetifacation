# Vetifaction — Point 11 Redirect / Server / Network Audit

## Scope

Audit only: document latency, redirects, middleware, canonical-domain consistency, homepage server work, and critical request chains. Booking, payments, forms, analytics, and SEO behavior were not changed without verification.

## Verified source findings

### Redirects and middleware

- No `middleware.ts` / `middleware.js` exists in the project.
- `next.config.ts` defines no `redirects()` and no `rewrites()`.
- No `redirect()`, `permanentRedirect()`, or `NextResponse.redirect()` is used by public page code.
- Internal navigation points directly to active routes; no links to the removed `/pricing`, `/urgent-same-day-vet-visits`, or `/veterinary-services` pages were found.
- Therefore there is no verified application-level redirect chain to remove.

### Canonical domain

The source consistently treats `https://www.vetifaction.com` as the canonical origin:

- `data/business.ts` → `website: "https://www.vetifaction.com"`
- `config/site.ts` derives `siteConfig.url` from that value.
- root `metadataBase`, sitemap, robots, canonical helpers, Website schema, Organization/LocalBusiness data use the same canonical source or same origin.
- `.env.local.example` also declares `NEXT_PUBLIC_SITE_URL=https://www.vetifaction.com`.

No canonical-domain code was changed because live redirect behavior could not be verified from this execution environment.

### Homepage document/server work

The homepage is source-level static-renderable:

- `app/page.tsx` contains no `fetch()`, database/API call, `cookies()`, `headers()`, `connection()`, `unstable_noStore()`, or `force-dynamic` directive.
- Root layout contains static metadata, static structured data, header/footer and fonts; it performs no network API request before rendering.
- Stripe, Resend and Twilio code is isolated to request-driven API/payment/notification paths and is not imported by the homepage render path.
- Contact/visit/payment `fetch()` calls are user-action driven, not initial document dependencies.

No forced dynamic/static directive was added because the current source already qualifies for Next.js static prerendering and adding one would not remove a verified request-time dependency.

### Critical request chain

After Points 2–10, the source-level first-render chain is intentionally short:

1. HTML document
2. root Next/Tailwind CSS needed to style first paint
3. two approved self-hosted `next/font` families needed by visible hero copy
4. the single prioritized Home hero LCP background
5. framework/client JS for interactive enhancement/hydration

There is no source-level analytics, chat, map, booking iframe, remote stylesheet or third-party script in this first-render chain.

Noncritical review/FAQ interactions and below-fold imagery were already deferred in Point 10.

## Hostinger-only items that still require live verification

Hostinger/CDN/DNS can add redirects before the Next.js application receives a request. Source inspection cannot prove whether these entry points currently use zero, one, or multiple hops:

- `http://vetifaction.com/`
- `https://vetifaction.com/`
- `http://www.vetifaction.com/`
- `https://www.vetifaction.com/`

The desired canonical destination, based on the existing SEO configuration, is:

`https://www.vetifaction.com/`

Each non-canonical variant should reach it in **one redirect maximum**. Avoid sequences such as HTTP → HTTPS non-www → HTTPS www.

Document latency can also be affected by Hostinger reverse proxy/CDN cache state, Node process cold starts, DNS/TLS negotiation, and deployment configuration. Those cannot be safely changed from application source without a live trace.

## Added deployment audit utility

`scripts/audit-hosting-network.mjs` was added. It does not run in production and does not affect the website. Run after deployment:

```bash
node scripts/audit-hosting-network.mjs
```

It traces the four domain entry points, reports redirect hop count and response timing, checks final origin against the canonical source value, and surfaces `cache-control`, `server`, `via`, `age`, and `x-powered-by` headers.

## Runtime code changes

**None.**

This is intentional. No unnecessary application redirect, middleware hop, initial homepage API call, or third-party first-render dependency was verified, so adding/removing runtime behavior would be speculative and could break SEO, booking, payment, or hosting behavior.

## Build status

The project archive contains no `node_modules` and no lockfile. Prior build attempts in this environment were blocked by npm registry/DNS availability. A production build is therefore not claimed as PASS here.

After deployment/dependency availability, run:

```bash
npm install
npm run build
node scripts/audit-hosting-network.mjs
```

Then re-run Hostinger/PageSpeed on a fresh deployment/CDN cache.
