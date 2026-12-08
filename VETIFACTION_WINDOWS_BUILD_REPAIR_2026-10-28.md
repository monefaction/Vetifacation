# Vetifaction Windows build repair — 2026-10-28

## Source of truth
Based on `Vetifaction_Cypress_Node22_Npm10_Setup_Fixed_2026-10-28.zip`.
All nine city pages, components, styles, images, and booking configurations are retained.

## User-provided Windows log
- `npm ci`: succeeded, installed 447 packages, with engine warning because computer still ran Node v24.12.0/npm v11.6.2.
- `npm run typecheck`: completed without TypeScript errors.
- `npm run check:footer-lock`: false positive `app\\layout.tsx renders/imports SiteFooter`.
- `npm run build`: compiled and validated TypeScript, then failed while resolving Next.js internal `/_document` page.
- `socket hang up`/`ECONNRESET`: transient connection warnings in the build; not the terminal fatal error.
- `npm audit`: reported five vulnerabilities including one high; review production impact before launch, do not blindly force upgrades.

## Actual changes in this cumulative update
1. `scripts/validate-global-footer.mjs`: normalize the route path across Windows/POSIX before checking root layout, preventing a false duplicate-footer report on Windows.
2. `scripts/prepare-production-build.mjs`: require Node 22 and remove stale `.next` build output before starting a production build.
3. `package.json`: change build to run the safe prebuild guard before `next build`.

No dummy `pages/_document.tsx` was added. This is an App Router project, so adding a Pages Router document without proof could cause unrelated behavior.

## Exact commands on Windows PowerShell
Install Node.js v22.16.0 (official Windows installer), fully exit PowerShell, and open it again.
Run these commands from the directory containing `package.json`:

```powershell
node -v
npm -v
where.exe node
where.exe npm
npm ci
npm run typecheck
npm run check:footer-lock
npm run build
npm run start
```

Expected Node.js version: `v22.x.x`; expected npm major: `10`.
Do not run `npm audit fix --force` without investigating compatibility.

If `/_document` still fails after this clean Node 22 build, save the full new build log and check the Next.js internal generated page manifest:
```powershell
Test-Path .next\server\pages-manifest.json
if (Test-Path .next\server\pages-manifest.json) { Get-Content .next\server\pages-manifest.json }
npm ls next
```
Report these results to diagnose the remaining build issue; the source repair does not guarantee that it is fixed.

## Verification performed in this workspace
- Node.js 22.16.0 / npm 10.9.2 available.
- Footer validation: PASS on Linux; Windows-style route normalization statically verified.
- Prepare-production-build guard: PASS using Node 22.
- Both touched JavaScript files: `node --check` PASS.
- Four existing focused node unit test files: PASS.
- Full `npm ci`: not possible due npm registry connection timeout.
- Full `npm run build`, full typecheck, browser QA: NOT verified here.
