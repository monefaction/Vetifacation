/**
 * Security verification for the Vetifaction dependency tree. This script never
 * changes dependencies or suppresses advisories; it exits non-zero on any
 * unresolved vulnerability in the selected scope.
 *
 * Usage:
 *   npm run security:preflight
 *   npm run security:audit:production
 *   npm run security:audit:full
 */
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const scope = process.argv[2] ?? 'full';
if (!['full', 'production', 'preflight'].includes(scope)) {
  console.error('Usage: node scripts/security/verify-audit.mjs [preflight|production|full]');
  process.exit(2);
}
const localRequire = createRequire(resolve(process.cwd(), 'package.json'));
function pkgVersion(name, relativeTo = null) {
  try {
    const loader = relativeTo ? createRequire(relativeTo) : localRequire;
    return JSON.parse(readFileSync(loader.resolve(`${name}/package.json`), 'utf8')).version;
  } catch { return null; }
}
function triplet(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:$|[-+])/.exec(version ?? '');
  return match?.slice(1).map(Number) ?? null;
}
function atLeast(version, minimum) {
  const actual = triplet(version); const expected = triplet(minimum);
  if (!actual || !expected) return false;
  for (let i = 0; i < 3; i++) {
    if (actual[i] > expected[i]) return true;
    if (actual[i] < expected[i]) return false;
  }
  return true;
}
function preflight() {
  const declared = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8'));
  const lockPath = resolve(process.cwd(), 'package-lock.json');
  const issues = [];
  const localModulesExist = existsSync(resolve(process.cwd(), 'node_modules', 'next', 'package.json'));
  if (!localModulesExist) issues.push('Project-local npm dependencies missing; run npm ci (do not use globally installed packages).');

  // A later patched 8.x release must remain valid; do not hardcode one exact patch number.
  if (declared.dependencies?.next !== '15.5.28') issues.push('Next.js framework pin was changed unexpectedly.');
  if (!atLeast(declared.overrides?.next?.postcss, '8.5.23') || !declared.overrides.next.postcss.startsWith('8.')) {
    issues.push('Scoped Next.js PostCSS override must be patched 8.x (>=8.5.23).');
  }
  if (!atLeast(declared.devDependencies?.postcss, '8.5.23') || !declared.devDependencies.postcss.startsWith('8.')) {
    issues.push('Root PostCSS must be pinned to a patched 8.x release.');
  }
  if (!atLeast(declared.overrides?.['postcss-nested']?.['postcss-selector-parser'], '7.1.6')) {
    issues.push('PostCSS Nested selector-parser override must be >=7.1.6.');
  }
  if (!atLeast(declared.overrides?.tailwindcss?.['postcss-selector-parser'], '7.1.6')) {
    issues.push('Tailwind 3 also directly depends on selector-parser ^6.x; its scoped patched override must be >=7.1.6.');
  }
  if (!declared.devDependencies?.tailwindcss?.startsWith('^3.')) issues.push('Tailwind 3 pin changed; styling compatibility must be revalidated.');

  if (!existsSync(lockPath)) {
    issues.push('Missing package-lock.json.');
  } else {
    const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
    if (lock.lockfileVersion !== 3) issues.push('Expected npm lockfile v3.');
    if (lock.packages?.['']?.devDependencies?.postcss !== declared.devDependencies.postcss) issues.push('Root PostCSS manifest/lock mismatch.');
    const problemEntries = Object.entries(lock.packages ?? {}).filter(([name, entry]) => {
      if (name === 'node_modules/postcss' || name.endsWith('/node_modules/postcss')) {
        return !atLeast(entry.version, '8.5.23') || !entry.version.startsWith('8.');
      }
      if (name === 'node_modules/postcss-selector-parser' || name.endsWith('/node_modules/postcss-selector-parser')) {
        return !atLeast(entry.version, '7.1.6');
      }
      return false;
    });
    for (const [name, entry] of problemEntries) issues.push(`Vulnerable locked dependency: ${name} ${entry.version}`);
  }

  if (localModulesExist) {
    if (!atLeast(pkgVersion('zod'), '4.6.6')) issues.push('Zod must include the >=4.6.6 security fix.');
    if (!atLeast(pkgVersion('follow-redirects'), '1.16.2')) issues.push('follow-redirects must include the >=1.16.2 fix.');
    if (!atLeast(pkgVersion('minimatch-patched'), '11.0.1')) issues.push('The compatibility adapter must resolve patched upstream minimatch >=11.0.1.');
    try {
      const matcher = localRequire('minimatch');
      if (typeof matcher !== 'function' || !matcher('app/page.tsx', 'app/**/*.tsx')) issues.push('Legacy matcher compatibility failed.');
    } catch { issues.push('Patched matcher adapter cannot be loaded.'); }
  }

  const installedNext = localModulesExist ? pkgVersion('next') : null;
  let nextPostcss = null;
  try { if (localModulesExist) nextPostcss = pkgVersion('postcss', localRequire.resolve('next/package.json')); } catch {}
  const rootPostcss = localModulesExist ? pkgVersion('postcss') : null;
  const selectorParser = localModulesExist ? pkgVersion('postcss-selector-parser') : null;
  const tailwindParser = localModulesExist ? pkgVersion('postcss-selector-parser', localRequire.resolve('tailwindcss/package.json')) : null;
  const nestedParser = localModulesExist ? pkgVersion('postcss-selector-parser', localRequire.resolve('postcss-nested/package.json')) : null;
  const installedTailwind = localModulesExist ? pkgVersion('tailwindcss') : null;
  if (installedNext !== '15.5.28') issues.push(`Installed Next.js is ${installedNext ?? 'missing'}, expected 15.5.28.`);
  if (!atLeast(nextPostcss, '8.5.23')) issues.push(`Next.js resolves PostCSS ${nextPostcss ?? 'missing'}, expected >=8.5.23.`);
  if (!atLeast(rootPostcss, '8.5.23')) issues.push(`Root PostCSS resolves ${rootPostcss ?? 'missing'}, expected >=8.5.23.`);
  if (!atLeast(selectorParser, '7.1.6')) issues.push(`Root selector parser resolves ${selectorParser ?? 'missing'}, expected >=7.1.6.`);
  if (!atLeast(tailwindParser, '7.1.6')) issues.push(`Tailwind selector parser resolves ${tailwindParser ?? 'missing'}, expected >=7.1.6.`);
  if (!atLeast(nestedParser, '7.1.6')) issues.push(`postcss-nested selector parser resolves ${nestedParser ?? 'missing'}, expected >=7.1.6.`);
  if (!installedTailwind?.startsWith('3.')) issues.push(`Installed Tailwind major unexpectedly changed (${installedTailwind ?? 'missing'}).`);
  console.log(`Next.js: ${installedNext ?? 'MISSING'} | PostCSS: ${rootPostcss ?? 'MISSING'} | Next PostCSS: ${nextPostcss ?? 'MISSING'} | Selector: ${selectorParser ?? 'MISSING'} | Tailwind: ${installedTailwind ?? 'MISSING'}`);
  for (const issue of issues) console.error(`FAIL: ${issue}`);
  if (!issues.length) console.log('PASS: package tree is installed and vulnerable PostCSS/selector versions are absent from the lockfile.');
  return issues.length === 0;
}
if (scope === 'preflight') process.exit(preflight() ? 0 : 1);
if (!preflight()) {
  console.error('The dependency tree does not match the intended patch. Run npm install before auditing.');
  process.exit(1);
}
const args = ['audit', '--json'];
if (scope === 'production') args.push('--omit=dev');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(npm, args, {
  cwd: process.cwd(), encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
  timeout: 180000, shell: process.platform === 'win32',
});
if (result.error) {
  console.error(`Audit command failed: ${result.error.message}`);
  process.exit(2);
}
let report;
try {
  report = JSON.parse(result.stdout.trim());
} catch {
  console.error('Audit did not return valid JSON. Possible network error; do not assume clean.');
  console.error((result.stderr || result.stdout).slice(0, 4000));
  process.exit(2);
}
if (report.error || !report.metadata?.vulnerabilities) {
  console.error('Audit did not return a complete vulnerability summary:', JSON.stringify(report.error ?? report.metadata));
  process.exit(2);
}
const counts = report.metadata.vulnerabilities;
const total = Number(counts.total);
console.log(`Audit scope: ${scope} | Total: ${total} (critical=${counts.critical ?? 0}, high=${counts.high ?? 0}, moderate=${counts.moderate ?? 0}, low=${counts.low ?? 0})`);
if (!Number.isFinite(total)) process.exit(2);
for (const [name, advisory] of Object.entries(report.vulnerabilities ?? {})) {
  console.log(`  ${name}: ${advisory.severity}; fix available: ${JSON.stringify(advisory.fixAvailable)}`);
}
if (total > 0) {
  console.error('FAIL: Security audit still reports vulnerabilities; DO NOT declare full resolution.');
  process.exit(1);
}
if (result.status !== 0) {
  console.error(`Audit process returned exit status ${result.status} despite zero report; treating as failure.`);
  process.exit(2);
}
console.log(`PASS: ${scope} audit reports zero vulnerabilities.`);
