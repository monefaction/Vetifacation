/* Run against the deployed site or a running production build. Read-only GETs.
 * Usage: npm run check:seo-live -- https://vetifaction.com
 * External links are inventoried, not requested; verify third-party destinations separately. */
const origin = new URL(process.argv[2] || 'https://vetifaction.com').origin;
const issues = [], pages = new Map(), external = new Set(), titles = new Map(), pending = new Set();
const decode = s => s.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi, m => {
  const named = {'&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>'};
  if (named[m.toLowerCase()]) return named[m.toLowerCase()];
  return String.fromCodePoint(m[2].toLowerCase()==='x'?parseInt(m.slice(3,-1),16):Number(m.slice(2,-1)));
});
const get = url => fetch(url,{redirect:'manual',signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Vetifaction SEO QA/1.0'}});
const attributes = tag => Object.fromEntries([...tag.matchAll(/\b([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m=>[m[1].toLowerCase(),decode(m[2]??m[3])]));
async function inspect(url){
  if(pages.has(url))return pages.get(url);
  const row={url,ids:new Set(),links:[]};pages.set(url,row);
  try{
    const response=await get(url);row.status=response.status;
    if(response.status>=300&&response.status<400){issues.push(`Redirect ${response.status}: ${url} -> ${response.headers.get('location')}`);await response.body?.cancel();return row;}
    if(!response.ok){issues.push(`HTTP ${response.status}: ${url}`);await response.body?.cancel();return row;}
    if(!response.headers.get('content-type')?.includes('text/html')){await response.body?.cancel();return row;}
    const html=await response.text();
    row.title=decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'').trim();
    for(const tag of html.matchAll(/<(?:a|link|meta|[\w-]+)\b[^>]*>/gi)){
      const a=attributes(tag[0]);if(a.id)row.ids.add(a.id);
      if(/^<a\b/i.test(tag[0])&&a.href){try{const dest=new URL(a.href,url);if(!/^https?:$/.test(dest.protocol))continue;if(dest.origin!==origin){external.add(dest.href);continue;}const hash=dest.hash;dest.hash='';row.links.push({url:dest.href,hash});}catch{issues.push(`Invalid link: ${url} -> ${a.href}`);}}
      if(/^<link\b/i.test(tag[0])&&a.rel==='canonical')row.canonical=a.href;
      if(/^<meta\b/i.test(tag[0])&&a.name==='robots')row.robots=a.content;
    }
  }catch(e){issues.push(`Request failed: ${url}: ${e.cause?.code||e.message}`);}
  return row;
}
try{
  const response=await get(origin+'/sitemap.xml');if(!response.ok)throw Error(`Sitemap HTTP ${response.status}`);
  const xml=await response.text();const sitemap=[...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(decode(m[1]),origin).href))];if(!sitemap.length)throw Error('Sitemap has no URLs');
  // For local production tests, map official sitemap paths to the local origin.
  for(const item of sitemap){const u=new URL(item);pending.add(new URL(u.pathname+u.search,origin).href);}
  const canonicalPages=[...pending];
  for(const url of canonicalPages){const row=await inspect(url);if(row.status!==200)continue;if(!row.title)issues.push(`Missing title: ${url}`);else{const normalized=row.title.toLowerCase().replace(/\s+/g,' ');if(titles.has(normalized))issues.push(`Duplicate title: ${titles.get(normalized)} and ${url}`);else titles.set(normalized,url);if((row.title.match(/\bVetifaction\b/gi)||[]).length!==1)issues.push(`Brand not present exactly once: ${url}`);}if(/noindex/i.test(row.robots||''))issues.push(`Sitemap page is noindex: ${url}`);for(const link of row.links)pending.add(link.url);}
  // Only one hop outside the sitemap; filtered/paginated links cannot cause infinite crawl.
  for(const url of pending)await inspect(url);
  for(const url of canonicalPages)for(const link of pages.get(url)?.links||[]){if(link.hash&&pages.get(link.url)?.status===200&&!pages.get(link.url).ids.has(decodeURIComponent(link.hash.slice(1))))issues.push(`Missing fragment: ${url} -> ${link.url}${link.hash}`);}
  console.log(JSON.stringify({origin,sitemapPages:canonicalPages.length,checkedDestinations:pages.size,externalUrls:[...external].sort(),issues},null,2));
}catch(e){console.error(`Live audit blocked: ${e.cause?.code||e.message}`);process.exitCode=1;}
if(issues.length)process.exitCode=1;
