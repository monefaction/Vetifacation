const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
const originalResolve = Module._resolveFilename;
Module._resolveFilename = function (name, ...args) {
  return originalResolve.call(this, name.startsWith('@/') ? path.join(root, name.slice(2)) : name, ...args);
};
require.extensions['.ts'] = (module, filename) => {
  const output = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true } }).outputText;
  module._compile(output, filename);
};
const { visitRequestFormSchema, visitRequestSchema } = require('../../lib/validation/visit-request.ts');
const { visitRequestServices } = require('../../data/visit-request-options.ts');
const { serviceAreas } = require('../../data/locations.ts');
const { petTypes, preferredTimeWindows } = require('../../types/form.ts');
const valid = {name:'Test Owner', phone:'+13465580379', email:'owner@example.test', petName:'Milo', petType:petTypes[0], service:visitRequestServices[0].value, city:serviceAreas[0], preferredDate:'2026-11-15', preferredTime:preferredTimeWindows[0], message:'Test request', smsConsent:false, website:''};
test('patched matcher supports legacy callable and modern named APIs', () => {
  const mm = require('minimatch');
  assert.equal(mm('app/payment-options/page.tsx','app/**/*.tsx'),true);
  assert.equal(mm.minimatch('file.ts','*.js'),false);
  assert.equal(mm.defaults({nocase:true})('FILE.TS','*.ts'),true);
  assert.equal(new mm.Minimatch('**/*.tsx').match('app/page.tsx'),true);
  assert.deepEqual(mm.braceExpand('{app,lib}/*.ts'),['app/*.ts','lib/*.ts']);
  assert.equal(mm('node_modules/file.js','!node_modules/**'),false);
  assert(require('glob').sync('app/payment-options/*.tsx',{cwd:root}).length >= 2);
});
test('Zod 4 retains visit form validation and rejects malformed fields', () => {
  assert.equal(visitRequestFormSchema.safeParse(valid).success,true);
  for(const changes of [{email:'bad'},{name:'x'},{preferredDate:'2026-02-30'},{city:'Unknown'},{website:'spam'},{smsConsent:'yes'},{message:'a'.repeat(20001)}]) assert.equal(visitRequestFormSchema.safeParse({...valid,...changes}).success,false);
  assert.equal(visitRequestSchema.safeParse({...valid,startedAt:Date.now(),requestId:'b3ab38d4-7591-40c4-a236-e77cabddc447'}).success,true);
});
test('React Hook Form resolver reports Zod 4 field errors', async () => {
  const {zodResolver}=require('@hookform/resolvers/zod');
  const resolver=zodResolver(visitRequestFormSchema);
  const result=await resolver({...valid,email:'bad'}, {}, {criteriaMode:'firstError',fields:{},shouldUseNativeValidation:false});
  assert(result.errors.email);
  const success=await resolver(valid, {}, {criteriaMode:'firstError',fields:{},shouldUseNativeValidation:false});
  assert.deepEqual(success.errors,{});
});
test('Resend upgrade preserves HTML/text payload and idempotency without sending email', async () => {
  const originalFetch=global.fetch;const seen=[];
  process.env.RESEND_API_KEY='re_test_not_a_real_key';process.env.VISIT_REQUEST_EMAIL_FROM='Vetifaction <sender@example.test>';process.env.BUSINESS_NOTIFICATION_EMAIL='owner@example.test';
  global.fetch=async (url,options)=>{seen.push({url:String(url),options});return new Response(JSON.stringify({id:'test-email'}),{status:200,headers:{'Content-Type':'application/json'}})};
  try {
    const {sendOwnerVisitRequestEmail,sendClientVisitRequestEmail}=require('../../lib/notifications/visit-request-email.ts');
    const input={...valid,startedAt:Date.now(),requestId:'b3ab38d4-7591-40c4-a236-e77cabddc447'};
    assert.equal((await sendOwnerVisitRequestEmail(input,'TEST')).sent,true);
    assert.equal((await sendClientVisitRequestEmail(input,'TEST')).sent,true);
    assert.equal(seen.length,2);
    for(const item of seen){const body=JSON.parse(item.options.body);assert(body.html);assert(body.text);assert(new Headers(item.options.headers).get('idempotency-key'))}
  } finally {global.fetch=originalFetch}
});
