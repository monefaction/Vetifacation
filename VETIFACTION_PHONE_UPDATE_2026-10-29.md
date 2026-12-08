# Vetifaction — Global contact number update (2026-10-29)

Source: `Vetifaction_Cumulative_Home_Services_No_Numbering_2026-10-28.zip` (latest source ZIP already containing nine city pages, Windows build repair and service card order/no-numbering changes).

## Approved new number
- Display: `+1 (346) 558-0379` or `(346) 558-0379` in editorial prose
- Calling link: `tel:+13465580379`
- E.164: `+13465580379`
- Email and Digitail booking URL unchanged.

## Updated
- `config/contact.ts`: central phone display, E.164 and tel link.
- `data/editorial-city-pages.ts`: all static city-page editorial mentions.
- `components/locations/EditorialCityPage.tsx`: phone recognition for clickable links.
- `scripts/verify-city-pages.mjs`: expected phone in smoke checks.
- `.env.local.example`: example public phone.
- Historical Katy update note: replaces outdated number so project docs aren't misleading.
- `package.json`: added `npm run check:phone` regression command.
- `scripts/verify-contact-phone.mjs`: tests contact configuration and scans authored source for stale values.

All existing public assets, site styling, all nine city routes, booking configuration, and previous order/no-numbering work are preserved.

Concierge page itself was not created in this source; its future call buttons should import the shared `contactConfig` rather than hardcoding any phone number.

## Verification
- `npm run check:phone` and `npm run check:footer-lock` should run under Node 22.
- Full production build is not claimed. Run `npm ci`, `npm run typecheck`, `npm run build` on a working Node 22/npm 10 environment before going live.
