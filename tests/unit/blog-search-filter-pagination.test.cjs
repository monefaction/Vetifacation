/** Standalone focused regression: npm install, then node tests/unit/blog-search-filter-pagination.test.cjs */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
let count = 0;
function ok(message, fn) { fn(); count++; console.log(`PASS ${String(count).padStart(2, '0')} ${message}`); }
function source(relative) { return fs.readFileSync(path.join(root, relative), 'utf8'); }
function loadTS(relative, mocks = {}) {
  const filename = path.join(root, relative);
  const { outputText, diagnostics } = ts.transpileModule(source(relative), {
    fileName: filename,
    reportDiagnostics: true,
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  });
  const errors = (diagnostics || []).filter((d) => d.category === ts.DiagnosticCategory.Error);
  assert.equal(errors.length, 0, `${relative}: ${errors.map((d) => ts.flattenDiagnosticMessageText(d.messageText, '\n')).join(', ')}`);
  const module = { exports: {} };
  new Function('require', 'module', 'exports', outputText)((name) => {
    if (Object.hasOwn(mocks, name)) return mocks[name];
    throw new Error(`Unexpected dependency ${name} from ${relative}`);
  }, module, module.exports);
  return module.exports;
}
const taxonomy = loadTS('data/blog-categories.ts');
const catA = taxonomy.blogCategories[0];
const catB = taxonomy.blogCategories[1];
const articles = [];
for (let i = 1; i <= 11; i++) articles.push({
  slug: `wellness-${i}`, status: 'published', title: `Wellness Guide ${i}`,
  summary: i === 11 ? 'Senior care comfort checklist' : `Learning about routine care ${i}`,
  category: { title: catA.title, href: `/blog/category/${catA.slug}` },
  publishedAt: `2025-01-${String(i).padStart(2, '0')}T12:00:00Z`,
});
for (let i = 1; i <= 5; i++) articles.push({
  slug: `mobile-${i}`, status: 'published', title: `Mobile Care ${i}`,
  summary: `Home visit tips ${i}`, category: { title: catB.title, href: `/blog/category/${catB.slug}` },
  publishedAt: `2025-02-${String(i).padStart(2, '0')}T12:00:00Z`,
});
articles.push({
  slug: 'private-draft', status: 'draft', title: 'Unreviewed private medical draft',
  summary: 'not public', category: {title:catA.title,href:`/blog/category/${catA.slug}`}, publishedAt: '2025-04-01',
});
articles.push({
  slug: 'undated', status: 'published', title: 'Undated content', summary:'not public',
  category: {title:catA.title,href:`/blog/category/${catA.slug}`},
});
const costArticle = loadTS('app/blog/[slug]/houston-cost-article.ts');
const realPublication = loadTS('app/blog/[slug]/article-data.ts', {'./houston-cost-article': costArticle, './what-to-expect-article': loadTS('app/blog/[slug]/what-to-expect-article.ts')});
const publishableFixture = {
  status: 'published', title: 'In-memory test only', summary: 'Description for QA only',
  quickAnswer: 'Question prompt for QA', author: {name:'Verified Author'},
  reviewer: {name:'Verified Reviewer'}, publishedAt:'2025-01-01', medicallyReviewedAt:'2025-01-01',
  references:[{title:'QA citation',url:'https://example.org'}],
  sections:[{id:'qa',title:'QA',blocks:[]}], image:{alt:'QA image',src:'/qa.png',width:1,height:1},
};
const posts = loadTS('lib/blog/get-posts.ts', {
  '@/app/blog/[slug]/article-data': { publishedArticles: articles, isPublishableArticle: (article) => article.status === 'published' },
  '@/data/blog-categories': taxonomy,
});
const listing = loadTS('lib/blog/listing.ts');
const all = posts.getPublishedPosts();
const { parseBlogPage, parseBlogSort, normalizeBlogQuery, buildBlogListing, blogHref } = listing;

ok('actual publication guard accepts complete reviewed record', () => assert(realPublication.isPublishableArticle(publishableFixture)));
ok('actual publication guard blocks drafts', () => assert(!realPublication.isPublishableArticle({...publishableFixture,status:'draft'})));
ok('actual publication guard rejects missing reviewer', () => assert(!realPublication.isPublishableArticle({...publishableFixture,reviewer:undefined})));
ok('actual publication guard rejects missing references', () => assert(!realPublication.isPublishableArticle({...publishableFixture,references:[]})));
ok('actual publication guard rejects missing review date', () => assert(!realPublication.isPublishableArticle({...publishableFixture,medicallyReviewedAt:undefined})));
ok('six real approved category slugs retained', () => assert.equal(taxonomy.blogCategories.length, 6));
ok('draft never included', () => assert(!all.some((p) => p.slug === 'private-draft')));
ok('undated published entry excluded', () => assert(!all.some((p) => p.slug === 'undated')));
ok('published entries newest first', () => assert.equal(all[0].slug, 'mobile-5'));
ok('published count correct', () => assert.equal(all.length, 16));
ok('homepage featured reserved', () => assert.equal(buildBlogListing(all, {page:1,pageSize:4,featureFirst:true}).featured.slug,'mobile-5'));
ok('homepage featured excluded from listing', () => assert(!buildBlogListing(all, {page:1,pageSize:4,featureFirst:true}).items.some((p)=>p.slug==='mobile-5')));
ok('homepage page one correct size', () => assert.equal(buildBlogListing(all,{page:1,pageSize:4,featureFirst:true}).items.length,4));
ok('homepage pages computed without featured', () => assert.equal(buildBlogListing(all,{page:1,pageSize:4,featureFirst:true}).pages,4));
ok('homepage final page correct', () => assert.equal(buildBlogListing(all,{page:4,pageSize:4,featureFirst:true}).items.length,3));
ok('pagination pages contain unique entries', () => {
 const allItems=[1,2,3,4].flatMap((p)=>buildBlogListing(all,{page:p,pageSize:4,featureFirst:true}).items.map((a)=>a.slug));
 assert.equal(new Set(allItems).size, 15);
});
ok('homepage page 5 invalid', () => assert(!buildBlogListing(all,{page:5,pageSize:4,featureFirst:true}).valid));
ok('query matches title insensitive', () => assert.equal(posts.filterPublishedPosts(all,'mobile care','').length,5));
ok('query matches summary insensitive', () => assert.equal(posts.filterPublishedPosts(all,'SENIOR care','').length,1));
ok('query matches category label', () => assert.equal(posts.filterPublishedPosts(all,'pet health','').length,11));
ok('category filtering accurate', () => assert.equal(posts.filterPublishedPosts(all,'',catA.slug).length,11));
ok('category + query intersection', () => assert.equal(posts.filterPublishedPosts(all,'guide',catA.slug).length,11));
ok('category + unrelated query produces zero', () => assert.equal(posts.filterPublishedPosts(all,'mobile care',catA.slug).length,0));
ok('invalid category does not fall back to all', () => assert.equal(posts.filterPublishedPosts(all,'','not-real').length,0));
ok('search includes featured post', () => assert(posts.filterPublishedPosts(all,'mobile care 5','').some((p)=>p.slug==='mobile-5')));
ok('searched featured article can appear in result grid', () => assert.equal(buildBlogListing(posts.filterPublishedPosts(all,'mobile care 5',''), {page:1,pageSize:4}).items[0].slug,'mobile-5'));
ok('category featured omitted from list', () => {
 const category=posts.filterPublishedPosts(all,'',catA.slug);
 assert(!buildBlogListing(category,{page:1,pageSize:6,featureFirst:true}).items.some((p)=>p.slug==='wellness-11'));
});
ok('category page 2 receives correct count', () => assert.equal(buildBlogListing(posts.filterPublishedPosts(all,'',catA.slug),{page:2,pageSize:6,featureFirst:true}).items.length,4));
ok('category search has no excluded feature', () => assert.equal(buildBlogListing(posts.filterPublishedPosts(all,'senior care',catA.slug),{page:1,pageSize:6}).items[0].slug,'wellness-11'));
ok('oldest sort reverses list', () => assert.equal(buildBlogListing(all,{page:1,pageSize:4,sort:'oldest'}).items[0].slug,'wellness-1'));
ok('oldest sort across pages stays stable', () => assert.equal(buildBlogListing(all,{page:2,pageSize:4,sort:'oldest'}).items[0].slug,'wellness-5'));
ok('empty collection supports page 1', () => assert(buildBlogListing([],{page:1,pageSize:4}).valid));
ok('empty collection page 2 invalid', () => assert(!buildBlogListing([],{page:2,pageSize:4}).valid));
ok('invalid page number 0', () => assert.equal(parseBlogPage('0'),-1));
ok('invalid page number negative', () => assert.equal(parseBlogPage('-1'),-1));
ok('invalid page number decimal', () => assert.equal(parseBlogPage('1.2'),-1));
ok('invalid page number alpha', () => assert.equal(parseBlogPage('abc'),-1));
ok('unsafe integer rejected', () => assert.equal(parseBlogPage('999999999999999999999'),-1));
ok('empty page defaults 1', () => assert.equal(parseBlogPage(''),1));
ok('valid page 2', () => assert.equal(parseBlogPage('2'),2));
ok('sort whitelist oldest', () => assert.equal(parseBlogSort('oldest'),'oldest'));
ok('unknown sort defaults latest', () => assert.equal(parseBlogSort('random'),'latest'));
ok('query trims whitespace', () => assert.equal(normalizeBlogQuery('  pet care  '),'pet care'));
ok('query length limited 120', () => assert.equal(normalizeBlogQuery('a'.repeat(900)).length,120));
ok('default homepage URL', () => assert.equal(blogHref(1,'','','latest'),'/blog'));
ok('filters and sort retained on next page', () => {
 const url=new URL(blogHref(3,'pet & cat',catA.slug,'oldest'),'https://vetifaction.com');
 assert.equal(url.searchParams.get('q'),'pet & cat');
 assert.equal(url.searchParams.get('category'),catA.slug);
 assert.equal(url.searchParams.get('sort'),'oldest');
 assert.equal(url.searchParams.get('page'),'3');
});
ok('page 1 omits redundant page parameter', () => assert(!blogHref(1,'pet','','latest').includes('page=')));
ok('home category & sort form uses GET', () => assert.match(source('app/blog/_components/BlogToolbar.tsx'),/method="get"/));
ok('home category form has all six options via map', () => assert.match(source('app/blog/_components/BlogToolbar.tsx'),/blogCategories\.map/));
ok('home sort control exists', () => assert.match(source('app/blog/_components/BlogToolbar.tsx'),/name="sort"/));
ok('home search preserves category', () => assert.match(source('app/blog/_components/BlogSearch.tsx'),/name="category"/));
ok('home search preserves oldest sort', () => assert.match(source('app/blog/_components/BlogSearch.tsx'),/name="sort"/));
ok('home numbered links have aria-current', () => assert.match(source('app/blog/_components/BlogPagination.tsx'),/aria-current/));
ok('home rejects invalid page', () => assert.match(source('app/blog/page.tsx'),/if \(!listing\.valid\) notFound\(\)/));
ok('category search uses published-only filter', () => assert.match(source('app/blog/category/[slug]/page.tsx'),/filterPublishedPosts\(allPosts, query, category\.slug\)/));
ok('category search form remains accessible with no posts', () => assert.match(source('app/blog/category/[slug]/page.tsx'),/<details open=\{Boolean\(query\)\}/));
ok('category search preserves sort', () => assert.match(source('app/blog/category/[slug]/page.tsx'),/name="sort" value="oldest"/));
ok('category numbered links have aria-current', () => assert.match(source('app/blog/category/[slug]/_components/CategoryPagination.tsx'),/aria-current/));
ok('category page rejects invalid page', () => assert.match(source('app/blog/category/[slug]/page.tsx'),/if \(!listing\.valid\) notFound\(\)/));
ok('pricing article publishes without fabricated review', () => {
  assert(realPublication.isPublishableArticle(costArticle.houstonCostArticle));
  assert.equal(costArticle.houstonCostArticle.reviewer, undefined);
  assert.equal(costArticle.houstonCostArticle.faqs.length, 6);
});
ok('booking config untouched by blog code', () => assert(!source('app/blog/_components/BlogToolbar.tsx').includes('bookingConfig')));
for (const relative of [
 'lib/blog/listing.ts', 'app/blog/page.tsx', 'app/blog/_components/BlogHero.tsx',
 'app/blog/_components/BlogSearch.tsx','app/blog/_components/BlogToolbar.tsx',
 'app/blog/_components/BlogPagination.tsx','app/blog/category/[slug]/page.tsx',
 'app/blog/category/[slug]/_components/CategoryPagination.tsx']) {
 ok(`TS/TSX parses: ${relative}`, () => {
  const out=ts.transpileModule(source(relative),{fileName:relative,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}});
  assert.equal((out.diagnostics||[]).filter((d)=>d.category===ts.DiagnosticCategory.Error).length,0);
 });
}
console.log(`\n${count}/${count} focused tests passed. These are synthetic in-memory tests; they are NOT browser/production build QA.`);
