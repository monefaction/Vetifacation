import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { VeterinaryArticle } from "@/app/blog/[slug]/article-types";

function PublicationDate({ date }: { date?: string }) {
  if (!date) return null;
  return (
    <p className="mt-3 text-xs text-vet-muted">
      Published <time dateTime={date}>{new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</time>
    </p>
  );
}

export function CategoryFeaturedArticle({ article }: { article?: VeterinaryArticle }) {
  if (!article) {
    return (
      <div className="rounded-[1.35rem] border border-vet-deepTeal/10 bg-white px-6 py-8 shadow-card sm:px-8">
        <h2 className="font-display text-[1.9rem] font-semibold leading-tight text-vet-deepTeal">Featured guide in preparation</h2>
        <p className="mt-3 text-[15px] leading-7 text-vet-body">An educational guide will appear here after editorial and veterinary review. No draft or sample article is displayed as published content.</p>
      </div>
    );
  }
  return (
    <article className="grid min-w-0 overflow-hidden rounded-[1.35rem] border border-vet-deepTeal/10 bg-white shadow-card lg:grid-cols-[.92fr_1.08fr]">
      <div className="relative aspect-[16/10] min-h-[180px] bg-vet-warmCream lg:aspect-auto">
        <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 1023px) calc(100vw - 32px), 40vw" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-col justify-center p-5 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[.14em] text-vet-orange">Featured Article</p>
        <h2 className="mt-2 font-display text-[clamp(1.8rem,2.9vw,2.55rem)] font-semibold leading-tight text-vet-deepTeal">{article.title}</h2>
        <p className="mt-3 text-[15px] leading-7 text-vet-body">{article.summary}</p>
        <PublicationDate date={article.publishedAt} />
        <Link className="focus-ring mt-4 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-vet-richTeal px-5 py-2 font-semibold text-white transition hover:bg-vet-deepTeal" href={`/blog/${article.slug}`}>
          Read the Article <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function CategoryArticleList({ articles, hadPosts, hasSearch }: { articles: readonly VeterinaryArticle[]; hadPosts: boolean; hasSearch: boolean }) {
  if (articles.length === 0) {
    return (
      <div role="status" className="rounded-[1.35rem] border border-vet-deepTeal/10 bg-vet-ivory px-6 py-8 shadow-sm">
        <h3 className="font-display text-[1.75rem] font-semibold text-vet-deepTeal">
          {hasSearch ? "No published guides match your search" : hadPosts ? "More helpful articles are on the way" : "Veterinary-reviewed articles are being prepared"}
        </h3>
        <p className="mt-2 text-sm leading-7 text-vet-body">
          {hasSearch ? "Try another term or clear the search to see available articles." : "More articles will appear here after they have completed the necessary editorial and veterinary review."}
        </p>
      </div>
    );
  }
  return (
    <div className="grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-live="polite">
      {articles.map((article) => (
        <article key={article.slug} className="group flex min-w-0 flex-col overflow-hidden rounded-[1.2rem] border border-vet-deepTeal/10 bg-white shadow-card">
          <div className="relative aspect-[16/10] min-h-[150px] bg-vet-warmCream">
            <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1279px) 42vw, 25vw" className="object-cover" />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-[1.65rem] font-semibold leading-[1.13] text-vet-deepTeal">{article.title}</h3>
            <p className="mt-2 text-sm leading-6 text-vet-body">{article.summary}</p>
            <PublicationDate date={article.publishedAt} />
            <Link href={`/blog/${article.slug}`} className="focus-ring mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-md pt-3 text-sm font-semibold text-vet-richTeal underline underline-offset-4">
              Read article <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
