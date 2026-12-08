# Cherry calculator integration — 2026-11-11

## Source and scope
Base: Vetifaction_Cumulative_Mobile_Desktop_Speed_Optimized_2026-11-08.zip,
confirmed by the user as the latest available source.
Source SHA-256: 1d17446374a506f0f9f7f2c810feaab69bbd2742df2b829e13e69aa376a3cfc2.
Original archive: 1,197 entries. No original files removed.

Existing files changed:
- app/payment-options/page.tsx
- app/payment-options/payment-options.module.css

New implementation files:
- app/payment-options/CherryCalculator.tsx
- app/payment-options/cherry-calculator.module.css

Reference and verification files are under docs/cherry/.

## Implementation
The embedded calculator follows the financing cards and disclosure, before
Responsible Financial Planning. Existing hero, insurance steps, cards, all 12
FAQs, CTA, header/footer, metadata, canonical and route remain. Two FAQ answers
and the financing disclosure clarify the supplied Cherry merchant configuration
without claiming credit approval or confirmed CareCredit participation.

The supplied _hw("init", configuration, ["calculator"]) integration is used.
All merchant variables are retained, including the example purchase amount 750.
Only the calculator module is requested; no floatingEstimator, duplicate hero,
how-it-works or FAQ modules are enabled. The original supplied scripts, including
the optional floating estimator, remain in merchant-embed-reference.txt for
reference only; they are not executed or imported.

Cherry's official script is loaded with next/script, after hydration, only from
/payment-options. A single retained DOM mount avoids duplicate initialization
when navigating away and back. If the script finishes while the route is absent,
Cherry's calculator render command restores the mount when returning. That
command was verified in the official widget.js fetched during implementation;
no destroy API is assumed. The widget retains its state between visits in one
browser document. Its script and internal listeners remain loaded after a first
visit, but no calculator or floating CTA is displayed on other routes.

Brand styles: primaryColor #E35E21, secondaryColor #E35E2110. Montserrat is not
present in this source, so the existing self-hosted Lora font is reused. The large
sample Google Fonts stylesheet is omitted. No new npm dependency is required.
The original server-rendered text remains accessible independently of the widget.
Loading space is reserved and a delayed/error message is provided if it cannot
mount. Amounts/terms are calculated by Cherry, never simulated locally.

Cherry's shipped #widgets-container uses minimum widths and viewport-relative
mobile widths. Scoped container overrides fit it into this page without hiding
or clipping overflow. No arbitrary fixed height is imposed on the calculator.
These overrides should be rechecked if Cherry changes its third-party markup.

## Verification
Node v22.23.4 / npm 10.9.9.
Dependency installation, TypeScript, lint, production build and preservation
results are recorded in verification-summary.json and the accompanying logs.
The Next lint deprecation warning is informational; no lint errors were reported.

Browser verification is NOT completed. Managed preview injects
`next dev --host 127.0.0.1 --port 4173 --strictPort`, which this Next.js CLI rejects
with `unknown option '--host'`. No unrelated application configuration was
changed to accommodate the preview infrastructure. Accordingly, the actual
Cherry mount, calculation interactions, runtime console, client-side navigation,
and visual/overflow checks at 320, 375, 390, 430, 768, 1024 and 1440px are unverified.
The build-generated /payment-options HTML and route manifest were checked;
that is not a claim of a successful live HTTP or browser test.

The official widget.js URL returned HTTP 200 during inspection. This verifies
script availability only, not merchant activation or successful financing results.
No Lighthouse run was performed and no performance score is claimed.

## Hostinger deployment and remaining checks
Use the existing Node.js application deployment process, with Node 22.x and
npm 10.x. Upload this cumulative source, install with `npm ci`, build with
`npm run build`, and start with the existing `npm start`/Hostinger configuration.
Preserve production environment variables. Do not treat this as a static-only
public_html upload; the existing application uses the Next.js server.

Before relying on the calculator in production:
1. Open /payment-options on the actual production domain; confirm estimates
   load, change the example amount and confirm Cherry updates the results.
2. Visit another internal page and return via Next.js navigation, including back
   and forward. Confirm a single calculator and no floating estimator.
3. Check all seven requested viewport widths, mobile menu and fixed call/book bar.
4. Check browser console/network for merchant configuration or API errors. If
   Cherry reports a disabled merchant or domain restriction, ask Cherry support
   to activate vetifaction-pllc and confirm the production domain. Such a
   restriction has not been established by these source/build checks.
5. Do not submit a financing application merely to test the page. Vetifaction
   does not make approval decisions; the $750 value is not a service quote.

This ZIP has not been deployed to the live website.
