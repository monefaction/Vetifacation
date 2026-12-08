import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const checks = [];
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const pass = (name, ok, detail='') => checks.push({name, ok, detail});

const globals = read('app/globals.css');
const typography = read('styles/typography.css');
const hero = read('app/_components/HomeHero.tsx');
const team = read('app/_components/HomeTeamProfileSlider.tsx');
const teamDialog = read('app/_components/HomeTeamBioDialog.tsx');
const how = read('app/_components/HomeHowItWorks.tsx');
const footer = read('components/layout/SiteFooter.tsx');
const serviceArea = read('app/_components/HomeServiceArea.tsx');
const dialog = read('components/ui/dialog.tsx');

pass('Global horizontal overflow protection', /overflow-x:\s*clip/.test(globals));
pass('Media is width-safe', /img, picture, video, canvas \{ max-width: 100%; \}/.test(globals));
pass('Mobile typography fallback exists', /@media \(max-width: 639px\)/.test(globals) && /h1 \{ font-size: clamp/.test(globals));
pass('Lora remains global body font', /--font-lora/.test(typography));
pass('Cormorant remains heading font', /--font-cormorant/.test(typography));
pass('Hero Explore Services removed', !/Explore Services/.test(hero));
pass('Care Team mobile autoplay is 5 seconds', /MOBILE_AUTOPLAY_MS\s*=\s*5000/.test(team));
pass('Care Team 10+ renders without duplicate plus', /item\.value === "10\+" \? \(<>10<span/.test(team) && !/\{item\.value\}\s*\n\s*\{item\.value === "10\+"/.test(team));
pass('Care Team dialog uses mobile dvh safety', /max-h-\[calc\(100dvh-1rem\)\]/.test(teamDialog));
pass('How It Works burgundy palette present', /#922D05/i.test(how));
pass('How It Works taupe palette present', /#A9A08F/i.test(how));
pass('Footer has mobile-specific responsive rules', /max-md:|md:/.test(footer));
pass('Service area cards remain one column below 430px', /grid-cols-1[\s\S]*min-\[430px\]:grid-cols-2/.test(serviceArea));
pass('Shared dialog has dvh viewport cap', /max-h-\[calc\(100dvh-1rem\)\]/.test(dialog));

// Verify static local image/icon assets referenced by runtime TS/TSX files.
const runtimeRoots = ['app', 'components', 'data'];
const files = [];
function walk(dir) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) return;
  for (const ent of fs.readdirSync(abs, {withFileTypes:true})) {
    const rel = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(rel);
    else if (/\.(ts|tsx)$/.test(ent.name)) files.push(rel);
  }
}
runtimeRoots.forEach(walk);
const refs = new Set();
for (const file of files) {
  const text = read(file);
  for (const m of text.matchAll(/["'`]\/(images|icons|logo)\/[^"'`$?]+\.(?:png|jpe?g|webp|svg)["'`]/gi)) {
    refs.add(m[0].slice(1,-1));
  }
}
const missing = [...refs].filter((ref) => !fs.existsSync(path.join(root, 'public', ref.slice(1))));
pass('Static local image/icon references exist', missing.length === 0, missing.length ? missing.join(', ') : `${refs.size} assets checked`);

// Check Next/Image fill blocks have sizes in the same JSX element block (best-effort static audit).
let fillWithoutSizes = [];
for (const file of files) {
  const text = read(file);
  for (const m of text.matchAll(/<Image\b[\s\S]*?\/>/g)) {
    const block = m[0];
    if (/\bfill\b/.test(block) && !/\bsizes=/.test(block)) fillWithoutSizes.push(file);
  }
}
pass('Next/Image fill usages include sizes', fillWithoutSizes.length === 0, fillWithoutSizes.length ? [...new Set(fillWithoutSizes)].join(', ') : 'all checked');

for (const c of checks) console.log(`${c.ok ? 'PASS' : 'FAIL'}  ${c.name}${c.detail ? ` — ${c.detail}` : ''}`);
const failed = checks.filter(c => !c.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length) process.exit(1);
