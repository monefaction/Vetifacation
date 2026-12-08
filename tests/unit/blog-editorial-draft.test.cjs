const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
function load(file) {
 const filename = path.resolve(root, file);
 const source = fs.readFileSync(filename, 'utf8');
 const {outputText} = ts.transpileModule(source, {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
 const module = {exports:{}};
 new Function('require','module','exports',outputText)((name)=>load(path.relative(root,path.resolve(path.dirname(filename),name+'.ts'))),module,module.exports);
 return module.exports;
}
const data = load('app/blog/[slug]/article-data.ts');
const {whatToExpectArticle: article} = load('app/blog/[slug]/what-to-expect-article.ts');
const slug = 'what-to-expect-in-home-pet-euthanasia';
assert.equal(article.status,'draft');
for(const key of ['publishedAt','updatedAt','author','reviewer','medicallyReviewedAt','editorialKind'])assert.equal(article[key],undefined);
assert.equal(data.isPublishableArticle(article),false);
assert.equal(data.isPublishableArticle({...article,status:'published'}),false);
assert(!data.publishedArticles.some(a=>a.slug===slug));
process.env.NODE_ENV='production';assert.equal(data.getArticleForPage(slug),undefined);
assert(data.getArticleForPage('in-home-pet-euthanasia-cost-houston'));
process.env.NODE_ENV='development';assert.equal(data.getArticleForPage(slug).slug,slug);
assert.equal(article.faqs.length,7);assert.equal(article.references.length,6);
const images=[article.image,...article.sections.flatMap(s=>s.blocks.filter(b=>b.type==='image'))];assert.equal(images.length,4);
for(const image of images){assert(image.alt.length>20);assert(image.width>0&&image.height>0);assert(fs.existsSync(path.join(root,'public',image.src)))}
const ids=article.sections.flatMap(s=>[s.id,...s.blocks.filter(b=>b.type==='subheading').map(b=>b.id)]);assert.equal(new Set(ids).size,ids.length);
assert(!JSON.stringify(article).includes('utm_source'));
console.log('PASS: editorial draft isolation, publication guard, existing post, 7 FAQs, 6 references, 4 local images, unique anchors and clean URLs.');
