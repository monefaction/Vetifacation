import {spawn} from 'node:child_process';
import fs from 'node:fs';
import {chromium} from '/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const root=process.cwd();const server=spawn(root+'/tooling/node_modules/node/bin/node',['node_modules/next/dist/bin/next','start','--port','3003','--hostname','127.0.0.1'],{cwd:root+'/responsive-work/Vetifaction_Updated',stdio:'pipe'});
const failures=[],results=[];fs.mkdirSync('responsive-evidence',{recursive:true});
try {
 await new Promise((resolve,reject)=>{server.stdout.on('data',d=>{if(d.toString().includes('Ready'))resolve()});server.on('exit',c=>reject(Error('server '+c)))});
 const browser=await chromium.launch({executablePath:root+'/browser-bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
 const measure=()=>({overflow:[...document.querySelectorAll('header a,header button,main *,body>div.fixed a')].filter(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>2&&r.height>2&&s.position!=='absolute'&&(r.right>innerWidth+1||r.left< -1)}).map(e=>({text:e.textContent?.slice(0,60),tag:e.tagName,class:e.className,x:e.getBoundingClientRect().x,width:e.getBoundingClientRect().width})),cta:[...document.querySelectorAll('body>div.fixed a')].map(e=>({text:e.textContent,width:e.clientWidth,height:e.clientHeight,overflow:e.scrollWidth>e.clientWidth+1})),h1:document.querySelectorAll('h1').length,cls:(window.layoutShifts||[]).reduce((a,b)=>a+b,0)});
 for(const [width,height] of [[320,568],[360,640],[390,844],[430,932],[667,375],[700,700],[701,700],[768,1024],[900,800],[901,800],[1024,768],[1440,900]]) {
  const page=await browser.newPage({viewport:{width,height},isMobile:width<768,hasTouch:width<1024});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.addInitScript(()=>{window.layoutShifts=[];new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.layoutShifts.push(e.value)}).observe({type:'layout-shift',buffered:true})});
  if(width<=430)await page.route(/\.(woff2)|\/_next\/image/,async route=>{await new Promise(r=>setTimeout(r,900));await route.continue()});
  const response=await page.goto('http://127.0.0.1:3003/payment-options',{waitUntil:'domcontentloaded'});const initial=await page.evaluate(measure);
  await page.waitForLoadState('networkidle');await page.evaluate(()=>document.fonts.ready);const loaded=await page.evaluate(measure);
  await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=650){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}});await page.waitForLoadState('networkidle');await page.locator('#payment-help-title').scrollIntoViewIfNeeded();await page.waitForLoadState('networkidle');await page.locator('footer').scrollIntoViewIfNeeded();await page.waitForLoadState('networkidle');await page.evaluate(async()=>{await Promise.all([...document.images].filter(i=>i.loading!=='lazy'||i.complete).map(i=>i.decode().catch(()=>{})))});await page.waitForTimeout(1200);
  const broken=await page.evaluate(()=>[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src));await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(400);
  if(width===390||width===1440)await page.screenshot({path:`responsive-evidence/payment-${width}.png`,fullPage:true});
  let menu=null;
  if(width<768){await page.getByRole('button',{name:'Open menu',exact:true}).click();menu=await page.locator('#mobile-primary-menu').evaluate(e=>{const r=e.getBoundingClientRect();return {bottom:r.bottom,viewport:innerHeight,scrollable:e.scrollHeight>e.clientHeight}});await page.locator('#mobile-primary-menu').getByRole('link',{name:'Payment Options',exact:true}).click();await page.waitForTimeout(250);if(await page.locator('#mobile-primary-menu').count())failures.push(`${width}: menu not closed`)}
  const row={width,height,status:response.status(),initial,loaded,broken,menu,errors};results.push(row);
  if(response.status()!==200||initial.overflow.length||loaded.overflow.length||loaded.cta.some(x=>x.overflow)||broken.length||errors.length||(menu&&menu.bottom>menu.viewport+1))failures.push(`${width}: viewport checks`);
  if(width===390){await page.setViewportSize({width:844,height:390});await page.waitForTimeout(300);const rotated=await page.evaluate(measure);if(rotated.overflow.length)failures.push('rotation');row.rotated=rotated;await page.setViewportSize({width:390,height:844});await page.addStyleTag({content:'html {font-size:20px !important}'});const zoom=await page.evaluate(measure);row.text125=zoom;if(zoom.overflow.length||zoom.cta.some(x=>x.overflow))failures.push('125% text');}
  await page.close();fs.writeFileSync('responsive-evidence/browser-results.json',JSON.stringify({results,failures},null,2));
 }
 const routes=['/','/concierge','/payment-options','/service-areas','/contact','/sitemap.xml',...['houston','stafford','missouri-city','sugar-land','fulshear','cypress','richmond','katy','rosenberg'].map(c=>'/mobile-vet-'+c+'-tx')];
 const routeResults=[];for(const route of routes){const res=await fetch('http://127.0.0.1:3003'+route);routeResults.push({route,status:res.status});if(res.status!==200)failures.push(route)}fs.writeFileSync('responsive-evidence/routes.json',JSON.stringify(routeResults,null,2));
 await browser.close();console.log(JSON.stringify({viewports:results.length,failures,routeResults}));if(failures.length)process.exitCode=1;
}finally{server.kill()}
