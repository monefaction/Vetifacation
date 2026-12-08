/** Offline editorial, routing and server-render smoke coverage for nine city landing pages.
 * This does not replace a Next.js production build or real browser responsive testing.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const sourceCache = new Map();
const allowList = new Set(["next/link", "lucide-react", "react/jsx-runtime"]);

function fromSource(file) {
  if (sourceCache.has(file)) return sourceCache.get(file).exports;
  const code = read(file);
  const transpiled = ts.transpileModule(code, {
    fileName: file,
    reportDiagnostics: true,
    compilerOptions: {
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
  });
  const errors = (transpiled.diagnostics ?? []).filter(
    (diag) => diag.category === ts.DiagnosticCategory.Error,
  );
  assert.equal(errors.length, 0, `${file} has TS syntax errors`);
  const mod = { exports: {} };
  sourceCache.set(file, mod);
  const localRequire = (name) => {
    if (name === "next/link")
      return {
        __esModule: true,
        default: ({ children, ...props }) =>
          React.createElement("a", props, children),
      };
    if (allowList.has(name)) return require(name);
    if (name === "@/lib/blog/get-posts") return { getPublishedPosts: () => [] };
    if (name === "@/data/blog-categories") return { blogCategories: [] };
    if (name.startsWith("@/")) {
      const rel = name.slice(2);
      const filename = [rel + ".ts", rel + ".tsx"].find((x) =>
        fs.existsSync(path.join(root, x)),
      );
      assert(filename, `Missing internal import ${name} in ${file}`);
      return fromSource(filename);
    }
    throw new Error(`Unaccounted import ${name} in ${file}`);
  };
  new Function("require", "module", "exports", transpiled.outputText)(
    localRequire,
    mod,
    mod.exports,
  );
  return mod.exports;
}

const { cityPages } = fromSource("data/city-pages.ts");
assert.equal(cityPages.length, 9);
assert.equal(new Set(cityPages.map((city) => city.slug)).size, 9);
const expectedCities = [
  "Richmond",
  "Sugar Land",
  "Missouri City",
  "Katy",
  "Rosenberg",
  "Fulshear",
  "Stafford",
  "Cypress",
  "Houston",
];
assert.deepEqual(
  cityPages.map((city) => city.city),
  expectedCities,
);
assert.equal(
  new Set(cityPages.map((city) => city.introduction)).size,
  9,
  "City paragraphs are duplicated",
);
const editorialPages = fromSource("data/editorial-city-pages.ts").editorialCityPages;
const servicePaths = fromSource("data/services.ts").services.map(
  (service) => service.href,
);
const sitemap = read("app/sitemap.ts");
const footer = read("components/layout/SiteFooter.tsx");
const nav = read("data/navigation.ts");
const overview = read("app/service-areas/page.tsx");
assert.match(sitemap, /cityRoutePaths\.map/);
assert.match(footer, /cityPages\.map/);
assert.doesNotMatch(footer, /Footer city service areas|Thoughtful mobile veterinary care serving families/);
assert.equal((footer.match(/cityPages\.map/g) || []).length, 1, "Footer duplicates city links");
assert.match(footer, /\{area\.city\}, TX/, "Upper footer needs labeled city links");
assert.doesNotMatch(footer, /Cities we serve|Thoughtful mobile veterinary care serving families/);
const businessSchema = read("lib/seo/structured-data.ts");
assert.match(businessSchema, /veterinary-care/, "Missing global veterinary business schema id");
assert.match(nav, /cityPages\.map/);
assert.match(overview, /cityPages\.map/);
assert.match(overview, /href="\/mobile-vet-houston-tx"/, "Service-area overview needs a Houston hub link");
assert.match(
  read("app/_components/HomeServiceArea.tsx"),
  /cityPages\[index\]\.slug/,
);
for (const city of cityPages) {
  const file = `app/${city.slug}/page.tsx`;
  assert(fs.existsSync(path.join(root, file)), file);
  assert(city.introduction.length > 190);
  assert(city.localContext.length > 120);
  assert(city.visitPlanning.length > 120);
  assert(city.faqs.length >= 3);
  assert(city.serviceHighlights.length >= 3);
  for (const svc of city.serviceHighlights) {
    assert(
      servicePaths.includes(svc.href),
      `Invalid service link ${svc.href} in ${city.city}`,
    );
    assert(fs.existsSync(path.join(root, `app${svc.href}/page.tsx`)));
  }
  const page = fromSource(file);
  const canonical = `/${city.slug}`;
  assert.equal(page.metadata.alternates.canonical, canonical);
  assert.equal(
    page.metadata.openGraph.url,
    `https://vetifaction.com${canonical}`,
  );
  assert(page.metadata.description.includes(city.city));
  const html = renderToStaticMarkup(React.createElement(page.default));
  assert(
    html.includes(`Mobile Vet in ${city.city}, TX`),
    `Missing H1 for ${city.city}`,
  );
  const editorial = city.city === "Sugar Land" ? editorialPages.sugarLand
    : city.city === "Rosenberg" ? editorialPages.rosenberg
    : city.city === "Missouri City" ? editorialPages.missouriCity
    : city.city === "Katy" ? editorialPages.katy
    : city.city === "Stafford" ? editorialPages.stafford
    : city.city === "Richmond" ? editorialPages.richmond
    : city.city === "Fulshear" ? editorialPages.fulshear
    : city.city === "Houston" ? editorialPages.houston
    : city.city === "Cypress" ? editorialPages.cypress : null;
  if (editorial) {
    assert(html.includes(editorial.title.replaceAll("'", "&#x27;")), `Missing editorial H1 for ${city.city}`);
    const faqHeadings = editorial.blocks.filter((block) => block.type === "h3" && block.text.includes("?"));
    assert.equal(faqHeadings.length, 5, `${city.city} needs five specific FAQs`);
    for (const faq of faqHeadings) assert(html.includes(faq.text.replace(/^\d+\.\s*/, "")), `Missing editorial FAQ ${faq.text}`);
    assert(html.includes(`https://vetifaction.com/#veterinary-care`), "Local service schema must link to global business");
    assert(!html.includes('"streetAddress"'), "A fictional office address must not be included");
    if (city.city === "Missouri City") {
      assert(html.includes("You Know Your Pet Better Than Anyone"));
      assert(html.includes("Why Does Seeing Your Pet at Home Matter?"));
      assert(html.includes("When Your Pet Needs Attention, Start With a Conversation"));
      assert(html.includes("Is there a mobile veterinarian who serves Missouri City, TX?"));
      assert(html.includes("Can diagnostic samples be collected during a home visit?"));
    }
    if (city.city === "Katy") {
      assert(html.includes("They&#x27;ve Been There for You. We&#x27;re Here to Help You Care for Them."));
      assert(html.includes("Home Veterinary Visits for Cats Who Prefer Their Own Space"));
      assert(html.includes("Is Your Older Dog Having Trouble Getting Around?"));
      assert(html.includes("My older cat has stopped jumping onto furniture. Should I be concerned?"));
      assert(html.includes("Can a mobile vet examine my senior dog at home in Katy?"));
      assert.equal(page.metadata.title.absolute, "Mobile Vet Katy TX | In-Home Care | Vetifaction");
    }
    if (city.city === "Fulshear") {
      assert(html.includes("A New Pet Brings a Lot of Joy"));
      assert(html.includes("Starting Your Puppy or Kitten&#x27;s Health Journey"));
      assert(html.includes("Your Puppy&#x27;s First Veterinary Visits"));
      assert(html.includes("Helping Your New Kitten Grow Up Healthy"));
      assert(html.includes("Can a kitten receive vaccinations during an in-home appointment?"));
      assert(html.includes("How soon should I schedule a veterinarian appointment after bringing home a new pet?"));
      assert.equal(page.metadata.title.absolute, "Mobile Vet Fulshear TX | Home Care | Vetifaction");
      assert.equal(page.metadata.alternates.canonical, "/mobile-vet-fulshear-tx");
    }
    if (city.city === "Cypress") {
      assert(html.includes("You Know Your Pet&#x27;s Normal. That Matters."));
      assert(html.includes("When Bathroom Habits Change"));
      assert(html.includes("repeatedly strains to urinate"));
      assert(html.includes("Can a veterinarian assess my pet&#x27;s skin or ear concerns at home?"));
      assert(html.includes("/wellness-preventive-care"));
      assert(html.includes("confirm Cypress address coverage before booking"));
      assert.equal(page.metadata.title.absolute, "Mobile Vet Cypress TX | In-Home Care | Vetifaction");
      assert.equal(page.metadata.alternates.canonical, "/mobile-vet-cypress-tx");
    }
    if (city.city === "Houston") {
      assert(html.includes("Houston Is a Big City. Getting Your Pet to the Vet Shouldn&#x27;t Have to Be a Big Project."));
      assert(html.includes("Serving Houston and Surrounding Greater Houston Communities"));
      assert(html.includes("How can I check whether a mobile veterinarian can visit my Houston address?"));
      assert(html.includes("Does Vetifaction offer emergency or 24-hour veterinary services in Houston?"));
      assert.equal(page.metadata.title.absolute, "Mobile Vet Houston TX | In-Home Care | Vetifaction");
      assert.equal(page.metadata.alternates.canonical, "/mobile-vet-houston-tx");
      for (const area of cityPages.filter((area) => area.city !== "Houston"))
        assert(html.includes(`href="/${area.slug}"`), `Missing Houston area hub link for ${area.city}`);
      assert(html.includes("Cypress-area address coverage and appointment suitability must be confirmed before booking."));
      assert(html.includes('href="/mobile-vet-cypress-tx"'), "Cypress Houston-hub link must be active with coverage warning");
    }
    if (city.city === "Richmond") {
      assert(html.includes("Veterinary Care Where Your Pet Feels Most Comfortable"));
      assert(html.includes("What Should You Prepare Before Your Home Vet Appointment?"));
      assert(html.includes("Does Vetifaction offer same-day appointments in Richmond?"));
      assert(html.includes("Can I schedule an in-home visit for my senior pet?"));
      assert.equal(page.metadata.title.absolute, "Mobile Vet Richmond TX | In-Home Care | Vetifaction");
    }
    if (city.city === "Stafford") {
      assert(html.includes("Sometimes the Best Place for a Vet Visit Is Your Living Room"));
      assert(html.includes("Can Your Dog or Cat Receive Vaccinations at Home?"));
      assert(html.includes("A Familiar Home Can Make Veterinary Care Easier for Nervous Pets"));
      assert(html.includes("Can my dog receive routine vaccinations during a home visit?"));
      assert(html.includes("How much does a mobile veterinary appointment cost in Stafford?"));
      assert.equal(page.metadata.title.absolute, "Mobile Vet Stafford TX | Home Visits | Vetifaction");
    }
    if (city.city === "Sugar Land") {
      assert(html.includes("Your Day Is Busy. Your Pet&#x27;s Health Still Matters."));
      assert(html.includes("Have More Than One Pet at Home?"));
      assert(html.includes("Can I arrange checkups for more than one pet?"));
      assert(html.includes("What if my cat hides when visitors come into the house?"));
    }
    for (const href of servicePaths) assert(html.includes(`href="${href}"`), `Missing service link ${href}`);
  } else {
    assert(
      html.includes(city.localContext.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")),
      `Missing local copy for ${city.city}`,
    );
  }
  assert(html.includes(`https://vet.digitail.io/clinics/vetifaction`));
  assert(html.includes(`tel:+13465580379`));
  assert(html.includes(`mailto:info@vetifaction.com`));
  assert(html.includes(`https://vetifaction.com${canonical}`));
  const h1 = (html.match(/<h1\b/g) || []).length;
  const h2 = (html.match(/<h2\b/g) || []).length;
  assert.equal(h1, 1, `${city.city} H1 count`);
  assert(h2 >= 4, `${city.city} has too few sections`);
  if (!editorial) for (const faq of city.faqs)
    assert(html.includes(faq.question), `Missing FAQ ${faq.question}`);
  console.log(
    `PASS ${city.city}: server-rendered HTML, H1/H2, SEO, contacts, services, FAQs`,
  );
}
const urls = fromSource("app/sitemap.ts").default();
assert.equal(
  new Set(urls.map(({ url }) => url)).size,
  urls.length,
  "Duplicate sitemap URLs",
);
for (const { url } of urls) {
  const target = new URL(url);
  assert.equal(
    target.origin,
    "https://vetifaction.com",
    `Invalid canonical domain: ${url}`,
  );
  assert(
    fs.existsSync(
      path.join(
        root,
        `app${target.pathname === "/" ? "" : target.pathname}/page.tsx`,
      ),
    ),
    `Sitemap lists missing route ${url}`,
  );
}
for (const city of cityPages) {
  assert(
    urls.some(({ url }) => url === `https://vetifaction.com/${city.slug}`),
    `Sitemap omitted ${city.city}`,
  );
}
console.log(
  `PASS sitemap: ${urls.length} unique URLs all backed by source routes`,
);
const globals = read("app/globals.css");
for (const m of globals.matchAll(/@import\s+["']([^"']+)["']/g)) {
  const cssPath = path.resolve(root, "app", m[1]);
  assert(fs.existsSync(cssPath), `Missing CSS import ${m[1]}`);
}
assert.match(read("styles/tokens.css"), /--vet-deep-teal/);
assert.equal(
  fromSource("config/contact.ts").contactConfig.phone,
  "+1 (346) 558-0379",
);
assert.equal(
  fromSource("config/contact.ts").contactConfig.email,
  "info@vetifaction.com",
);
assert.equal(
  fromSource("config/booking.ts").bookingConfig.url,
  "https://vet.digitail.io/clinics/vetifaction",
);
assert.equal(
  fromSource("data/business.ts").business.website,
  "https://vetifaction.com",
);
console.log(
  "PASS shared config, CSS imports, footer, navigation and sitemap integration",
);
