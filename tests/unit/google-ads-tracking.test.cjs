const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const Module = require('node:module');
const root = path.resolve(__dirname,'../..');
const oldResolve = Module._resolveFilename;
const oldTs = require.extensions['.ts'];
let tracking;
try {
  Module._resolveFilename = function(id,parent,...args) { return oldResolve.call(this,id.startsWith('@/')?path.join(root,id.slice(2)):id,parent,...args); };
  require.extensions['.ts'] = (mod,file) => mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
  tracking = require(path.join(root,'lib/analytics/google-ads.ts'));
} finally {
  Module._resolveFilename = oldResolve;
  if(oldTs) require.extensions['.ts']=oldTs; else delete require.extensions['.ts'];
}
test('approved contacts only; no personal or emergency destinations',()=>{
  const classify=tracking.classifyContactLink;
  assert.equal(classify('tel:+1 (346) 558-0379'),'vetifaction_phone_click');
  assert.equal(classify('mailto:info@vetifaction.com?subject=private'),'vetifaction_email_click');
  assert.equal(classify('https://vet.digitail.io/clinics/vetifaction/?x=1'),'vetifaction_booking_click');
  for(const href of ['tel:911','mailto:other@example.com','/contact','https://vet.digitail.io/clinics/other','https://evil.example/clinics/vetifaction']) assert.equal(classify(href),null);
});
test('intent event is minimal and distinct from Ads conversion',()=>{
  const target={dataLayer:[{event:'gtm.js'}],gtag(){throw Error('must not call gtag');}};
  tracking.recordContactIntent(target,'vetifaction_phone_click');
  assert.deepEqual(target.dataLayer,[{event:'gtm.js'},{event:'vetifaction_phone_click'}]);
});
test('success conversion sends exactly supplied destination; failures are isolated',()=>{
  const calls=[]; tracking.recordContactConversion({gtag:(...args)=>calls.push(args)});
  assert.deepEqual(calls,[['event','conversion',{send_to:'AW-18592242134/JdehCLPGuL8dENazvKFF'}]]);
  assert.doesNotThrow(()=>tracking.recordContactConversion({}));
  assert.doesNotThrow(()=>tracking.recordContactConversion({gtag(){throw Error('blocked');}}));
});
test('root retains one GTM bootstrap and Ads config, with no global conversion event',()=>{
  const layout=fs.readFileSync(path.join(root,'app/layout.tsx'),'utf8');
  assert.equal((layout.match(/gtm\.js\?id=/g)||[]).length,1);
  assert.equal((layout.match(/gtag\/js\?id=/g)||[]).length,1);
  assert.equal((layout.match(/GTM-WWPGFWH7/g)||[]).length,2); assert.doesNotMatch(layout,/GTM-PGKJ47RD/); assert.match(layout,/ns\.html\?id=GTM-WWPGFWH7/);
  assert.match(layout,/gtag\('config', '\$\{googleAdsId\}'/); assert.match(layout,/<ContactIntentTracking\s*\/>/);
  assert.doesNotMatch(layout,/recordContactConversion|gtag\('event',\s*'conversion'/);
});
test('contact form calls conversion only after server success',()=>{
  const form=fs.readFileSync(path.join(root,'components/forms/ContactForm.tsx'),'utf8');
  const page=fs.readFileSync(path.join(root,'app/contact/page.tsx'),'utf8');
  assert.ok(form.indexOf('if (!r.ok) throw') < form.indexOf('recordContactConversion(window'));
  assert.ok(form.indexOf('setStatus("success")') < form.indexOf('recordContactConversion(window'));
  assert.match(form,/if \(submitting.current\) return/); assert.doesNotMatch(page,/<ContactForm/);
});
