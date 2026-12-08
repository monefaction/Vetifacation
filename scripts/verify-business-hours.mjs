import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const config = read("data/business.ts");
assert.match(config, /opens:\s*"08:00",\s*closes:\s*"17:00",\s*label:\s*"8:00 AM – 5:00 PM"/);

for (const file of [
  "components/layout/AnnouncementBar.tsx",
  "components/layout/SiteFooter.tsx",
  "app/_components/HomeHeroHighlights.tsx",
  "app/_components/HomeFaq.tsx",
  "app/contact/_components/ContactDetails.tsx",
]) {
  assert(read(file).includes("business.hours.label"), `${file} must use shared business hours`);
}
const city = read("data/editorial-city-pages.ts");
assert.equal((city.match(/\*\*Listed hours:\*\* 8:00 AM – 5:00 PM/g) || []).length, 9);
const cityRender = read("components/locations/EditorialCityPage.tsx");
assert(cityRender.includes("business.hours.label"), "City detail must use central hours at render time");
const schema = read("lib/seo/structured-data.ts");
assert(schema.includes("openingHoursSpecification"));
assert(schema.includes("opens: business.hours.opens"));
assert(schema.includes("closes: business.hours.closes"));
assert(!schema.includes("dayOfWeek"), "Do not guess weekdays");

const times = read("types/form.ts");
for (const slot of ["8:00 AM – 11:00 AM", "11:00 AM – 2:00 PM", "2:00 PM – 5:00 PM", "Flexible"]) {
  assert(times.includes(`"${slot}"`), `Keep valid visit-request option ${slot}`);
}
assert(!times.includes("5:00 PM – 8:00 PM"), "Do not offer out-of-hours visit slot");
assert(read("lib/validation/visit-request.ts").includes("z.enum(preferredTimeWindows)"), "Server must validate the same time options");

const roots = ["app", "components", "config", "data", "lib", "types"];
const exts = new Set([".tsx", ".ts", ".jsx", ".js", ".mjs", ".mdx", ".json"]);
let count = 0;
function walk(directory) {
  for (const item of fs.readdirSync(path.join(root, directory), { withFileTypes: true })) {
    const rel = path.join(directory, item.name);
    if (item.isDirectory()) {
      if (!["node_modules", ".next", ".git"].includes(item.name)) walk(rel);
    } else if (exts.has(path.extname(item.name))) {
      const contents = read(rel);
      assert(!/8:00\s*PM|20:00|5:00\s*PM\s*[–—-]\s*8:00\s*PM/.test(contents), `Stale closing time in ${rel}`);
      count++;
    }
  }
}
roots.forEach(walk);
console.log(`Business hours verified: 8:00 AM – 5:00 PM; ${count} authored source files scanned; all nine city entries and request time windows checked.`);
