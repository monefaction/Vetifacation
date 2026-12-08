/** Read-only external HTTP audit. No requests are sent by website visitors. */
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

export async function inspectExternal(url, request = fetch) {
  try {
    const response = await request(url, {
      method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000),
      headers: { 'User-Agent': 'Vetifaction-Link-Audit/1.0' },
    });
    const status = response.status;
    const finalUrl = response.url || url;
    const login = /\/(?:login|checkpoint|challenge|signin)(?:[/?#]|$)/i.test(new URL(finalUrl).pathname);
    const result = status === 404 || status === 410 ? 'http-not-found'
      : [401, 403, 429, 451].includes(status) || login ? 'access-restricted'
      : response.ok ? 'http-success-content-unverified'
      : status >= 500 ? 'server-error' : 'other-http-status';
    await response.body?.cancel().catch(() => {});
    return { url, finalUrl, status, redirected: response.redirected, result };
  } catch (error) {
    return { url, status: null, result: 'network-unverified', detail: error.cause?.code || error.name || 'Error' };
  }
}

async function main() {
  // Audit literal source destinations (including drafts). The live crawler inventories rendered URLs separately.
  const inventory = JSON.parse(execFileSync(process.execPath, ['scripts/audit-seo-source.cjs'], { encoding: 'utf8' }));
  const urls = [...new Set(inventory.externalUrls)];
  const results = [];
  for (let i = 0; i < urls.length; i += 4) results.push(...await Promise.all(urls.slice(i, i + 4).map(url => inspectExternal(url))));
  const counts = {};
  for (const row of results) counts[row.result] = (counts[row.result] || 0) + 1;
  console.log(JSON.stringify({ scope: 'External source URL HTTP responses; not browser/content or live crawl verification', counts, results }, null, 2));
  if (results.some(row => row.result === 'http-not-found')) process.exitCode = 1;
  else if (results.some(row => row.result !== 'http-success-content-unverified')) process.exitCode = 2;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main().catch(error => { console.error(error.message); process.exitCode = 2; });
