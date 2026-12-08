# Vetifaction — Windows build and Hostinger handoff

## Why `npm ci` failed on the reported Windows machine

The reported environment used Node.js `v24.12.0` with npm `11.6.2`, while this project requires Node **22.x** and its lockfile was validated against npm **10.9.2**. npm 11 reported `EUSAGE`, including an `@emnapi/wasi-threads` lockfile resolution mismatch. PostCSS peer-resolution lines are warnings, not the immediate `npm ci` failure.

The project now includes `.nvmrc` and `packageManager`/`engines` guidance. No Next.js, React, PostCSS, or other dependency was upgraded or force-repaired. The existing lockfile is preserved.

## On Windows PowerShell

Install Node **22.16.0** from the official Node.js installer, or use **nvm-windows** (if installed):

```powershell
nvm install 22.16.0
nvm use 22.16.0
node -v
npm -v
```

Expected: `v22.16.0` and npm `10.9.2` (or another compatible npm 10.x). **Close and reopen PowerShell** if it still finds Node 24; `where.exe node` can help identify the current executable. nvm-windows `nvm use` may require Administrator permissions.

From the folder containing `package.json`, run:

```powershell
# Optional clean-up of previous Node 24 generated files
Remove-Item -Recurse -Force node_modules,.next -ErrorAction SilentlyContinue
npm ci
npm run typecheck
npm run check:footer-lock
npm run build
npm run start
```

Or run the verification script, which stops at the first error:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\verify-windows-node22.ps1
```

Then visit `http://localhost:3000`. Do not run `npm install` simply to suppress `EUSAGE` without reviewing lockfile changes, and do not run `npm audit fix --force`.

## Deployment

Deploy **full project source**, not just `.next` or `public`, using a Hostinger Next.js/Node.js Web App configured for Node 22. Ensure `package.json` is at the configured project root. Keep credentials in Hostinger environment settings and check contact-form integrations before going live.

The source ZIP intentionally excludes generated `.next` and `node_modules` directories. Contact APIs require Node.js server functionality; static-only `public_html` hosting will not run them.

## Verification performed for this source handoff

On Node 22.16.0 / npm 10.9.2, `npm ci --dry-run --offline --ignore-scripts` successfully validated the existing lockfile (506 dependencies). That **does not** mean a full clean install or production build succeeded. A real `npm ci` still needs working npm registry access. Never deploy before successful local/hosting build and browser testing.
