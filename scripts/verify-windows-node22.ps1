# Run from Windows PowerShell: powershell -ExecutionPolicy Bypass -File .\scripts\verify-windows-node22.ps1
# The script stops on error; it does not modify project dependencies or package-lock.json.
$ErrorActionPreference = "Stop"
Set-Location (Resolve-Path (Join-Path $PSScriptRoot ".."))

$nodeVersion = (& node --version).Trim()
if ($LASTEXITCODE -ne 0 -or $nodeVersion -notmatch '^v22\.') {
  throw "Vetifaction requires Node.js 22.x. Found $nodeVersion. Install and select Node 22 before running this script."
}

$npmVersion = (& npm --version).Trim()
if ($LASTEXITCODE -ne 0 -or $npmVersion -notmatch '^10\.') {
  throw "Use npm 10.x with the project lockfile. Found $npmVersion. Node 22.16.0 comes with npm 10.9.2."
}

Write-Host "Using Node $nodeVersion and npm $npmVersion" -ForegroundColor Green

function Invoke-Checked([string]$Description, [scriptblock]$Command) {
  Write-Host "`n==> $Description" -ForegroundColor Cyan
  & $Command
  if ($LASTEXITCODE -ne 0) { throw "$Description failed (exit code $LASTEXITCODE). See the output above." }
}

Invoke-Checked "Install exact locked dependencies" { npm ci --no-audit --no-fund }
Invoke-Checked "TypeScript check" { npm run typecheck }
Invoke-Checked "Footer design validation" { npm run check:footer-lock }
Invoke-Checked "Production build" { npm run build }

Write-Host "`nInstall, TypeScript, footer validation and production build succeeded." -ForegroundColor Green
Write-Host "Run 'npm run start' to test the production site at http://localhost:3000."
