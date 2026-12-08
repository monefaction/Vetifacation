import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { stripTypeScriptTypes } from "node:module";

const root = process.cwd();
const read = (file) => readFileSync(path.join(root, file), "utf8");
const config = read("config/social.ts");
// Execute the actual TypeScript configuration without requiring npm-installed packages.
const javascript = stripTypeScriptTypes(config, { mode: "strip" });
const configUrl = `data:text/javascript;base64,${Buffer.from(javascript).toString("base64")}`;
const { socialLinks, socialProfiles, socialProfileUrls } = await import(configUrl);

const facebook = "https://www.facebook.com/profile.php?id=61595603895562";
const instagram = "https://www.instagram.com/vetifaction/";
assert.equal(socialProfiles.facebook, facebook);
assert.equal(socialProfiles.instagram, instagram);
assert.equal(socialLinks[0].href, facebook);
assert.equal(socialLinks[1].href, instagram);
assert.deepEqual(socialProfileUrls.slice(0, 2), [facebook, instagram]);
for (const profile of socialLinks) {
  const url = new URL(profile.href);
  assert.equal(url.protocol, "https:");
  assert.equal(profile.href.trim(), profile.href, `Trim whitespace from ${profile.label}`);
  assert(!/[?&](utm_|ref=|fbclid|gclid)/i.test(profile.href), `Tracking on ${profile.label}`);
}

const globals = [
  "components/layout/AnnouncementBar.tsx",
  "components/layout/SiteFooter.tsx",
  "components/layout/MobileNavigation.tsx",
  "app/contact/_components/ContactDetails.tsx",
];
for (const file of globals) {
  const code = read(file);
  assert(code.includes('import { socialLinks } from "@/config/social"'), `${file}: must use central social config`);
  assert(code.includes("socialLinks.map"), `${file}: both social links must render`);
  assert(code.includes('target="_blank"'), `${file}: external links must open new tab`);
  assert(code.includes('rel="noopener noreferrer"'), `${file}: external links must be safe`);
  assert(code.includes('aria-label={`Vetifaction on ${label}`}'), `${file}: accessible names missing`);
}
const layout = read("app/layout.tsx");
assert(layout.includes("<SiteHeader />") && layout.includes("<SiteFooter />"), "Both social surfaces must cover every route");
assert(read("lib/seo/structured-data.ts").includes('import { socialProfileUrls } from "@/config/social"'));
assert.equal((read("lib/seo/structured-data.ts").match(/sameAs: socialProfileUrls/g) ?? []).length, 2, "Organization and VeterinaryCare JSON-LD must include sameAs");
assert(!read("components/layout/AnnouncementBar.tsx").includes("link not configured yet"), "No inactive placeholder social icons");
assert(!read("components/layout/SiteFooter.tsx").includes("NEXT_PUBLIC_FACEBOOK_URL"));
console.log("Social profile verification passed: correct URLs, global header/footer, mobile menu, contact, accessibility, and Organization/VeterinaryCare sameAs.");
