# Vetifaction — Node 22 / npm 10 setup compatibility update

## Baseline
`Vetifaction_Cumulative_Cypress_All_9_Cities_Updated_2026-10-27.zip` — complete nine-city source. No city, footer, blog, booking, CSS, contact, or asset changes were made in this update.

## User's Windows error
The reported system used Node 24.12.0 and npm 11.6.2 although the project requires Node >=22 <23. `npm ci` rejected package-lock resolution with `EUSAGE` around `@emnapi/wasi-threads`; the PostCSS peer lines were warnings. The posted `npm run typecheck` showed no errors.

## Changes
- Added `.nvmrc` for Node 22.16.0.
- Declared `packageManager: npm@10.9.2` and npm engine `>=10 <11` in package.json to communicate the tested toolchain.
- Added `scripts/verify-windows-node22.ps1` to verify Node/npm versions and stop on failed npm ci, typecheck, footer validation or build.
- Added `WINDOWS_HOSTINGER_BUILD_SETUP.md` with Windows/Hostinger commands and deployment cautions.
- **Did not alter** package-lock.json or force-update any dependencies, since the original lock was validated successfully under the intended npm version.

## Actual checks on Node v22.16.0 / npm 10.9.2
- Original extracted ZIP CRC: PASS.
- `npm ci --dry-run --offline --ignore-scripts --no-audit --no-fund`: PASS (506 package resolution entries); this validates lock consistency, **not** installed packages.
- `node --test tests/unit/*.cjs`: PASS (4 test files, 69 assertions).
- `node scripts/validate-global-footer.mjs`: PASS.
- Real `npm ci --no-audit --no-fund --fetch-retries=0 --fetch-timeout=6500`: BLOCKED by `EAI_AGAIN` DNS/network resolution of `registry.npmjs.org`; npm printed `Exit handler never called!` afterwards. This is an environment network restriction, not confirmed app compilation error.
- Full `tsc --noEmit`, lint, `next build`, production HTTP/browser tests: NOT VERIFIED in this update because clean dependency installation could not complete. The user-provided Windows terminal log separately shows `npm run typecheck` exited with no diagnostic lines.
- Windows PowerShell helper: written and statically inspected; not executed on Windows from this Linux environment.

## Local next step
Install/select Node 22.16.0 and npm 10.x on Windows, then run `npm ci`, `npm run typecheck`, `npm run build`, `npm run start` in the folder containing `package.json`. Use `WINDOWS_HOSTINGER_BUILD_SETUP.md`. Do not deploy until the build and live route checks pass.
