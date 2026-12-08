import assert from "node:assert/strict";
import fs from "node:fs";

const hero = fs.readFileSync("app/concierge/_components/ConciergeHero.tsx", "utf8");
const sections = fs.readFileSync("app/concierge/_components/ConciergeSections.tsx", "utf8");
const page = fs.readFileSync("app/concierge/page.tsx", "utf8");

const must = (source, token, label) => assert(source.includes(token), `${label}: missing ${token}`);
const mustNot = (source, token, label) => assert(!source.includes(token), `${label}: unexpected ${token}`);

// On narrow phones, photo and benefits are normal-flow siblings instead of competing overlays.
must(hero, 'relative h-[245px] sm:absolute sm:inset-0 sm:h-full', "mobile hero image spacing");
must(hero, 'relative z-30 mx-auto mt-2 w-full', "mobile benefit-card layout");
must(hero, 'sm:absolute sm:bottom-4', "large-screen floating benefit-card layout");
mustNot(hero, 'lg:scale-[1.11]', "prevent hero image crossing text column");
must(hero, 'min-w-0', "hero text wrapping");
must(hero, 'w-full items-center justify-center', "mobile hero CTA layout");

// Narrow info-strip text and photo stack; leaves do not cover mobile copy.
must(sections, 'md:grid-cols-[minmax(0,1fr)_31%]', "responsive diagnostic strip");
must(sections, 'hidden w-36 rotate-12 opacity-40 md:block', "decorative leaf mobile visibility");
// All cards use their own layout box and prose doesn't sit beneath an icon.
must(sections, 'grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4', "service card spacing");
must(sections, 'pb-5 pt-8', "service title icon clearance");
// Process arrows are only rendered at xl where the 32px card gap has room for them.
must(sections, 'xl:gap-x-8', "step column gap");
must(sections, 'hidden text-[#B2B3A8] xl:block', "step arrow display breakpoint");
// Right-side handwritten slogan never narrows the primary CTA on tablets.
must(sections, 'md:grid-cols-[26%_minmax(0,1fr)] xl:grid-cols-[24%_minmax(0,1fr)_22%]', "CTA responsive grid");
must(sections, 'text-center xl:flex', "CTA slogan breakpoint");
must(page, '<ConciergeHero />', "hero route");
must(page, '<ConciergeSections />', "sections route");
console.log("Concierge responsive spacing checks passed (source-level assertions; not browser screenshot QA).");
