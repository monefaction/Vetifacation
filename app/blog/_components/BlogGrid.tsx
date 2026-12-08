import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { getArticleReadingMinutes } from "@/lib/blog/reading-minutes";
import type { VeterinaryArticle } from "@/app/blog/[slug]/article-types";
import styles from "./BlogEditorial.module.css";

// Existing Vetifaction imagery supplies a visual fallback while the editorial
// collection has no approved published posts. These are SERVICE links, never
// fabricated articles, and are not counted as published blog results.
const careTopics = [
  { title: "Pet Health & Wellness", image: "/images/home/care-stage/wellness-dog.webp", href: "/wellness-preventive-care" },
  { title: "Comfort for Senior Pets", image: "/images/home/care-stage/senior-dog.webp", href: "/senior-geriatric-care" },
  { title: "In-Home Veterinary Care", image: "/images/home/care-stage/diagnostics-cat.webp", href: "/in-home-diagnostics" },
  { title: "Hospice & Palliative Care", image: "/images/home/care-stage/hospice-cat.webp", href: "/hospice-palliative-care" },
  { title: "Compassionate End-of-Life Care", image: "/images/home/care-stage/euthanasia-comfort-dog.webp", href: "/in-home-pet-euthanasia" },
  { title: "Pet Aftercare & Remembrance", image: "/images/home/care-stage/aftercare-cat.webp", href: "/cremation-aftercare" },
] as const;

export default function BlogGrid({ articles, hasFilters, variant = "standard" }: {
  articles: readonly VeterinaryArticle[];
  hasFilters: boolean;
  variant?: "standard" | "editorial";
}) {
  if (articles.length === 0) {
    return (
      <div>
        <div role="status" className={variant === "editorial" ? styles.emptyArticles : "rounded-[1.35rem] border border-vet-deepTeal/10 bg-vet-ivory px-6 py-9 text-center shadow-sm"}>
        <h3 className={variant === "editorial" ? styles.emptyTitle : "font-display text-[1.9rem] font-semibold text-vet-deepTeal"}>
          {hasFilters ? "No matching published articles" : "New guides are on the way"}
        </h3>
        <p className={variant === "editorial" ? styles.emptyText : "mx-auto mt-2 max-w-2xl text-sm leading-7 text-vet-body"}>
          {hasFilters ? "Try another search term or category to see available guides." : "Articles will appear here once editorial and veterinary reviews are complete. In the meantime, explore our existing veterinary care services."}
        </p>
        <Link href={hasFilters ? "/blog#journal-latest-heading" : "/senior-geriatric-care"} className={variant === "editorial" ? styles.emptyLink : "focus-ring mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-vet-richTeal px-5 text-sm font-semibold text-vet-richTeal hover:bg-white"}>
          {hasFilters ? "View all topics" : "Explore senior pet care"} <ArrowRight aria-hidden="true" className="inline-block h-4 w-4" />
        </Link>
        </div>
        {variant === "editorial" && !hasFilters ? (
          <div className={styles.careFallback}>
            <p className={styles.careFallbackHeading}>Explore trusted care services while our articles are being prepared</p>
            <div className={styles.editorialGrid} aria-label="Vetifaction services, not published articles">
              {careTopics.map((topic) => (
                <div key={topic.href} className={styles.articleCard}>
                  <Link href={topic.href} className={styles.careTopicLink}>
                    <span className={styles.articleCover}>
                      <Image src={topic.image} alt="" fill sizes="(max-width: 640px) 46vw, (max-width: 980px) 31vw, 20vw" />
                      <span className={styles.articleCategory}>Care Service</span>
                    </span>
                    <span className={styles.articleContent}>
                      <strong className={styles.articleTitle}>{topic.title}</strong>
                      <span className={styles.careTopicAction}>Explore service <ArrowRight size={17} aria-hidden="true" /></span>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    );
  }
  if (variant === "editorial") {
    return (
      <div className={styles.editorialGrid}>
        {articles.map((article) => {
          const readingMinutes = getArticleReadingMinutes(article);
          return <article key={article.slug} className={styles.articleCard}>
            <div className={styles.articleCover}>
              <Link href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`} className={styles.articleImageLink}>
                <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 640px) 48vw, (max-width: 980px) 30vw, 20vw" />
              </Link>
              <span className={styles.articleCategory}>{article.category.title}</span>
            </div>
            <div className={styles.articleContent}>
              <h3 className={styles.articleTitle}><Link href={`/blog/${article.slug}`}>{article.title}</Link></h3>
              <p className={styles.articleSummary}>{article.summary}</p>
              <div className={styles.articleFoot}>
                <span className={styles.articleFootLabel}>
                  {readingMinutes ? <span className={styles.articleStat}><Clock3 size={13} aria-hidden="true" />{readingMinutes} min read</span> : null}
                  {article.publishedAt ? <span className={styles.articleStat}><CalendarDays size={13} aria-hidden="true" /><time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time></span> : null}
                </span>
                <Link href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`} className={styles.articleArrow}><ArrowRight size={19} aria-hidden="true" /></Link>
              </div>
            </div>
          </article>;
        })}
      </div>
    );
  }
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {articles.map((article) => (
        <article key={article.slug} className="group flex min-w-0 flex-row overflow-hidden rounded-[1.2rem] border border-vet-deepTeal/10 bg-white shadow-card md:flex-col">
          <div className="relative min-h-[124px] w-[116px] shrink-0 bg-vet-warmCream md:aspect-[16/10] md:min-h-0 md:w-full">
            <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 767px) 116px, (max-width: 1023px) 50vw, 25vw" className="object-cover" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col p-3 md:p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[.1em] text-vet-orange md:text-xs">{article.category.title}</p>
            <h3 className="mt-1 font-display text-[1.35rem] font-semibold leading-[1.12] text-vet-deepTeal md:mt-2 md:text-[1.65rem]">{article.title}</h3>
            <p className="mt-2 hidden text-sm leading-6 text-vet-body md:block">{article.summary}</p>
            {article.publishedAt ? <p className="mt-2 text-xs text-vet-muted md:mt-3"><time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })}</time></p> : null}
            <Link href={`/blog/${article.slug}`} className="focus-ring mt-auto inline-flex min-h-11 items-center gap-1 self-start rounded-md text-xs font-semibold text-vet-richTeal underline underline-offset-4 md:pt-3 md:text-sm">Read article <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
