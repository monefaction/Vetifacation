import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (relative) => fs.readFileSync(path.join(root, relative), "utf8");
const expected = {
  phone: "+1 (346) 558-0379",
  phoneE164: "+13465580379",
  phoneHref: "tel:+13465580379",
};
const contact = read("config/contact.ts");
for (const [field, value] of Object.entries(expected)) {
  assert(contact.includes(`${field}: "${value}"`), `Incorrect ${field} in config/contact.ts`);
}

// Scan only authored text/configuration, not compressed image/font files.
const scanDirs = ["app", "components", "config", "data", "lib", "scripts", "styles", "tests", "types"];
const textExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json", ".css", ".svg", ".md"]);
const stale = new RegExp("481" + String.raw`[\\s().-]*` + "0216");
let checked = 0;
function visit(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git"].includes(entry.name)) continue;
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      visit(absolute);
    } else if (textExtensions.has(path.extname(entry.name).toLowerCase())) {
      const contents = fs.readFileSync(absolute, "utf8");
      assert(!stale.test(contents), `Old phone number remains: ${path.relative(root, absolute)}`);
      checked++;
    }
  }
}
for (const dir of scanDirs) visit(path.join(root, dir));
assert(read("data/editorial-city-pages.ts").includes("(346) 558-0379"));
assert(read("components/locations/EditorialCityPage.tsx").includes("\\(346\\) 558-0379"));
console.log(`Phone consistency passed: ${expected.phone} / ${expected.phoneHref}; checked ${checked} authored files.`);
