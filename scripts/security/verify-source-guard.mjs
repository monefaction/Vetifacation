/** Read-only checks for security-patch scope and fixed-vs-unfixed advisories. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const pkg = JSON.parse(readFileSync(new URL('../../package.json', import.meta.url), 'utf8'));
assert.equal(pkg.dependencies.next, '15.5.28');
assert.equal(pkg.devDependencies['eslint-config-next'], '15.5.28');
// Permit newer vetted PostCSS 8.x patches; do not force a downgrade to 8.5.23.
function patchedPostcss(version) {
  const m = /^8\.(\d+)\.(\d+)$/.exec(version ?? '');
  return !!m && (Number(m[1]) > 5 || (Number(m[1]) === 5 && Number(m[2]) >= 23));
}
assert.ok(patchedPostcss(pkg.devDependencies.postcss), 'Root PostCSS must be >=8.5.23 within major 8');
assert.ok(patchedPostcss(pkg.overrides.next.postcss), 'Next.js PostCSS override must be patched 8.x');
assert.equal(pkg.overrides['postcss-nested']['postcss-selector-parser'], '7.1.6');
assert.equal(pkg.overrides.tailwindcss['postcss-selector-parser'], '7.1.6');
assert.equal(pkg.engines.node, '>=22 <23');
assert.match(pkg.devDependencies.tailwindcss, /\^3\.4\./);
for (const key of ['security:preflight', 'security:audit:production', 'security:audit:full', 'security:verify']) {
  assert.ok(pkg.scripts[key], `Missing npm script: ${key}`);
}
console.log('PASS: security patch manifest guard checks (12)');
