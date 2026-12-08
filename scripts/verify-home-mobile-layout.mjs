/** Structural regression checks only. These are NOT a viewport/browser overflow audit. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (file) => readFileSync(file, "utf8");
const hero = read("app/_components/HomeHeroHighlights.tsx");
const doctor = read("app/_components/HomeTeamProfileSlider.tsx");
const doctorShell = read("app/_components/HomeDoctorSection.tsx");
const benefits = read("app/_components/HomeBenefits.tsx");
const how = read("app/_components/HomeHowItWorks.tsx");
const serviceArea = read("app/_components/HomeServiceArea.tsx");
const faq = read("app/_components/HomeFaq.tsx");
const faqAccordion = read("app/_components/HomeFaqAccordion.tsx");
const faqPreview = read("app/_components/HomeFaqStaticPreview.tsx");
const motion = read("components/effects/HomePageMotion.tsx");
const slider = read("app/_components/QuickServicesMobileSlider.tsx");
const sticky = read("components/layout/MobileStickyCTA.tsx");
const global = read("app/globals.css");
const menu = read("components/layout/MobileNavigation.tsx");
const header = read("components/layout/SiteHeader.tsx");
const tests = [
  ["consistent mobile section gutters", doctorShell.includes("px-4") && benefits.includes("max-w-content px-4") && serviceArea.includes("max-w-content min-w-0 px-4") && faq.includes("max-w-content min-w-0 px-4") && how.includes("max-w-content min-w-0 px-4")],
  ["2-column highlight tiles can shrink", hero.includes("flex-col") && hero.includes("min-w-0")],
  ["care team heading scales below 390px", doctor.includes("clamp(2.1rem,10.2vw,3.7rem)")],
  ["care team image does not shift outside mobile panel", !doctor.includes("translate-x-[3%]") && !doctor.includes("sm:translate-x-[2%]")],
  ["care team supports horizontal touch gestures", doctor.includes("onTouchStart") && doctor.includes("onTouchEnd") && doctor.includes("Math.abs(deltaY) * 1.4")],
  ["service area cards use fluid breakpoints", serviceArea.includes("min-[430px]:grid-cols-2")],
  ["map image stays fully visible", serviceArea.includes('className="object-contain object-center"')],
  ["content grids use minimum zero tracks", benefits.includes("minmax(0,0.39fr)") && serviceArea.includes("minmax(0,1.65fr)") && how.includes("minmax(0,1.06fr)") && faq.includes("minmax(0,.38fr)")],
  ["orange illustration is not clipped by negative bottom margin on phones", how.includes("mx-auto mb-0 h-[435px] sm:-mb-14")],
  ["FAQ dog stays inside mobile card", faq.includes("h-auto w-full max-w-full translate-y-3")],
  ["FAQ dynamic and static rows use same mobile padding", faqAccordion.includes("gap-3 px-4 py-5") && faqPreview.includes("gap-3 px-4 py-5")],
  ["carousel scroll does not move ancestor page", !slider.includes("scrollIntoView") || slider.includes("// scrollIntoView") && !slider.includes("item.scrollIntoView")],
  ["carousel viewport has named accessible controls", slider.includes('aria-roledescription="carousel"') && slider.includes('aria-roledescription="slide"') && slider.includes('aria-label="Show next service"')],
  ["mobile animations are stable before hydration", motion.includes('data-home-motion="reveal"') && global.includes('[data-home-motion]')],
  ["footer action bar respects safe area", sticky.includes("env(safe-area-inset-bottom,0px)") && global.includes("5.25rem + env(safe-area-inset-bottom")],
  ["navigation aligns with 16px mobile gutter", menu.includes("inset-x-4") && header.includes("max-w-content px-4 py-2.5")],
  ["no new global overflow hidden masking", !global.includes("overflow-x: hidden")],
];
let passed = 0;
for (const [name, ok] of tests) {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}`);
  if (ok) passed += 1;
}
console.log(`${passed}/${tests.length} static mobile layout assertions passed`);
assert.equal(passed, tests.length);
