const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const load = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('five published carousel profiles stay in original order', () => {
  const carousel = load('app/_components/HomeTeamProfileSlider.tsx');
  const ids = [...carousel.matchAll(/\bid: "(obaid-ullah|laura|victoria|jamie|sam)"/g)].map(x => x[1]);
  assert.deepEqual(ids, ['obaid-ullah', 'laura', 'victoria', 'jamie', 'sam']);
  assert.match(carousel, /activeProfile\.id === "laura"/);
});

test('mobile Laura cover keeps original photo and opens existing dialog', () => {
  const cover = load('app/_components/HomeLauraTechnicianSlide.tsx');
  assert.match(cover, /01_technician_photo_3_dogs\.webp/);
  assert.match(cover, /Compassionate veterinary care in the comfort of your home/);
  assert.match(cover, /Our Veterinary Team/);
  assert.match(cover, /onClick=\{props\.onOpenBio\}/);
  assert.doesNotMatch(cover, /Dr\. Laura/);
});

test('full-screen mobile Laura profile has full bio, cards, and back navigation', () => {
  const modal = load('app/_components/HomeTeamBioDialog.tsx');
  const mobile = load('app/_components/HomeLauraMobileProfile.tsx');
  const layout = load('app/_components/HomeLauraMobileProfile.module.css');
  assert.match(modal, /profile\.id === "laura"/);
  assert.match(modal, /<HomeLauraMobileProfile/);
  assert.match(modal, /sm:hidden/);
  assert.match(mobile, /onClose/);
  assert.match(mobile, /About Our Veterinary Technician/);
  assert.match(mobile, /Since 2018/);
  assert.match(mobile, /Compassionate Care/);
  assert.match(mobile, /Lifelong Learning/);
  assert.match(mobile, /profile\.bio\.slice\(0, 3\)/);
  assert.match(mobile, /profile\.bio\[3\]/);
  assert.match(layout, /scroll-margin-top/);
  assert.doesNotMatch(mobile, /Vetifaction logo/);
});

test('mobile source assets exist and responsive breakpoint is present', () => {
  for (const asset of [
    '01_technician_photo_3_dogs.webp',
    '01_clean_background_mobile.webp',
    '01_icon_calendar.webp',
    '01_icon_paw_heart.webp',
    '01_icon_open_book.webp',
    '01_icon_award.webp',
  ]) assert.ok(fs.existsSync(path.join(root, 'public/technicians', asset)), asset);
  const coverCss = load('app/_components/HomeLauraTechnicianSlide.module.css');
  assert.match(coverCss, /@media \(max-width: 639px\)/);
  assert.match(coverCss, /\.right \{ display: none; \}/);
});
