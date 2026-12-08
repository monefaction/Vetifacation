/** Regression coverage for screenshot-driven Blog Homepage. Fixtures never enter published data. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
const src = f => fs.readFileSync(path.join(root, f), 'utf8');
let checks = 0;
const ok = (name, fn) => { fn(); checks++; console.log('PASS ' + String(checks).padStart(2,'0') + ' ' + name); };
function load(file, mocks = {}) {
  const out = ts.transpileModule(src(file), {fileName:file,reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}});
  assert.equal((out.diagnostics||[]).filter(d=>d.category === ts.DiagnosticCategory.Error).length, 0);
  const module = {exports:{}};
  new Function('require','module','exports',out.outputText)((name)=>{
    if(Object.hasOwn(mocks,name)) return mocks[name];
    throw Error('Missing fake dependency '+name);
  },module,module.exports);
  return module.exports;
}
const cats = load('data/blog-categories.ts').blogCategories;
const { filterPublishedPosts } = load('lib/blog/get-posts.ts',{
  '@/app/blog/[slug]/article-data': {publishedArticles:[],isPublishableArticle:()=>true},
  '@/data/blog-categories': {blogCategories:cats},
});
const {buildBlogListing,parseBlogTake,blogTakeHref,blogHref} = load('lib/blog/listing.ts');
const mk = (slug,title,summary='') => ({slug,title,summary,category:{title:cats[0].title,href:`/blog/category/${cats[0].slug}`}});
const articles = [
  mk('dog-care','Dog care and comfort'),mk('cat-care','Cat wellness care'),
  mk('a-cat','Advice for a kitten'),mk('b-dog','New puppy care'),
  mk('look','Medication education'),mk('other','Quality-of-life planning'),
];
ok('Dog Care keyword includes dog',()=>assert(filterPublishedPosts(articles,'dog','').some(p=>p.slug==='dog-care')));
ok('Dog Care keyword includes puppy',()=>assert(filterPublishedPosts(articles,'dog','').some(p=>p.slug==='b-dog')));
ok('Cat Care keyword includes cat',()=>assert(filterPublishedPosts(articles,'cat','').some(p=>p.slug==='cat-care')));
ok('Cat Care keyword includes kitten',()=>assert(filterPublishedPosts(articles,'cat','').some(p=>p.slug==='a-cat')));
ok('Cat Care keyword excludes education/medication false positive',()=>assert(!filterPublishedPosts(articles,'cat','').some(p=>p.slug==='look')));
ok('Ordinary substring search still works for quality-of-life',()=>assert.equal(filterPublishedPosts(articles,'quality-of-life','')[0].slug,'other'));
ok('Multiword trimmed query still works',()=>assert.equal(filterPublishedPosts(articles,'  quality-of-life  ','')[0].slug,'other'));
ok('Search and category combine',()=>assert.equal(filterPublishedPosts(articles,'dog',cats[0].slug).length,2));
ok('Bad category produces zero not all',()=>assert.equal(filterPublishedPosts(articles,'','fake-category').length,0));
const posts = Array.from({length:25},(_,i)=>mk('article-'+i,'Article '+i));
const first = buildBlogListing(posts,{page:1,pageSize:6,featureFirst:true});
const expanded = buildBlogListing(posts,{page:1,pageSize:12,featureFirst:true});
ok('Featured excluded from latest grid',()=>assert(!first.items.some(p=>p.slug===first.featured.slug)));
ok('Grid starts with six regular articles',()=>assert.equal(first.items.length,6));
ok('Load more shows first six plus next six',()=>assert.deepEqual(expanded.items.slice(0,6),first.items));
ok('Load more never duplicates posts',()=>assert.equal(new Set(expanded.items.map(p=>p.slug)).size,12));
ok('Numbered page 2 works',()=>assert.equal(buildBlogListing(posts,{page:2,pageSize:6,featureFirst:true}).items[0].slug,'article-7'));
ok('Invalid page 100 is not valid',()=>assert.equal(buildBlogListing(posts,{page:100,pageSize:6,featureFirst:true}).valid,false));
ok('Invalid take rejected',()=>assert.equal(parseBlogTake('13'),-1));
ok('Expanded URL preserves active filters',()=>{
  const u = new URL(blogTakeHref(12,'cat',cats[0].slug,'oldest'),'https://vetifaction.com');
  assert.equal(u.searchParams.get('q'),'cat');assert.equal(u.searchParams.get('category'),cats[0].slug);assert.equal(u.searchParams.get('sort'),'oldest');assert.equal(u.searchParams.get('take'),'12');
});
ok('Paged URL preserves active filters',()=>assert.equal(new URL(blogHref(2,'cat',cats[0].slug,'latest'),'https://vetifaction.com').searchParams.get('page'),'2'));
const home = src('app/blog/page.tsx'), grid = src('app/blog/_components/BlogGrid.tsx'), sidebar = src('app/blog/_components/BlogSidebar.tsx');
const meta = src('app/blog/category/[slug]/page.tsx'), cta = src('app/blog/_components/BlogFinalCTA.tsx');
const catFilter = src('app/blog/_components/BlogCategoryFilter.tsx');
const blogCss = src('app/blog/_components/BlogEditorial.module.css');
const ctaCss = src('app/blog/_components/BlogFinalCTA.module.css');
ok('Blog order hero/categories/featured/latest/sidebar',()=>{
  assert(home.indexOf('<BlogHero')<home.indexOf('<BlogCategoryFilter'));
  assert(home.indexOf('<BlogCategoryFilter')<home.indexOf('<FeaturedArticle'));
  assert(home.indexOf('<FeaturedArticle')<home.indexOf('journal-latest-heading'));
  assert(home.indexOf('<BlogGrid')<home.indexOf('<BlogSidebar'));
});
ok('Blog sidebar renders once',()=>assert.equal((home.match(/<BlogSidebar /g)||[]).length,1));
ok('Search GET preserves filters',()=>assert(src('app/blog/_components/BlogSearch.tsx').includes('name="category"')));
ok('Sidebar search GET preserves filters',()=>assert(sidebar.includes('name="category"')));
ok('Newsletter does not claim unconfigured subscription',()=>assert(sidebar.includes('Subscription service is not active yet')));
ok('Recent articles only use provided published array',()=>assert(sidebar.includes('articles.slice(0, 5)')));
ok('Popular category counts derive from published data',()=>assert(sidebar.includes('filterPublishedPosts(articles, "", item.slug).length')));
ok('No fabricated article titles/dates/counts',()=>{
  assert(!grid.includes('Oct 15, 2024'));
  assert(!home.includes('42 Articles'));
  assert(!sidebar.includes('2024'));
});
ok('Visual fallback explicitly links to services, never fake /blog posts',()=>{
  assert(grid.includes('aria-label="Vetifaction services, not published articles"'));
  assert(grid.includes('topic.href'));
  assert(grid.includes('!hasFilters'));
});
ok('No fallback appears on filtered empty result',()=>assert(grid.includes('variant === "editorial" && !hasFilters')));
ok('Six genuine care services represented as empty-state',()=>assert.equal((grid.match(/image: "\/images\/home\/care-stage\//g)||[]).length,6));
ok('Empty-state care image files all exist',()=>{
  for(const match of grid.matchAll(/image: "(\/images\/home\/care-stage\/[^" ]+\.webp)"/g)) assert(fs.existsSync(path.join(root,'public',match[1])));
});
ok('Screenshot user-supplied hero image assets retained',()=>{
  for(const file of ['01_dog_white_samoyed.webp','02_dog_golden_longhaired.webp','03_quote_handwritten.webp']) assert(fs.existsSync(path.join(root,'public/images/blog/hero',file)));
});
ok('User-supplied featured artwork retained',()=>{
  for(const file of ['great_dane_cutout.webp','meadow_background.webp']) assert(fs.existsSync(path.join(root,'public/images/blog/featured',file)));
});
ok('User category icons all exist',()=>assert.equal(fs.readdirSync(path.join(root,'public/images/blog/categories')).filter(f=>f.endsWith('.svg')).length,8));
ok('All 8 visual category cards defined',()=>assert.equal((catFilter.match(/icon: "\d\d_/g)||[]).length,8));
ok('Only six canonical category routes preserved',()=>assert.equal(cats.length,6));
ok('Dog/cat cards keyword searches not fake category pages',()=>assert(catFilter.includes('href: "/blog?q=dog')&&catFilter.includes('href: "/blog?q=cat')));
ok('Category landing indexable only when has published content and no filters',()=>assert(meta.includes('count > 0 && !hasFilterParams && page === 1')));
ok('Filtered category variants canonicalize to real base',()=>assert(meta.includes('canonicalUrl(categoryPath)')));
ok('No old !sort bug',()=>assert(!meta.includes('!sort')));
ok('Orange CTA uses existing Vetifaction dog-cat photo',()=>{
 assert(cta.includes('in-home-diagnostics-cta-french-bulldog-cat.webp'));
 assert(fs.existsSync(path.join(root,'public/images/in-home-diagnostics/hero/in-home-diagnostics-cta-french-bulldog-cat.webp')));
});
ok('CTA preserves canonical booking configuration',()=>assert(cta.includes('href={bookingConfig.url}')));
ok('CTA retains services and contact links',()=>assert(cta.includes('href="/blog#journal-resources-heading"')&&cta.includes('href="/contact"')));
ok('CTA responsive CSS',()=>assert(ctaCss.includes('@media(max-width: 700px)')));
ok('Latest cards responsive 3->2 across desktop/mobile',()=>assert(blogCss.includes('grid-template-columns: repeat(3, minmax(0,1fr))')&&blogCss.includes('grid-template-columns: repeat(2,minmax(0,1fr))')));
ok('Responsive sidebar 2->1 mobile',()=>assert(blogCss.includes('.sidebar { grid-template-columns: minmax(0,1fr); }')));
ok('User-approved pricing article registered',()=>assert(src('app/blog/[slug]/article-data.ts').includes('publishedArticles: VeterinaryArticle[] = [houstonCostArticle]')));
ok('No CMS or database integration invented',()=>assert(!home.includes('prisma')&&!home.includes('createClient(')));
ok('Actual URL forms preserve GET semantics',()=>assert(home.includes('BlogToolbar')&&src('app/blog/_components/BlogToolbar.tsx').includes('method="get"')));
ok('Search filter form includes sorting and category',()=>{
  const s=src('app/blog/_components/BlogToolbar.tsx');
  assert(s.includes('name="category"')&&s.includes('name="sort"'));
});
ok('Numbered pagination present',()=>assert(home.includes('<BlogPagination page={page}')));
for(const f of ['app/blog/page.tsx','app/blog/category/[slug]/page.tsx','app/blog/_components/BlogGrid.tsx','app/blog/_components/BlogFinalCTA.tsx','lib/blog/get-posts.ts']){
  ok('TS/TSX syntax parses '+f,()=>{
    const r=ts.transpileModule(src(f),{fileName:f,reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.ReactJSX}});
    assert.equal((r.diagnostics||[]).filter(d=>d.category===ts.DiagnosticCategory.Error).length,0);
  });
}
console.log(`\n${checks}/${checks} blog full-page focused checks passed. Runtime Next.js tests require npm dependencies.`);
