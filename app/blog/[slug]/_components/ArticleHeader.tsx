import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { VeterinaryArticle } from "../article-types";

function ActualDate({ date, label }: { date?: string; label: string }) {
  if (!date) return null;
  return (
    <span>
      <span className="font-semibold">{label}:</span>{" "}
      <time dateTime={date}>{new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date))}</time>
    </span>
  );
}

export default function ArticleHeader({ article }: { article: VeterinaryArticle }) {
  return (
    <div className="min-w-0">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-vet-body sm:text-sm">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li className="inline-flex items-center gap-2"><Link className="focus-ring underline-offset-4 hover:underline" href="/">Home</Link><ChevronRight aria-hidden="true" className="h-3 w-3" /></li>
          <li className="inline-flex items-center gap-2"><Link className="focus-ring underline-offset-4 hover:underline" href="/blog">Blog</Link><ChevronRight aria-hidden="true" className="h-3 w-3" /></li>
          <li className="inline-flex items-center gap-2"><Link className="focus-ring underline-offset-4 hover:underline" href={article.category.href}>{article.category.title}</Link><ChevronRight aria-hidden="true" className="h-3 w-3" /></li>
          <li aria-current="page" className="min-w-0 font-semibold text-vet-deepTeal">{article.title}</li>
        </ol>
      </nav>

      {article.status === "draft" ? (
        <p role="status" className="mb-5 inline-block rounded-lg border border-vet-orange/40 bg-vet-warmCream px-3 py-2 text-sm font-semibold text-vet-deepTeal">
          EDITORIAL DRAFT — Veterinary approval required; not published
        </p>
      ) : null}
      <Link href={article.category.href} className="focus-ring inline-block rounded text-sm font-bold uppercase tracking-[.13em] border-l-4 border-vet-orange pl-3 text-vet-richTeal underline-offset-4 hover:underline">
        {article.category.title}
      </Link>
      <h1 className="mt-3 max-w-[19ch] font-display text-[clamp(2.25rem,6vw,3.65rem)] leading-[1.06] tracking-[-.015em] text-vet-deepTeal">
        {article.title}
      </h1>
      <p className="mt-5 max-w-[67ch] text-[16px] leading-[1.75] text-vet-body sm:text-[17px]">
        {article.summary}
      </p>
      {(article.author || article.reviewer || article.publishedAt || article.updatedAt || article.medicallyReviewedAt) ? (
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-vet-deepTeal/10 pt-4 text-xs leading-relaxed text-vet-body sm:text-sm">
          {article.author ? (
            <span><strong>Written by:</strong>{" "}{article.author.name}{article.author.credentials ? `, ${article.author.credentials}` : ""}</span>
          ) : null}
          {article.reviewer && article.medicallyReviewedAt ? (
            <span><strong>Medically reviewed by:</strong>{" "}{article.reviewer.name}{article.reviewer.credentials ? `, ${article.reviewer.credentials}` : ""}</span>
          ) : null}
          <ActualDate date={article.publishedAt} label="Published" />
          <ActualDate date={article.updatedAt} label="Updated" />
          <ActualDate date={article.reviewer ? article.medicallyReviewedAt : undefined} label="Medically reviewed" />
        </div>
      ) : null}
    </div>
  );
}
