# Vetifaction security verification — run in a separate extracted STAGING folder only.
# This script does not modify application source. npm ci changes node_modules only.
$ErrorActionPreference = "Stop"
Set-Location (Resolve-Path (Join-Path $PSScriptRoot "../.."))
if (-not (Test-Path "package.json") -or -not (Test-Path "package-lock.json")) {
  throw "Missing package.json / package-lock.json. Do not deploy."
}
# Check project runtime FIRST; on an unsupported runtime npm would install but peer
# resolution and build could be misleading. Hostinger uses Node 22, NOT Node 24.
$nodeMajor = & node -p "process.versions.node.split('.')[0]"
if ($LASTEXITCODE -ne 0 -or "$nodeMajor" -ne "22") {
  throw "Wrong Node.js runtime. This project requires Node 22.x. Current: $(& node --version). Switch to Node 22 with nvm-windows (nvm install 22; nvm use 22), open a fresh terminal, then rerun. No files were changed by this verifier."
}
Write-Host "Running Vetifaction staging checks on Node $(& node --version), npm $(& npm --version)." -ForegroundColor Cyan
Write-Host "NOTE: Tailwind 3 declares selector-parser ^6.x, while security override installs 7.1.6. npm ls may report invalid peer ranges. That is a REAL compatibility exception, not a vulnerability clearance." -ForegroundColor Yellow

$failed = [System.Collections.Generic.List[string]]::new()
function Invoke-Check([string]$Title, [string]$Exe, [string[]]$Arguments) {
  Write-Host "`n== $Title ==" -ForegroundColor Cyan
  & $Exe @Arguments
  $status = $LASTEXITCODE
  if ($status -ne 0) {
    Write-Host "FAIL: $Title (exit $status)" -ForegroundColor Red
    $script:failed.Add("$Title (exit $status)")
    return
  }
  Write-Host "PASS: $Title" -ForegroundColor Green
  return
}
# Reproducible lockfile install: do not silently regenerate the lockfile during QA.
Invoke-Check "Clean dependency installation (npm ci)" npm @("ci", "--no-audit")
if ($failed.Count -gt 0) { throw "npm ci failed. Review lockfile/registry connectivity. Do not deploy this archive." }
# Keep npm ls as a STRICT check. A failed check is recorded rather than ignored,
# while later tests still run so the developer sees all remaining blockers at once.
Invoke-Check "npm dependency graph validity" npm @("ls", "next", "postcss", "postcss-selector-parser", "eslint")
Invoke-Check "Security package preflight" npm @("run", "security:preflight")
Invoke-Check "Tailwind/PostCSS compatibility compile" node @("scripts/security/verify-css-compatibility.mjs")
Invoke-Check "Production dependency audit" npm @("audit", "--omit=dev")
Invoke-Check "Complete dependency audit" npm @("audit")
Invoke-Check "TypeScript typecheck" npm @("run", "typecheck")
Invoke-Check "Lint" npm @("run", "lint")
Invoke-Check "Production build" npm @("run", "build")
Invoke-Check "Blog search and filters" node @("tests/unit/blog-search-filter-pagination.test.cjs")
Invoke-Check "Blog featured/sidebar" node @("tests/unit/blog-featured-sidebar.test.cjs")
Invoke-Check "Blog latest articles" node @("tests/unit/blog-latest-sidebar-refinement.test.cjs")
Invoke-Check "Blog full-page QA" node @("tests/unit/blog-full-page-qa.test.cjs")
Invoke-Check "Responsive source checks" node @("scripts/verify-full-responsive-regression.mjs")
Invoke-Check "Mobile source checks" node @("scripts/verify-mobile-responsive.mjs")
Invoke-Check "Shared footer" node @("scripts/validate-global-footer.mjs")
Write-Host "`n== Final staging status ==" -ForegroundColor Cyan
if ($failed.Count -gt 0) {
  Write-Host "FAILED CHECKS: $($failed.Count)" -ForegroundColor Red
  foreach ($name in $failed) { Write-Host " - $name" -ForegroundColor Red }
  throw "Staging verification incomplete; do NOT deploy this ZIP. The report above includes each blocker."
}
Write-Host "Automated staging checks PASS. Real browser comparison and Hostinger security re-scan still required before production approval." -ForegroundColor Green
