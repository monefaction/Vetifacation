/**
 * Vetifaction security upgrade: actual Tailwind 3 + PostCSS selector-parser 7
 * compatibility smoke test. Does not write to project files.
 * This is additional validation, NOT a substitute for npm audit, build or browser QA.
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const require = createRequire(resolve(projectRoot, 'package.json'));
const errors = [];
function readVersion(mod, from = require) {
  try { return from(`${mod}/package.json`).version; }
  catch (err) { errors.push(`${mod} cannot be resolved: ${err.message}`); return null; }
}
const postcssVersion = readVersion('postcss');
const tailwindVersion = readVersion('tailwindcss');
const selectorVersion = readVersion('postcss-selector-parser');
const nestedVersion = readVersion('postcss-nested');
const nextVersion = readVersion('next');
const nextRequire = createRequire(require.resolve('next/package.json'));
const tailwindRequire = createRequire(require.resolve('tailwindcss/package.json'));
const nestedRequire = createRequire(require.resolve('postcss-nested/package.json'));
const nextPostcssVersion = readVersion('postcss', nextRequire);
const tailwindParserVersion = readVersion('postcss-selector-parser', tailwindRequire);
const nestedParserVersion = readVersion('postcss-selector-parser', nestedRequire);
const majorMinorPatch = (v) => (v ?? '').match(/^(\d+)\.(\d+)\.(\d+)/)?.slice(1).map(Number);
const meets = (v, min) => {
  const a=majorMinorPatch(v), b=majorMinorPatch(min);
  if(!a || !b) return false;
  for(let i=0;i<3;i++) { if(a[i]>b[i]) return true; if(a[i]<b[i]) return false; }
  return true;
};
if (process.versions.node.split('.')[0] !== '22') errors.push(`Node.js ${process.version} is not supported; install Node 22.x.`);
if (nextVersion !== '15.5.28') errors.push(`Next.js ${nextVersion} differs from approved 15.5.28.`);
if (!tailwindVersion?.startsWith('3.')) errors.push(`Tailwind major changed: ${tailwindVersion}`);
for (const [name,version] of [['root PostCSS',postcssVersion], ['Next PostCSS',nextPostcssVersion]]) {
  if (!meets(version,'8.5.23') || !version?.startsWith('8.')) errors.push(`${name} ${version} is not patched 8.x`);
}
for (const [name,version] of [['root',selectorVersion], ['Tailwind',tailwindParserVersion], ['postcss-nested',nestedParserVersion]]) {
  if (!meets(version,'7.1.6')) errors.push(`${name} selector-parser ${version} is below patched 7.1.6`);
}
console.log(`Installed: next=${nextVersion}; postcss=${postcssVersion}; next/postcss=${nextPostcssVersion}; tailwind=${tailwindVersion}; postcss-nested=${nestedVersion}; selectors=${selectorVersion}/${tailwindParserVersion}/${nestedParserVersion}`);
if (errors.length) {
  errors.forEach(e => console.error('FAIL:', e));
  process.exit(1);
}
// Important: Tailwind 3 and postcss-nested 6 declare selector-parser ^6.x.
// The scoped patched 7.x overrides are outside upstream semver ranges.
// The test below checks basic real compiler behavior, not all transforms.
console.warn('COMPATIBILITY EXCEPTION: Tailwind CSS 3 / postcss-nested 6 request selector-parser ^6.x. A patched 7.x is forced. This is NOT an upstream-supported dependency graph; browser/style regression testing is still required.');
try {
  const postcss = require('postcss');
  const tailwindcss = require('tailwindcss');
  const autoprefixer = require('autoprefixer');
  const source = `@tailwind base;\n@tailwind components;\n@tailwind utilities;\n.vetifaction-security-css-smoke { @apply flex items-center rounded-xl; }\n`;
  const result = await postcss([tailwindcss({ config: resolve(projectRoot,'tailwind.config.ts') }), autoprefixer()])
    .process(source, { from: resolve(projectRoot,'__vetifaction_security_smoke__.css') });
  const selectors = ['.vetifaction-security-css-smoke', 'display: flex', 'align-items: center'];
  for (const part of selectors) if (!result.css.includes(part)) throw new Error(`Expected CSS output not found: ${part}`);
  if (result.css.includes('@tailwind utilities')) throw new Error('Tailwind directive was not expanded');
  console.log(`PASS: Tailwind 3 / PostCSS compiled @apply and utilities (${result.css.length} CSS characters).`);
} catch (error) {
  console.error('FAIL: Tailwind/PostCSS CSS compilation smoke test:', error.stack ?? String(error));
  process.exit(1);
}
