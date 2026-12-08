import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('/opt/nvm/versions/node/v22.16.0/lib/node_modules/typescript/lib/typescript.js');
const root = process.cwd();
const widths = [320,360,375,390,412,430,480,768,1024,1280,1440];
const implemented = {
  '/':'app/page.tsx',
  '/about':'app/about/page.tsx',
  '/wellness-preventive-care':'app/wellness-preventive-care/page.tsx',
  '/sick-pet-medical-care':'app/sick-pet-medical-care/page.tsx',
  '/in-home-diagnostics':'app/in-home-diagnostics/page.tsx',
  '/senior-geriatric-care':'app/senior-geriatric-care/page.tsx',
  '/hospice-palliative-care':'app/hospice-palliative-care/page.tsx',
  '/in-home-pet-euthanasia':'app/in-home-pet-euthanasia/page.tsx',
  '/cremation-aftercare':'app/cremation-aftercare/page.tsx',
  '/contact':'app/contact/page.tsx',
};
const scaffoldRoutes = {
  '/service-areas':'app/service-areas/page.tsx',
  '/book-appointment':'app/book-appointment/page.tsx',
  '/blog':'app/blog/page.tsx',
  '/privacy-policy':'app/privacy-policy/page.tsx',
  '/terms':'app/terms/page.tsx',
  '/accessibility':'app/accessibility/page.tsx',
};

const results=[];
const warnings=[];
const add=(scope,name,ok,detail='')=>results.push({scope,name,ok,detail});
const warn=(scope,name,detail='')=>warnings.push({scope,name,detail});
const read=(rel)=>fs.readFileSync(path.join(root,rel),'utf8');
const exists=(rel)=>fs.existsSync(path.join(root,rel));

// Syntax-parse every runtime TS/TSX file without resolving npm packages.
const sourceFiles=[];
for (const base of ['app','components','config','data']) {
  const start=path.join(root,base); if(!fs.existsSync(start)) continue;
  const walk=(dir)=>{for(const ent of fs.readdirSync(dir,{withFileTypes:true})) {const p=path.join(dir,ent.name); if(ent.isDirectory()) walk(p); else if(/\.(ts|tsx)$/.test(ent.name)) sourceFiles.push(p);}};
  walk(start);
}
let syntaxErrors=[];
for (const file of sourceFiles) {
  const text=fs.readFileSync(file,'utf8');
  const out=ts.transpileModule(text,{compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext},reportDiagnostics:true,fileName:file});
  for (const d of out.diagnostics||[]) if(d.category===ts.DiagnosticCategory.Error) syntaxErrors.push(`${path.relative(root,file)}: ${ts.flattenDiagnosticMessageText(d.messageText,' ')}`);
}
add('global','TS/TSX syntax',syntaxErrors.length===0,syntaxErrors.length?syntaxErrors.slice(0,8).join(' | '):`${sourceFiles.length} files parsed`);

const globals=read('app/globals.css');
add('global','horizontal overflow guard',/html\s*\{[^}]*overflow-x:\s*clip/.test(globals)&&/body\s*\{[^}]*overflow-x:\s*clip/.test(globals));
add('global','media max-width safety',/img, picture, video, canvas \{ max-width: 100%; \}/.test(globals));
add('global','root main exists',/<main id="main-content">\{children\}<\/main>/.test(read('app/layout.tsx')));

// Root-layout nesting check for tested pages.
for(const [route,file] of Object.entries(implemented)) {
  const text=read(file);
  add(route,'no nested page <main>',!/<main\b/.test(text),'root layout already owns the main landmark');
}

// Major route implementation status.
for(const [route,file] of Object.entries(implemented)) {
  const text=read(file);
  add(route,'route implemented',!(/Architecture scaffold only/.test(text)&&/return null/.test(text)),file);
}
for(const [route,file] of Object.entries(scaffoldRoutes)) {
  const text=read(file);
  if(/Architecture scaffold only/.test(text)&&/return null/.test(text)) warn(route,'route is a pre-existing scaffold','also null before performance work; no approved route UI/content exists in this project');
  else add(route,'route implemented',true,file);
}

// Literal static asset existence and image dimension/sizes checks.
let missingAssets=[]; let imageBlocks=0; let unstableImages=[]; let fillWithoutSizes=[];
for(const file of sourceFiles.filter(f=>f.endsWith('.tsx'))) {
  const text=fs.readFileSync(file,'utf8');
  for(const m of text.matchAll(/["'`](\/(?:images|icons|logo)\/[^"'`$?]+\.(?:png|jpe?g|webp|svg))["'`]/gi)) {
    const rel='public'+m[1]; if(!exists(rel)) missingAssets.push(`${path.relative(root,file)} -> ${m[1]}`);
  }
  for(const tag of ['Image','ViewportImage']) {
    const re=new RegExp(`<${tag}\\b[\\s\\S]*?/>`,'g');
    for(const m of text.matchAll(re)) {
      imageBlocks++; const b=m[0];
      const fill=/\bfill\b/.test(b); const dims=/\bwidth=/.test(b)&&/\bheight=/.test(b);
      if(!fill&&!dims) unstableImages.push(path.relative(root,file));
      if(fill&&!/\bsizes=/.test(b)) fillWithoutSizes.push(path.relative(root,file));
    }
  }
}
add('global','literal image assets exist',missingAssets.length===0,missingAssets.length?missingAssets.slice(0,8).join(' | '):'all referenced assets found');
add('global','image dimensions reserved',unstableImages.length===0,unstableImages.length?[...new Set(unstableImages)].join(', '):`${imageBlocks} image call sites checked`);
add('global','fill images have sizes',fillWithoutSizes.length===0,fillWithoutSizes.length?[...new Set(fillWithoutSizes)].join(', '):'all fill images include sizes');

// Import resolution for local/alias imports only.
const candidates=(base)=>[base,base+'.ts',base+'.tsx',base+'.js',base+'.jsx',path.join(base,'index.ts'),path.join(base,'index.tsx')];
let missingImports=[];
for(const file of sourceFiles) {
  const text=fs.readFileSync(file,'utf8');
  for(const m of text.matchAll(/(?:from\s+|import\s*\()\s*["']([^"']+)["']/g)) {
    const spec=m[1]; if(!(spec.startsWith('@/')||spec.startsWith('.'))) continue;
    const base=spec.startsWith('@/')?path.join(root,spec.slice(2)):path.resolve(path.dirname(file),spec);
    if(!candidates(base).some(fs.existsSync)&&!fs.existsSync(base+'.css')) missingImports.push(`${path.relative(root,file)} -> ${spec}`);
  }
}
add('global','local imports resolve',missingImports.length===0,missingImports.length?missingImports.slice(0,10).join(' | '):'all local imports resolved');

// Removed routes must stay absent from runtime hrefs.
let removedLinks=[];
for(const file of sourceFiles) {
  const text=fs.readFileSync(file,'utf8');
  for(const r of ['/pricing','/urgent-same-day-vet-visits','/veterinary-services']) if(text.includes(`href="${r}`)||text.includes(`href='${r}`)||text.includes(`"${r}"`)) removedLinks.push(`${path.relative(root,file)} -> ${r}`);
}
add('global','removed routes not reintroduced',removedLinks.length===0,removedLinks.slice(0,10).join(' | '));

// Width-profile checks per implemented route. Build a local-import graph for each page and
// reject unprefixed minimum widths that exceed the target viewport or screen-width utilities.
function resolveLocal(fromFile, spec) {
  const base = spec.startsWith('@/') ? path.join(root, spec.slice(2)) : path.resolve(path.dirname(fromFile), spec);
  return candidates(base).find(fs.existsSync) || null;
}
function routeGraph(entryRel) {
  const seen = new Set();
  const visit = (file) => {
    if (!file || seen.has(file) || !/\.(ts|tsx)$/.test(file)) return;
    seen.add(file);
    const text = fs.readFileSync(file, 'utf8');
    for (const m of text.matchAll(/(?:from\s+|import\s*\()\s*["']([^"']+)["']/g)) {
      const spec = m[1];
      if (!(spec.startsWith('@/') || spec.startsWith('.'))) continue;
      visit(resolveLocal(file, spec));
    }
  };
  visit(path.join(root, entryRel));
  return [...seen];
}
const routeGraphs = Object.fromEntries(Object.entries(implemented).map(([route,file]) => [route, routeGraph(file)]));
for (const width of widths) {
  for (const [route, files] of Object.entries(routeGraphs)) {
    const risks=[];
    for (const file of files) {
      const text=fs.readFileSync(file,'utf8');
      if(/\b(?:w-screen|min-w-screen)\b/.test(text)) risks.push(`${path.relative(root,file)} uses screen-width utility`);
      for(const m of text.matchAll(/className=(?:"([^"]*)"|`([^`]*)`)/g)) {
        const cls=m[1]||m[2]||'';
        for(const token of cls.split(/\s+/)) {
          if(token.includes(':')) continue;
          const mm=token.match(/^min-w-\[(\d+)px\]$/);
          if(mm&&Number(mm[1])>width) risks.push(`${path.relative(root,file)} ${token}`);
        }
      }
    }
    add(`${route} @ ${width}px`,'static overflow-risk scan',risks.length===0,risks.length?risks.slice(0,6).join(' | '):`${files.length} route files checked`);
  }
}

// Known mobile slider / deferred-section invariants.
const sliderChecks=[
  ['Quick Services mobile slider','app/_components/QuickServicesMobileSlider.tsx',/overflow-x-auto/,/snap-x/],
  ['Care Team carousel controls','app/_components/HomeTeamProfileSlider.tsx',/MOBILE_AUTOPLAY_MS\s*=\s*5000/,/<button[\s\S]*Arrow(?:Left|Right)/],
  ['About team editorial slider','app/about/_components/TeamEditorialSlider.tsx',/<button/,/active|index|next|prev/i],
];
for(const [name,file,a,b] of sliderChecks){const t=read(file); add('sliders',name,a.test(t)&&b.test(t),file);}
const life=read('app/wellness-preventive-care/_components/WellnessLifeStages.tsx');
add('responsive sections','Wellness life stages reflow safely',/grid-cols-1/.test(life)&&/lg:grid-cols-\[/.test(life)&&/rotate-90/.test(life)&&/lg:rotate-0/.test(life),'mobile stack + desktop 3-stage flow');
const faqDeferred=read('app/_components/DeferredHomeFaqAccordion.tsx');
add('hydration','FAQ has nonblank fallback',/Suspense fallback=\{children\}/.test(faqDeferred)&&/: \(\s*children\s*\)/.test(faqDeferred));
const reviewsDeferred=read('app/_components/DeferredHomeReviewsSlider.tsx');
add('hydration','Reviews have nonblank fallback',/Suspense fallback=\{children\}/.test(reviewsDeferred)&&/: \(\s*children\s*\)/.test(reviewsDeferred));

for(const r of results) console.log(`${r.ok?'PASS':'FAIL'}  [${r.scope}] ${r.name}${r.detail?` — ${r.detail}`:''}`);
for(const w of warnings) console.log(`WARN  [${w.scope}] ${w.name}${w.detail?` — ${w.detail}`:''}`);
const failures=results.filter(r=>!r.ok);
console.log(`\nSUMMARY ${results.length-failures.length}/${results.length} checks passed; ${failures.length} failed; ${warnings.length} warnings.`);
if(failures.length) process.exitCode=1;
