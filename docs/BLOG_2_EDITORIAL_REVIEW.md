# Blog #2: implementation and veterinary review

Prepared November 3, 2026. This is an editorial preparation date, not a publication date.

Status: editorial draft complete; veterinary approval required, as requested.

## Review the working page

Use Node.js 22.x and npm 10.x. From the project directory:

```sh
npm ci
npm run dev
```

Open http://localhost:3000/blog/what-to-expect-in-home-pet-euthanasia

The preview displays a veterinary-review banner and noindex/nofollow metadata. Production returns 404 for this draft and excludes it from blog lists, category pages, search, static generation, and the sitemap. This is intentional, not a missing-page bug. Existing Blog #1 remains published in the source.

## Content and images

The supplied full article is retained rather than shortened to the approximate brief length. Its title, sections, clinical caveats, seven FAQs, five references, and working service/phone/booking links are integrated in the existing article layout. No tracking parameters, new image generation, runtime packages, or clinical claims were added.

| Image | Placement | Dimensions | Alt text |
| --- | --- | --- | --- |
| vetifaction-senior-labrador-maine-coon-vet-at-home.webp | Hero, priority loading | 1536 × 1024 | Veterinarian comforting a senior Labrador beside a Maine Coon cat at home |
| vetifaction-cavalier-spaniel-orange-tabby-at-home.webp | Comfort section, lazy loading | 1536 × 1024 | A Cavalier Spaniel and orange tabby resting together beside a family member at home |
| vetifaction-border-collie-ragdoll-cat-at-home.webp | Preparation section, lazy loading | 767 × 407 | Border Collie and Ragdoll cat sharing a familiar resting space at home |
| vetifaction-french-bulldog-gray-tabby-comfort.webp | Family goodbye section, lazy loading | 755 × 407 | French Bulldog and gray tabby resting together on a soft blanket |

All four original WebP files are preserved byte-for-byte, with intrinsic dimensions and responsive image sizes. Combined originals are 355,866 bytes. Images illustrate home comfort; they do not establish that a depicted animal is undergoing a medical procedure.

## SEO prepared for approval

- Title: What to Expect During In-Home Pet Euthanasia | Vetifaction
- Description: Understand what happens during in-home pet euthanasia, from veterinary assessment and sedation to family time and aftercare. Gentle, practical guidance.
- Proposed canonical: https://vetifaction.com/blog/what-to-expect-in-home-pet-euthanasia
- One H1, readable H2/H3 structure, descriptive image alt text, and clean contextual service links.
- Publication date, author, clinical reviewer, and review date remain unset: none were supplied or invented.
- Existing BlogPosting rendering is ready to use genuine metadata after approval. It emits no publication schema for the draft. Canonical and sitemap entry activate through the existing published-article pipeline.
- Blog #1's public deployment could not be verified via the available web tool. No contextual cost-guide link was added. Add it to the preparation/pricing paragraph after confirming its live URL returns the intended article.

## Veterinary approval checklist supplied in the brief

Review sedation effects/risks and patient variation; administration, loss of consciousness and death confirmation; involuntary physical responses; pain/distress wording; children and other pets; urgent-care referral; and individualized decision-making. Confirm that the description of Vetifaction's service process reflects actual practice.

## After qualified approval

1. Record any approved corrections in app/blog/[slug]/what-to-expect-article.ts.
2. Add the legitimate author name (and type Person or Organization), qualified reviewer's name/credentials, actual medicallyReviewedAt date, and actual publishedAt date. Do not use the preparation date automatically.
3. Set status to published and register whatToExpectArticle in publishedArticles in app/blog/[slug]/article-data.ts. Do not give this clinical article the pricing-guide exception or weaken the publication guard.
4. Update tests/unit/blog-editorial-draft.test.cjs to verify the approved publication state, author/reviewer/date metadata, production route, BlogPosting, canonical and sitemap entry.
5. Run typecheck, lint, blog tests and a production build; deploy the cumulative project. A source ZIP does not itself deploy the site.

The current draft-isolation test prevents accidental premature publication and verifies that a status-only change is insufficient.
