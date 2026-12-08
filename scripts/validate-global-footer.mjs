import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const fail = (message) => {
  console.error(`Footer lock validation failed: ${message}`);
  process.exit(1);
};
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const layout = read("app/layout.tsx");
if (!layout.includes('import SiteFooter from "@/components/layout/SiteFooter"')) {
  fail("app/layout.tsx must import the shared SiteFooter.");
}
if ((layout.match(/<SiteFooter\s*\/>/g) || []).length !== 1) {
  fail("app/layout.tsx must render exactly one shared <SiteFooter />.");
}

const footer = read("components/layout/SiteFooter.tsx");
for (const required of [
  'data-footer-design="home-locked"',
  "site-footer-home-locked",
  "bg-[linear-gradient(135deg,#EEF7F4_0%,#FFF9F0_42%,#E3F3F5_100%)]",
  "bg-vet-orange",
  "Book an Appointment",
  "NewsletterSignup",
]) {
  if (!footer.includes(required)) fail(`shared footer is missing locked home-footer token: ${required}`);
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

const cssFiles = [path.join(root, "app"), path.join(root, "styles"), path.join(root, "components")]
  .filter(fs.existsSync)
  .flatMap((dir) => walk(dir))
  .filter((file) => file.endsWith(".css"));

for (const file of cssFiles) {
  const css = fs.readFileSync(file, "utf8");
  const normalized = css.replace(/\s+/g, " ");
  if (/main\s*[+~]\s*footer/i.test(normalized)) {
    fail(`${path.relative(root, file)} contains a route-to-footer sibling override.`);
  }
  if (/body:has\([^)]*\)[^{]*footer/i.test(normalized)) {
    fail(`${path.relative(root, file)} contains a page-scoped footer override.`);
  }
}

const routeFiles = walk(path.join(root, "app")).filter((file) => /\.(tsx|ts|jsx|js)$/.test(file));
for (const file of routeFiles) {
  // Windows path.relative() uses backslashes; compare route names in POSIX format.
  const routePath = path.relative(root, file).replace(/\\/g, "/");
  if (routePath === "app/layout.tsx") continue;
  const code = fs.readFileSync(file, "utf8");
  if (/components\/layout\/SiteFooter/.test(code) || /<SiteFooter\b/.test(code)) {
    fail(`${path.relative(root, file)} renders/imports SiteFooter. Footer must remain root-layout-only.`);
  }
}

console.log("Footer lock validation passed: every route uses the exact shared home-page footer.");
