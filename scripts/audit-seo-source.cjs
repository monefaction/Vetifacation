/* Source-only SEO regression check. Use after npm ci (TypeScript is already a devDependency).
 * Checks the title template, static route metadata, current article/category data,
 * literal JSX/data/Markdown internal links and literal fragment targets. It does not
 * replace a rendered-site crawler or validate external HTTP responses. */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const Module = require('node:module');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const walk = dir => fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const rel = p => path.relative(root,p).split(path.sep).join('/');
const parse = p => ts.createSourceFile(p,read(p),ts.ScriptTarget.Latest,true,p.endsWith('.tsx')?ts.ScriptKind.TSX:ts.ScriptKind.TS);
const issues = [];
const titles = [];
const layout = read('app/layout.tsx');
const template = layout.match(/template:\s*"([^"]+)"/)?.[1];
if (!template || !template.includes('%s')) throw Error('Root title template not found');
function addTitle(route,raw,absolute=false,index=true) {
  if (!raw) {issues.push(`Missing title: ${route}`);return;}
  const title = absolute ? raw : template.replace('%s',raw);
  titles.push({route,title,index});
  if ((title.match(/\bVetifaction\b/gi)||[]).length!==1) issues.push(`Brand must appear exactly once: ${route}: ${title}`);
}
// Load the actual data modules (not UI components) using the project's TypeScript compiler.
const oldResolve=Module._resolveFilename, oldTs=require.extensions['.ts'];
Module._resolveFilename=function(request,parent,...rest){return oldResolve.call(this,request.startsWith('@/')?path.join(root,request.slice(2)):request,parent,...rest);};
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
let categories,posts,cityPages,siteConfig;
try { ({blogCategories:categories}=require(path.join(root,'data/blog-categories.ts'))); ({getPublishedPosts:posts}=require(path.join(root,'lib/blog/get-posts.ts'))); posts=posts(); ({cityPages}=require(path.join(root,'data/city-pages.ts'))); ({siteConfig}=require(path.join(root,'config/site.ts'))); }
finally {Module._resolveFilename=oldResolve;if(oldTs)require.extensions['.ts']=oldTs;else delete require.extensions['.ts'];}
const pageFiles=walk(path.join(root,'app')).filter(p=>p.endsWith('/page.tsx')).map(rel);
const routes=new Set(pageFiles.filter(p=>!p.includes('[')).map(p=>p==='app/page.tsx'?'/':'/'+p.slice(4,-9)));
const unfinished=new Set(['/privacy-policy','/terms','/accessibility']);
const redirectRoutes=new Set(['/book-appointment',...cityPages.map(c=>'/locations/'+c.city.toLowerCase().replace(/\s+/g,'-'))]);
for(const c of categories) routes.add('/blog/category/'+c.slug);
for(const p of posts) routes.add('/blog/'+p.slug);
const consts = (source) => {const result=new Map();for(const s of source.statements)if(ts.isVariableStatement(s))for(const d of s.declarationList.declarations)if(ts.isIdentifier(d.name)&&d.initializer)result.set(d.name.text,d.initializer);return result;};
function stringValue(n,vars){if(!n)return; if(ts.isStringLiteralLike(n))return n.text;if(ts.isIdentifier(n))return stringValue(vars.get(n.text),vars);if(ts.isTemplateExpression(n)){let out=n.head.text;for(const span of n.templateSpans){const value=span.expression.getText()==='siteConfig.name'?siteConfig.name:stringValue(span.expression,vars);if(value===undefined)return;out+=value+span.literal.text;}return out;}}
const prop=(n,name)=>n&&ts.isObjectLiteralExpression(n)?n.properties.find(p=>ts.isPropertyAssignment(p)&&p.name.getText().replace(/['"]/g,'')===name)?.initializer:undefined;
for(const file of pageFiles){
 if(file.includes('[')||file==='app/book-appointment/page.tsx')continue;
 const route=file==='app/page.tsx'?'/':'/'+file.slice(4,-9), source=parse(file), vars=consts(source);
 let m=vars.get('metadata'), title=prop(m,'title');
 if(!title && m && ts.isCallExpression(m)&&m.expression.getText()==='editorialCityMetadata')title=m.arguments[1];
 if(!title && route==='/blog')title=(()=>{let t;const visit=n=>{if(ts.isVariableDeclaration(n)&&n.name.getText()==='title')t=n.initializer;ts.forEachChild(n,visit);};visit(source);return t;})();
 const absolute=prop(title,'absolute');addTitle(route,stringValue(absolute||title,vars),Boolean(absolute),!unfinished.has(route));
}
for(const c of categories)addTitle('/blog/category/'+c.slug,c.seoTitle,false,posts.some(p=>p.category.href==='/blog/category/'+c.slug));
for(const p of posts)addTitle('/blog/'+p.slug,p.seoTitle||p.title,Boolean(p.seoTitle));
const seen=new Map();for(const row of titles){const key=row.title.toLowerCase().replace(/\s+/g,' ').trim();if(seen.has(key))issues.push(`Duplicate title: ${seen.get(key)} and ${row.route}`);else seen.set(key,row.route);}
const files=['app','components','data','config','lib'].flatMap(d=>walk(path.join(root,d))).filter(p=>/\.tsx?$/.test(p)).map(rel);
const ids=new Map();
for(const file of files){const code=read(file);for(const m of code.matchAll(/\bid\s*=\s*["']([^"']+)["']/g)){if(!ids.has(m[1]))ids.set(m[1],[]);ids.get(m[1]).push(file);}}
const links=new Map(),external=new Set(),dynamic=new Set();
function check(value,file,line){if(!value||/^(tel:|mailto:|data:)/i.test(value))return;
 if(value.includes('${')){dynamic.add(`${file}: ${value}`);return;}
 if(!/^(\/|#|https?:)/i.test(value))return;
 let url;try{url=new URL(value,siteConfig.url);}catch{issues.push(`Invalid URL ${value} at ${file}:${line}`);return;}
 if(url.hostname!==new URL(siteConfig.url).hostname&&url.hostname!=='www.vetifaction.com'){external.add(url.href);return;}
 const key=`${file}:${line} ${value}`;if(links.has(key))return;links.set(key,value);
 const route=url.pathname.replace(/\/$/,'')||'/';
 if(!value.startsWith('#')){
 if(unfinished.has(route))issues.push(`Link to unfinished route: ${key}`);
 else if(redirectRoutes.has(route))issues.push(`Link to redirect route: ${key}`);
 else if(!routes.has(route)&&!fs.existsSync(path.join(root,'public',route))&&!(/^\/(?:icon\.png|favicon\.ico|apple-icon\.png)$/.test(route)&&fs.existsSync(path.join(root,'app',route)))&&!['/sitemap.xml','/robots.txt'].includes(route))issues.push(`Missing internal route: ${key}`);
 }
 if(url.hash){const fragment=decodeURIComponent(url.hash.slice(1));const owners=ids.get(fragment)||[];const targetDir=value.startsWith('#')?file.split('/').slice(0,2).join('/'):'app'+(route==='/'?'':route);if(!owners.some(p=>p==='app/layout.tsx'||p.startsWith(targetDir+'/')||p===targetDir+'/page.tsx'))issues.push(`Unresolved literal fragment: ${key}`);}
}
for(const file of files){const source=parse(file);const visit=n=>{
 const line=source.getLineAndCharacterOfPosition(n.getStart(source)).line+1;
 if(ts.isJsxAttribute(n)&&['href','action'].includes(n.name.getText())){let v=n.initializer;if(v&&ts.isJsxExpression(v))v=v.expression;if(v&&ts.isStringLiteralLike(v))check(v.text,file,line);else if(v)dynamic.add(`${file}: ${v.getText()}`);}
 if(ts.isPropertyAssignment(n)&&['href','serviceHref','url','facebook','instagram','youtube'].includes(n.name.getText().replace(/['"]/g,''))&&ts.isStringLiteralLike(n.initializer)){// url is also used by schema data; ignore fragments there.
 if(n.name.getText().replace(/['"]/g,'')!=='url'||!n.initializer.text.includes('#'))check(n.initializer.text,file,line);}
 if(ts.isStringLiteralLike(n))for(const m of n.text.matchAll(/\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g))check(m[1],file,line);
 ts.forEachChild(n,visit);};visit(source);}
// Validate data-derived navigation and public article relationships.
for(const c of cityPages){check('/'+c.slug,'data/city-pages.ts',0);for(const h of c.serviceHighlights)check(h.href,'data/city-pages.ts',0);}
for(const c of categories){check(c.serviceHref,'data/blog-categories.ts',0);for(const slug of c.relatedCategorySlugs)check('/blog/category/'+slug,'data/blog-categories.ts',0);}
for(const p of posts){check(p.category.href,'lib/blog/get-posts.ts',0);check(p.service.href,'lib/blog/get-posts.ts',0);}
console.log(JSON.stringify({scope:'Source metadata and link references; not rendered HTTP verification',titleCount:titles.length,indexableTitles:titles.filter(t=>t.index).length,titles,internalLinkReferences:links.size,uniqueInternalDestinations:new Set(links.values()).size,externalLiteralUrls:external.size,externalUrls:[...external].sort(),dynamicExpressions:dynamic.size,issues},null,2));
if(issues.length)process.exitCode=1;
