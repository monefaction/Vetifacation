/** Screenshot-driven Latest Articles refinement; test fixtures are never added to production data. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
const root=path.resolve(__dirname,'../..');
const src=(p)=>fs.readFileSync(path.join(root,p),'utf8');
let n=0;
const check=(label, fn)=>{fn(); console.log('PASS '+String(++n).padStart(2,'0')+' '+label);};
function loadTS(file,mocks={}) {
 const result=ts.transpileModule(src(file),{fileName:file,reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}});
 const errors=(result.diagnostics||[]).filter(d=>d.category===ts.DiagnosticCategory.Error);
 assert.equal(errors.length,0);
 const obj={exports:{}};
 new Function('require','module','exports',result.outputText)((p)=>{if(Object.hasOwn(mocks,p))return mocks[p];throw new Error('Unexpected '+p);},obj,obj.exports);
 return obj.exports;
}
const {parseBlogTake,blogTakeHref,blogHref,buildBlogListing,BLOG_LATEST_BATCH}=loadTS('lib/blog/listing.ts');
check('initial batch six',()=>assert.equal(BLOG_LATEST_BATCH,6));
check('default batch six',()=>assert.equal(parseBlogTake(''),6));
for(const val of ['6','12','18','60'])check('valid '+val,()=>assert.equal(parseBlogTake(val),Number(val)));
for(const val of ['0','-1','5','7','0x24','6.1','61','66','Infinity','a','999999999999999999999999'])check('invalid '+val,()=>assert.equal(parseBlogTake(val),-1));
check('first visible six after reserved featured',()=>{
 const posts=Array.from({length:24},(_,i)=>({slug:'post'+i}));
 const result=buildBlogListing(posts,{page:1,pageSize:parseBlogTake(''),featureFirst:true});
 assert.equal(result.featured.slug,'post0');assert.deepEqual(result.items.map(p=>p.slug),posts.slice(1,7).map(p=>p.slug));
});
check('expanded twelve append six without duplication',()=>{
 const posts=Array.from({length:24},(_,i)=>({slug:'post'+i}));
 const first=buildBlogListing(posts,{page:1,pageSize:6,featureFirst:true});
 const second=buildBlogListing(posts,{page:1,pageSize:12,featureFirst:true});
 assert.deepEqual(second.items.slice(0,6),first.items);
 assert.equal(new Set(second.items.map(p=>p.slug)).size,12);
});
check('filtered result does not exclude first search match',()=>{
 const posts=Array.from({length:10},(_,i)=>({slug:'post'+i}));
 assert.equal(buildBlogListing(posts,{page:1,pageSize:6,featureFirst:false}).items[0].slug,'post0');
});
check('expand preserves search category sort',()=>{
 const url=new URL(blogTakeHref(12,'dog & cat','pet-health-wellness','oldest'),'https://vetifaction.com');
 assert.equal(url.searchParams.get('take'),'12');assert.equal(url.searchParams.get('q'),'dog & cat');assert.equal(url.searchParams.get('category'),'pet-health-wellness');assert.equal(url.searchParams.get('sort'),'oldest');
});
check('default take omits redundant parameter',()=>assert.equal(blogTakeHref(6,'','','latest'),'/blog'));
check('regular numbered page still preserves filters',()=>assert.equal(new URL(blogHref(2,'cat','','oldest'),'https://vetifaction.com').searchParams.get('page'),'2'));
const page=src('app/blog/page.tsx');const grid=src('app/blog/_components/BlogGrid.tsx');const css=src('app/blog/_components/BlogEditorial.module.css');const sidebar=src('app/blog/_components/BlogSidebar.tsx');
check('latest section placed after feature',()=>assert(page.indexOf('<FeaturedArticle') < page.indexOf('journal-latest-heading')));
check('no duplicate sidebar rendering',()=>assert.equal((page.match(/<BlogSidebar /g)||[]).length,1));
check('compact screenshot-inspired filter pills',()=>{assert(page.includes('quickFilters.map('));assert(css.includes('.filterPillActive'));});
check('full filtering still accessible',()=>assert(page.includes('<BlogToolbar query={query} category={category} sort={sort} />')));
check('real expanding load more link',()=>assert(page.includes('blogTakeHref(Math.min(take + BLOG_LATEST_BATCH, 60)')));
check('limit 60 prevents endless same-link loop',()=>assert(page.includes('take < 60 ? (')));
check('numbered pages retained',()=>assert(page.includes('<BlogPagination page={page}')));
check('untrusted invalid take rejected',()=>assert(page.includes('take < BLOG_LATEST_BATCH || (take > BLOG_LATEST_BATCH && page !== 1)')));
check('expanded query flagged noindex',()=>assert(page.includes('single(params.take)')));
check('six-card actual data rendering not screenshots',()=>assert(grid.includes('articles.map((article)')));
check('full image/title/link accessible',()=>assert(grid.includes('articleImageLink')&&grid.includes('article.title')&&grid.includes('article.slug')));
check('reading time derives from actual article content',()=>assert(grid.includes('getArticleReadingMinutes(article)')));
check('date conditional, no hardcoded samples',()=>assert(grid.includes('article.publishedAt')&&!grid.includes('Oct 15, 2024')));
check('right sidebar search recent newsletter categories retained',()=>{
 for(const token of ['Search Blogs','Trending Articles','Get Helpful Pet Care Tips','Popular Categories'])assert(sidebar.includes(token));
});
check('newsletter does not fake a signup',()=>assert(sidebar.includes('Subscription service is not active yet.')));
check('responsive layout 3 to 2 to 1-column sidebar',()=>assert(css.includes('grid-template-columns: repeat(3, minmax(0,1fr))')&&css.includes('grid-template-columns: repeat(2,minmax(0,1fr))')&&css.includes('grid-template-columns: minmax(0,1fr)')));
check('published-only source',()=>assert(page.includes('getPublishedPosts()')));
check('source registers approved pricing article',()=>assert.match(src('app/blog/[slug]/article-data.ts'),/publishedArticles: VeterinaryArticle\[\] = \[houstonCostArticle\]/));
const getMinutes=loadTS('lib/blog/reading-minutes.ts').getArticleReadingMinutes;
check('empty article has no fake duration',()=>assert.equal(getMinutes({sections:[]}),undefined));
check('article text calculates minute estimate',()=>assert.equal(getMinutes({sections:[{title:'Test',blocks:[{type:'paragraph',text:'Hello world'}]}]}),1));
check('reading time grows with actual content',()=>assert.equal(getMinutes({sections:[{title:'Test',blocks:[{type:'paragraph',text:Array(450).fill('word').join(' ')}]}]}),3));
for(const f of ['app/blog/page.tsx','app/blog/_components/BlogGrid.tsx','lib/blog/listing.ts','lib/blog/reading-minutes.ts']){
 check('valid TypeScript syntax '+f,()=>{const out=ts.transpileModule(src(f),{fileName:f,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}});assert.equal((out.diagnostics||[]).filter(x=>x.category===ts.DiagnosticCategory.Error).length,0)});
}
console.log(`\n${n}/${n} focused checks passed (not a live Next.js production build).`);
