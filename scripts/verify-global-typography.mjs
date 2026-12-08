import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const runtimeRoots = ["app", "components", "styles"];
const extraFiles = ["tailwind.config.ts"];
const allowedExtensions = new Set([".ts", ".tsx", ".css"]);

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["node_modules", ".next"].includes(entry.name)) return [];
      return walk(full);
    }
    return allowedExtensions.has(path.extname(entry.name)) ? [full] : [];
  });
}

const files = [
  ...runtimeRoots.flatMap((dir) => walk(path.join(root, dir))),
  ...extraFiles.map((file) => path.join(root, file)).filter(fs.existsSync),
];

const failures = [];
const allText = files.map((file) => [file, fs.readFileSync(file, "utf8")]);

for (const [file, text] of allText) {
  if (/\bManrope\b|--font-manrope/.test(text)) {
    failures.push(`Old Manrope reference remains: ${path.relative(root, file)}`);
  }
}

const layout = fs.readFileSync(path.join(root, "app/layout.tsx"), "utf8");
const typography = fs.readFileSync(path.join(root, "styles/typography.css"), "utf8");
const fonts = fs.readFileSync(path.join(root, "styles/fonts.css"), "utf8");
const globalCss = fs.readFileSync(path.join(root, "app/globals.css"), "utf8");
const tailwind = fs.readFileSync(path.join(root, "tailwind.config.ts"), "utf8");

const checks = [
  [globalCss.includes('@import "../styles/fonts.css"'), "shared stylesheet imports self-hosted fonts"],
  [fonts.includes('@font-face{font-family:Lora;'), "Lora font faces configured"],
  [fonts.includes('@font-face{font-family:Cormorant Garamond;'), "Cormorant Garamond font faces configured"],
  [fonts.includes('--font-lora:') && fonts.includes('--font-cormorant:'), "font variables set in self-hosted stylesheet"],
  [layout.includes('href="/fonts/5c0c2bcbaa4149ca-s.p.woff2"') && layout.includes('href="/fonts/7b89a4fd5e90ede0-s.p.woff2"'), "layout preloads existing Latin font subsets"],
  [typography.includes('font-family: var(--font-lora), Georgia, serif;'), "global body/UI font is Lora"],
  [typography.includes('font-family: var(--font-cormorant), Georgia, serif;'), "title font remains Cormorant Garamond"],
  [tailwind.includes('sans: ["var(--font-lora)", "Georgia", "serif"]'), "Tailwind font-sans maps to Lora"],
  [tailwind.includes('display: ["var(--font-cormorant)"'), "Tailwind display font remains Cormorant Garamond"],
  [tailwind.includes('subheading: ["var(--font-cormorant)"'), "Tailwind subheading font remains Cormorant Garamond"],
];

for (const [ok, label] of checks) {
  if (!ok) failures.push(`Missing typography invariant: ${label}`);
}

if (failures.length) {
  console.error("Global typography verification: FAIL");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Global typography verification: PASS");
console.log(`Audited ${files.length} runtime source/style files.`);
console.log("Body/UI: Lora");
console.log("Titles/display/subheadings: Cormorant Garamond");
console.log("Old Manrope runtime references: 0");
