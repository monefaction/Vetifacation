# Vetifaction Google Ads contact tracking

- Active GTM container: `GTM-WWPGFWH7` (replaces the previous container, including noscript).
- Google Ads destination: `AW-18592242134` (direct Google tag site-wide).
- Contact conversion destination: `AW-18592242134/JdehCLPGuL8dENazvKFF`.

The current contact page has phone, email and external Digitail booking links; the existing ContactForm component is not mounted anywhere. No form or redesign was added. The exact Ads conversion event is wired to the existing ContactForm's successful server response, should that form be enabled later. No conversion fires simply from loading `/contact`, refreshing, clicking a link or a failed request. The contact click events are intentionally not counted as completed leads by default.

The site now pushes `vetifaction_phone_click`, `vetifaction_email_click` and `vetifaction_booking_click` to the existing dataLayer on trusted clicks on the approved destinations. No contact fields or user-entered data are included. These indicate intent, not completed calls, emails or appointments.

## GTM / Ads setup after deployment

1. Use Tag Assistant to connect to https://vetifaction.com and confirm the GTM container and Ads destination load. Do not add a second Google tag for the same AW destination or duplicate conversion firing in GTM; review the existing published container first.
2. Open the contact page; verify no contact conversion fires on load or refresh. Click the official call/email/booking links and check the separate custom events in Tag Assistant.
3. If the business wants clicks as conversions, create separate secondary Google Ads conversion actions for each chosen intent; configure Google Ads conversion tags with their own labels and matching Custom Event triggers in GTM. Use Conversion Linker as appropriate. Alternatively explicitly choose which event should represent the existing Contact action and configure that one label only, avoiding duplicate firing from code. Use Count One for lead actions if appropriate.
4. For completed appointments, verify whether Digitail supports a confirmation-page tag or integration; an outbound click cannot verify a booking. If re-enabling ContactForm, configure Resend and test one real successful inquiry and one failed inquiry, verifying the supplied conversion label fires once on success only.
5. Review privacy notice, consent requirements and Google Ads account policies before enabling advertising measurement. No enhanced conversions or remarketing personalization were added; configure consent management according to actual visitor requirements. Existing GTM container configuration is not accessible from this source.

No AMP pages were found; AMP snippets are not needed. No new dependencies.

## New container migration
Deploy this source before testing GTM-WWPGFWH7. Publish the new Web container and configure its tags/triggers; the previous container settings do not migrate with an ID change. Keep the existing direct Ads destination; avoid duplicate Ads base tags or duplicate conversion actions.
