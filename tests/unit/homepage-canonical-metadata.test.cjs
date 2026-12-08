const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('root layout does not assign homepage canonical to all pages and preserves GTM', () => {
  const layout = read('app/layout.tsx');
  assert.doesNotMatch(layout, /\bcanonical\s*:/);
  assert.match(layout, /metadataBase: new URL\(siteConfig\.url\)/);
  assert.match(layout, /GTM-WWPGFWH7/);
  assert.match(layout, /%s \| Vetifaction/);
});

test('homepage has dedicated branded metadata and a canonical derived from the official URL', () => {
  const source = read('app/page.tsx');
  assert.match(source, /export const metadata: Metadata/);
  assert.match(source, /Mobile In-Home Vet in Greater Houston \| \$\{siteConfig\.name\}/);
  assert.match(source, /title: \{ absolute: homeTitle \}/);
  assert.match(source, /new URL\("\/", siteConfig\.url\)\.toString\(\)/);
  assert.match(source, /alternates: \{ canonical: homeUrl \}/);
  assert.match(source, /robots: \{ index: true, follow: true \}/);
  assert.match(source, /openGraph:/);
  assert.match(source, /twitter:/);
  assert.ok(fs.existsSync(path.join(root, 'public/logo/vetifaction-logo-original.png')));
  assert.match(read('data/business.ts'), /website: "https:\/\/vetifaction\.com"/);
});

for (const route of ['privacy-policy', 'terms', 'accessibility']) {
  test(`unfinished ${route} has no canonical, is noindex, and is excluded from sitemap`, () => {
    const page = read(`app/${route}/page.tsx`);
    assert.match(page, /alternates: \{ canonical: null \}/);
    assert.match(page, /robots: \{ index: false, follow: true \}/);
    assert.ok(!read('app/sitemap.ts').includes(`"/${route}"`));
    assert.ok(!read('app/robots.ts').includes(`"/${route}"`));
  });
}
