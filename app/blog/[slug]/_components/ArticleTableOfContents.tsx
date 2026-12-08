import type { VeterinaryArticle } from "../article-types";

export default function ArticleTableOfContents({ article }: { article: VeterinaryArticle }) {
  const links = [
    ...article.sections.map((section) => ({ id: section.id, label: section.title })),
    ...(article.faqs.length ? [{ id: "frequently-asked-questions", label: "Frequently Asked Questions" }] : []),
    { id: "medical-references", label: "References & Medical Notes" },
  ];

  const content = (
    <ol className="mt-4 space-y-3 text-sm leading-snug">
      {links.map((link, index) => (
        <li key={link.id} className="flex gap-3">
          <span className="font-semibold text-vet-richTeal" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <a className="focus-ring min-w-0 rounded text-vet-deepTeal underline-offset-4 hover:underline" href={`#${link.id}`}>
            {link.label}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav aria-label="Article table of contents" className="min-w-0">
      <details className="rounded-[1.25rem] border border-vet-deepTeal/10 bg-white p-4 shadow-card lg:hidden">
        <summary className="focus-ring cursor-pointer rounded font-display text-[1.5rem] font-semibold text-vet-deepTeal">
          In This Article
        </summary>
        {content}
      </details>
      <div className="hidden max-h-[calc(100dvh-9rem)] overflow-y-auto rounded-[1.25rem] border border-vet-deepTeal/10 bg-white p-5 shadow-card lg:block">
        <h2 className="font-display text-[1.55rem] font-semibold text-vet-deepTeal">In This Article</h2>
        {content}
      </div>
    </nav>
  );
}
