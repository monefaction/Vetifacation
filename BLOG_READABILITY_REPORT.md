# Blog readability update — November 6, 2026

Source: Vetifaction_Cumulative_Blog_2_Editorial_Draft_2026-11-03.zip.

Removed the reserved empty right sidebar column. Both articles now use a wider reading column beside a compact table of contents. Related articles, when present, appear below the content. The desktop contents menu is scrollable within the viewport. Body and quick-answer type is 17px on narrow phones and 18px at larger widths, with 1.85 line height. Inline images retain intrinsic dimensions and responsive loading sizes.

Houston cost article now contains four distinct images: its original hero and peaceful-goodbye image, plus the supplied Border Collie/Ragdoll and French Bulldog/gray tabby images at contextual breaks. Blog #2 retains its four images. Text, medical claims, metadata, publication status, and other pages were preserved. Blog #2 remains a local-development draft pending veterinary approval.

Verification: Node 22 clean npm ci, TypeScript, lint, five blog test files and production build passed. Browser tests checked both articles at 320, 390, 768, 1024 and 1440px: four loaded images each, readable type size, no horizontal document overflow, FAQ interaction and no page JavaScript errors. Cost article is HTTP 200 with canonical; draft is noindex in development and HTTP 404 in production. Existing 12 payment FAQs remain present. ZIP CRC and byte comparison of all unrelated source files passed during packaging. No Lighthouse score or live deployment is claimed.

Changed files:
- app/blog/[slug]/_components/ArticleBody.tsx
- app/blog/[slug]/_components/ArticleTableOfContents.tsx
- app/blog/[slug]/page.tsx
- app/blog/[slug]/houston-cost-article.ts

Browser measurements:
```json
{
  "cost": [
    {
      "width": 320,
      "bodyWidth": 288,
      "fontSize": "17px",
      "images": 4,
      "overflow": false,
      "errors": []
    },
    {
      "width": 390,
      "bodyWidth": 358,
      "fontSize": "17px",
      "images": 4,
      "overflow": false,
      "errors": []
    },
    {
      "width": 768,
      "bodyWidth": 736,
      "fontSize": "18px",
      "images": 4,
      "overflow": false,
      "errors": []
    },
    {
      "width": 1024,
      "bodyWidth": 744,
      "fontSize": "18px",
      "images": 4,
      "overflow": false,
      "errors": []
    },
    {
      "width": 1440,
      "bodyWidth": 992,
      "fontSize": "18px",
      "images": 4,
      "overflow": false,
      "errors": []
    }
  ],
  "draft": [
    {
      "width": 320,
      "bodyWidth": 288,
      "fontSize": "17px",
      "images": 4,
      "overflow": false,
      "errors": []
    },
    {
      "width": 390,
      "bodyWidth": 358,
      "fontSize": "17px",
      "images": 4,
      "overflow": false,
      "errors": []
    },
    {
      "width": 768,
      "bodyWidth": 736,
      "fontSize": "18px",
      "images": 4,
      "overflow": false,
      "errors": []
    },
    {
      "width": 1024,
      "bodyWidth": 744,
      "fontSize": "18px",
      "images": 4,
      "overflow": false,
      "errors": []
    },
    {
      "width": 1440,
      "bodyWidth": 992,
      "fontSize": "18px",
      "images": 4,
      "overflow": false,
      "errors": []
    }
  ]
}
```
