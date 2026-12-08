import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const heroFile = path.join(root, "app/_components/HomeHero.tsx");
const backgroundFile = "public/images/home/hero-premium/background.webp";
const mobilePetsFile = "public/images/home/hero-premium/vetifaction-in-home-veterinary-care-husky-and-cat-greater-houston-mobile.webp";
const petsFile = "public/images/home/hero-premium/vetifaction-in-home-veterinary-care-husky-and-cat-greater-houston.webp";
const heroWebpAssets = [
  "public/images/home/hero-premium/icon-heart-paw-small.webp",
  "public/images/home/hero-premium/icon-medical-cross-small.webp",
  "public/images/home/hero-premium/icon-stethoscope-small.webp",
];

function assert(condition, message) {
  if (!condition) throw new Error(message);
}


function assertWebp(file, label) {
  const buffer = fs.readFileSync(file);
  assert(buffer.subarray(0, 4).toString("ascii") === "RIFF" && buffer.subarray(8, 12).toString("ascii") === "WEBP", `${label} is not a valid WebP`);
}

assert(fs.existsSync(heroFile), "HomeHero.tsx is missing");
const hero = fs.readFileSync(heroFile, "utf8");

assert(hero.includes("md:hidden"), "Mobile hero branch is missing");
assert(hero.includes("md:block"), "Desktop hero branch is missing");
assert(hero.includes("/images/home/hero-premium/background.webp"), "Optimized LCP background not referenced");
assert(!hero.includes("/images/home/hero-premium/background.png"), "Old PNG LCP background is still referenced");
assert(hero.includes(`/images/home/hero-premium/${path.basename(petsFile)}`), "Husky-and-cat WebP not referenced");
assert(!hero.includes("        priority\n"), "Decorative background must not claim LCP priority");
assert((hero.match(/fetchPriority="high"/g) ?? []).length === 4, "The pet image must be preloaded and high priority on both viewports");
assert(hero.includes("src={heroAssets.petsMobile}"), "The mobile pet variant must be used on phones");
assert(hero.includes('sizes="100vw"'), "LCP background is missing responsive sizes");
assert(!hero.includes("hero-premium/pets.png"), "Old pet artwork still referenced");
assert(!fs.existsSync(path.join(root, "public/images/home/hero-premium/pets.png")), "Old pet image still exists");
assert(hero.includes("Siberian husky dog and gray tabby cat"), "Descriptive pet alt text missing");
assert(hero.includes("<BookingButton"), "Booking button missing");
assert(hero.includes("Call Vetifaction"), "Call button missing");

const backgroundPath = path.join(root, backgroundFile);
assert(fs.existsSync(backgroundPath), `Missing optimized LCP asset: ${backgroundFile}`);
assertWebp(backgroundPath, backgroundFile);
assert(!fs.existsSync(path.join(root, "public/images/home/hero-premium/background.png")), "Old PNG LCP background still exists");

for (const relative of heroWebpAssets) {
  const file = path.join(root, relative);
  assert(fs.existsSync(file), `Missing hero asset: ${relative}`);
  assertWebp(file, relative);
}

assertWebp(path.join(root, petsFile), "Hero desktop pet image");
assertWebp(path.join(root, mobilePetsFile), "Hero mobile pet image");
console.log("Home hero LCP verification: PASS");
console.log("- mobile + desktop visual branches preserved");
console.log("- mobile and desktop pet LCP variants are eagerly fetched; the decoration is low priority");
console.log("- background sizes=100vw and fill layout preserved");
console.log("- booking/call CTAs and pet artwork preserved");
