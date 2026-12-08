#!/usr/bin/env node

const canonicalOrigin = process.env.AUDIT_CANONICAL_ORIGIN || "https://www.vetifaction.com";
const targets = [
  "http://vetifaction.com/",
  "https://vetifaction.com/",
  "http://www.vetifaction.com/",
  "https://www.vetifaction.com/",
];

const redirectStatuses = new Set([301, 302, 303, 307, 308]);

async function fetchWithTimeout(url, options = {}, timeoutMs = 15000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const started = performance.now();
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return { response, elapsedMs: performance.now() - started };
  } finally {
    clearTimeout(timer);
  }
}

async function trace(startUrl) {
  const hops = [];
  let current = startUrl;
  for (let i = 0; i < 6; i += 1) {
    const { response, elapsedMs } = await fetchWithTimeout(current, {
      method: "GET",
      redirect: "manual",
      headers: { "user-agent": "Vetifaction-Network-Audit/1.0" },
    });
    const location = response.headers.get("location");
    hops.push({
      url: current,
      status: response.status,
      elapsedMs: Math.round(elapsedMs),
      location,
      cacheControl: response.headers.get("cache-control"),
      server: response.headers.get("server"),
      via: response.headers.get("via"),
      age: response.headers.get("age"),
      xPoweredBy: response.headers.get("x-powered-by"),
    });

    if (!redirectStatuses.has(response.status) || !location) break;
    current = new URL(location, current).toString();
  }
  return hops;
}

let failed = false;
for (const target of targets) {
  console.log(`\n=== ${target} ===`);
  try {
    const hops = await trace(target);
    hops.forEach((hop, index) => {
      const suffix = hop.location ? ` -> ${hop.location}` : "";
      console.log(`${index + 1}. ${hop.status} ${hop.url} (${hop.elapsedMs} ms)${suffix}`);
      if (index === hops.length - 1) {
        console.log(`   cache-control: ${hop.cacheControl ?? "(none)"}`);
        console.log(`   server: ${hop.server ?? "(none)"}`);
        console.log(`   via: ${hop.via ?? "(none)"}`);
        console.log(`   age: ${hop.age ?? "(none)"}`);
        console.log(`   x-powered-by: ${hop.xPoweredBy ?? "(none)"}`);
      }
    });

    const redirectCount = hops.filter((hop) => redirectStatuses.has(hop.status)).length;
    const finalUrl = hops.at(-1)?.url;
    const expected = new URL("/", canonicalOrigin).toString();
    if (redirectCount > 1) {
      failed = true;
      console.error(`   WARNING: ${redirectCount} redirects detected; target is <= 1.`);
    }
    if (finalUrl && new URL(finalUrl).origin !== new URL(expected).origin) {
      failed = true;
      console.error(`   WARNING: final origin ${new URL(finalUrl).origin} does not match canonical ${new URL(expected).origin}.`);
    }
  } catch (error) {
    failed = true;
    console.error(`   ERROR: ${error instanceof Error ? error.message : String(error)}`);
  }
}

console.log(`\nCanonical origin expected by source: ${canonicalOrigin}`);
console.log("Target behavior: each non-canonical entry should reach the canonical HTTPS origin in at most one redirect.");
process.exitCode = failed ? 1 : 0;
