# Vetifaction security patch — verification and limitations (2026-10-20)

## This is NOT a verified all-clear

This is a **conservative security-remediation candidate**, not a claim that all 11 reported vulnerabilities have been removed. It keeps Next.js 15 and Tailwind CSS 3 to avoid an untested major-version migration and layout changes.

### What is fixed / targeted

- Keeps Next.js **15.5.28** and `eslint-config-next` **15.5.28**.
- Forces the `postcss` version resolved under `next` to **8.5.23** with the existing scoped npm override.
- Pins the root development `postcss` to **8.5.23** as a defense against older lockfiles.
- Adds *failing* audit gates (production and full) that do not suppress findings.
- No actual site UI, CSS, service, booking, sitemap, article or CMS source is changed.

### Still unresolved

- `npm audit` reported 11 vulnerabilities (3 moderate, 8 high), primarily through Tailwind 3, file globbing, `braces`, `postcss-nested` and `eslint-config-next` tooling.
- The `braces` advisory GHSA-vfj7-8cjw-p6xm **has no patched npm version as of 2026-10-20**. It is impossible to remediate by selecting a nonexistent `braces` patch. An upstream upgrade/replacement is required.
- `npm audit fix --force` suggested Next.js 16 and Tailwind CSS 4; both are breaking changes and Tailwind 4 requires CSS/PostCSS migration. Do not perform this on the approved design without a reviewed and browser-tested migration.
- The prior user's production audit reported two linked findings (Next/PostCSS). The scoped override targets that chain. **Its effectiveness must be confirmed on an installed dependency tree.**

### Windows PowerShell commands (in extracted `hospice_work`)

```powershell
npm install
npm run security:verify
node tests/unit/blog-search-filter-pagination.test.cjs
npm run typecheck
npm run build
```

Any failed security gate means the patch is not yet verified clean in that scope; do not deploy or describe it as resolved. Unlike a blanket `npm audit fix --force`, these audit commands do not change your dependencies. `npm install` resolves and installs dependencies and produces `package-lock.json` on your computer. Review the lockfile, then commit it only after build and browser QA are clean.

**Smoke-test in browser** at localhost:3000: `/`, `/blog`, `/blog/category/pet-health-wellness` (and the other five categories), `/sitemap.xml`, `/favicon.ico` and `/icon.png`. Verify 390, 768 and 1440px layouts and public booking links.

### Full-resolution path (not applied here)

1. Migrate away from affected Tailwind 3 tooling to a maintained compatible chain (likely Tailwind 4), preserving config themes, custom colors, plugins and dynamic classes. Upgrade package-specific dependencies to patched versions as supported by audit.
2. Resolve/replace the unpatched `braces` dependency (or remove every dependency tree path importing it).
3. Generate a reproducible lockfile using npm with network access, confirm `npm audit` **and** `npm audit --omit=dev` both exit zero, then test lint, typecheck, build and actual responsive browser visuals before considering production deploy.
4. Production deployment is a separate explicit decision. Never disable audit/suppress advisories solely to show 0 warnings.
