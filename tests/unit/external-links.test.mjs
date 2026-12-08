import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { inspectExternal } from '../../scripts/audit-seo-external.mjs';
const url = 'https://example.org/resource';
for (const [status, expected] of [[200,'http-success-content-unverified'],[403,'access-restricted'],[429,'access-restricted'],[404,'http-not-found'],[410,'http-not-found'],[503,'server-error']]) {
  test(`HTTP ${status} classified correctly`, async () => assert.equal((await inspectExternal(url, async () => new Response(null,{status}))).result, expected));
}
test('DNS failure is not a broken link', async () => {
  const row = await inspectExternal(url, async () => { throw new Error('fetch failed', {cause:{code:'ENOTFOUND'}}); });
  assert.equal(row.result,'network-unverified'); assert.equal(row.detail,'ENOTFOUND');
});
test('login redirect is not an accessible resource', async () => {
  const row = await inspectExternal(url, async () => ({status:200,ok:true,url:'https://example.org/login',redirected:true,body:null}));
  assert.equal(row.result,'access-restricted');
});
const read = p => readFileSync(new URL('../../'+p,import.meta.url),'utf8');
test('approved URLs and contact fallbacks preserved', () => {
  assert.match(read('config/social.ts'), /61595603895562/);
  assert.match(read('config/social.ts'), /instagram\.com\/vetifaction\//);
  assert.match(read('components/layout/SiteFooter.tsx'), /https:\/\/monefaction\.com\//);
  assert.match(read('config/external-links.ts'), /https:\/\/vetifaction\.ourvet\.com\/pet\//);
  for (const p of ['app/_components/HomePharmacy.tsx','data/navigation.ts','components/layout/TabletNavigation.tsx']) assert.match(read(p), /pharmacyLink\.url/);
  assert.match(read('app/_components/HomePharmacy.tsx'), /href="\/contact"/);
  const memorial=read('app/cremation-aftercare/_components/AftercareSupportCards.tsx');
  assert.match(memorial,/view\.publitas\.com\/96048\/3055022/); assert.match(memorial,/gatewayservicesinc\.com\/gateway-for-families/); assert.match(memorial,/href="\/contact"/);
  for (const p of ['houston-cost-article.ts','what-to-expect-article.ts']) assert.match(read('app/blog/[slug]/'+p),/pubmed\.ncbi\.nlm\.nih\.gov\/27685363\//);
});
