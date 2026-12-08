/** Source and asset regression checks, NOT Lighthouse or browser metrics. */
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const file = (p) => readFileSync(p, 'utf8');
const hero = file('app/_components/HomeHero.tsx');
const card = file('app/_components/QuickServiceCard.tsx');
const slider = file('app/_components/QuickServicesMobileSlider.tsx');
const team = file('app/_components/HomeTeamProfileSlider.tsx');
const logo = file('components/layout/BrandLogo.tsx');
const config = file('next.config.ts');
const layout = file('app/layout.tsx');
const checks = [
  ['LCP pet image has a responsive mobile source', hero.includes('petsMobile:') && hero.includes('src={heroAssets.petsMobile}')],
  ['LCP pet image is eagerly fetched with high priority', (hero.match(/fetchPriority="high"/g) ?? []).length === 4 && (hero.match(/loading="eager"/g) ?? []).length >= 2],
  ['The two device-specific LCP preload hints use exclusive media ranges', hero.includes('media="(max-width: 767px)" imageSrcSet={mobile.srcSet}') && hero.includes('media="(min-width: 768px)" imageSrcSet={desktop.srcSet}')],
  ['Preload hints and hero render share widths and quality', hero.includes('sizes={MOBILE_HERO_SIZES}') && hero.includes('sizes={DESKTOP_HERO_SIZES}') && (hero.split("quality={78}").length - 1) === 2 && (hero.match(/quality: 78/g) ?? []).length === 2],
  ['Decorative hero background is not LCP priority', hero.includes('fetchPriority="low"') && !/src={heroAssets.background}[\s\S]{0,65}\bpriority\b/.test(hero)],
  ['Smaller static hero icons are used without server re-encoding', hero.includes('icon-heart-paw-small.webp') && hero.includes('icon-medical-cross-small.webp') && hero.includes('icon-stethoscope-small.webp') && hero.includes('width={160} height={160} unoptimized')],
  ['Service images beyond the near-visible slides are withheld', card.includes('loadImage = true') && card.includes('{loadImage ? <ViewportImage') && slider.includes('loadImage={index <= 1 || Math.abs(index - activeIndex) <= 1}')],
  ['Slider card content, headings and links are never withheld', card.includes('href={href}') && card.includes('{unnumberedTitle}') && card.includes('{description}')],
  ['Team carousel pauses when offscreen and tab hidden', team.includes('IntersectionObserver') && team.includes('visibilitychange') && team.includes('!isInViewport || !isPageVisible')],
  ['Shared logo loads the resized static artwork', logo.includes('/logo/vetifaction-final-mark-header-small.webp') && logo.includes('unoptimized')],
  ['Self-hosted fonts have immutable cache headers', config.includes('/fonts/:path*') && config.includes('max-age=31536000, immutable')],
  ['Non-hashed image files have revalidation rather than immutable cache', config.includes('max-age=86400, stale-while-revalidate=86400')],
  ['Fonts retain original two preload hints', (layout.match(/rel="preload"/g) ?? []).length === 2],
];
let passed = 0;
for (const [name, ok] of checks) {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`);
  if (ok) passed++;
}
assert.equal(passed, checks.length);
const assetPair = (original, optimized, ratioLimit) => {
  const orig=statSync(path.join('public',original)).size;
  const opt=statSync(path.join('public',optimized)).size;
  assert.ok(opt < orig * ratioLimit, `Optimized asset ${optimized} did not meet size threshold`);
  console.log(`ASSET ${original}: ${orig} B -> ${opt} B (source-asset reduction ${Math.round((1-opt/orig)*100)}%)`);
  return [orig,opt];
};
assetPair('images/home/hero-premium/vetifaction-in-home-veterinary-care-husky-and-cat-greater-houston.webp', 'images/home/hero-premium/vetifaction-in-home-veterinary-care-husky-and-cat-greater-houston-mobile.webp', .75);
for (const name of ['icon-heart-paw','icon-medical-cross','icon-stethoscope']) assetPair(`images/home/hero-premium/${name}.webp`,`images/home/hero-premium/${name}-small.webp`, .3);
assetPair('logo/vetifaction-final-mark-header.webp','logo/vetifaction-final-mark-header-small.webp', .2);
console.log(`${passed}/${checks.length} mobile source-performance checks PASS (not a measured site-speed test)`);
