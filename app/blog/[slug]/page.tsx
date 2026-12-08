import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { canonicalUrl } from "@/lib/seo/canonicals";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import ArticleHeader from "./_components/ArticleHeader";
import ArticleCoverImage from "./_components/ArticleCoverImage";
import ArticleTableOfContents from "./_components/ArticleTableOfContents";
import ArticleBody from "./_components/ArticleBody";
import ArticleFinalCTA from "./_components/ArticleFinalCTA";
import { getArticleForPage, publishedArticles, draftArticles, isPublishableArticle } from "./article-data";
import type { VeterinaryArticle } from "./article-types";

type ArticleRouteProps = { params: Promise<{ slug: string }> };

// Reject unpublished slugs before streaming the article shell in production.
export const dynamicParams = false;

export function generateStaticParams() {
  const publicArticles = publishedArticles.filter(isPublishableArticle);
  const articles = process.env.NODE_ENV === "development"
    ? [...publicArticles, ...draftArticles]
    : publicArticles;
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticleRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleForPage(slug);
  if (!article) return { title: "Article Not Available", robots: { index: false, follow: false }, alternates: { canonical: null } };
  const published = article.status === "published";
  const url = canonicalUrl(`/blog/${article.slug}`);
  return {
    title: article.seoTitle ? { absolute: article.seoTitle } : article.title,
    description: article.seoDescription ?? article.summary,
    robots: published ? { index: true, follow: true } : { index: false, follow: false, noarchive: true },
    alternates: { canonical: published ? url : null },
    openGraph: {
      title: article.title,
      description: article.seoDescription ?? article.summary,
      url,
      type: "article",
      images: [{ url: new URL(article.image.src, siteConfig.url).toString(), alt: article.image.alt }],
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
      ...(article.updatedAt ? { modifiedTime: article.updatedAt } : {}),
    },
  };
}

function StructuredData({ article }: { article: VeterinaryArticle }) {
  if (article.status !== "published" || !article.publishedAt || !article.author) return null;
  const url = canonicalUrl(`/blog/${article.slug}`);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription ?? article.summary,
    mainEntityOfPage: url,
    image: new URL(article.image.src, siteConfig.url).toString(),
    datePublished: article.publishedAt,
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
    author: { "@type": article.author.type ?? "Person", name: article.author.name, ...(article.author.profileUrl ? { url: article.author.profileUrl } : {}) },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}

export default async function ArticlePage({ params }: ArticleRouteProps) {
  const { slug } = await params;
  const article = getArticleForPage(slug);
  if (!article) notFound();

  const related = article.related.filter((item) =>
    publishedArticles.some((post) => post.slug === item.slug && isPublishableArticle(post))
  ).slice(0, 3);

  return (
    <article className="min-w-0 overflow-x-clip bg-vet-cream pb-32 pt-7 text-vet-body sm:pt-10 lg:pb-14">
      {article.status === "published" ? (
        <>
          <BreadcrumbSchema items={[
            { name: "Home", url: canonicalUrl("/") },
            { name: "Blog", url: canonicalUrl("/blog") },
            { name: article.category.title, url: canonicalUrl(article.category.href) },
            { name: article.title, url: canonicalUrl(`/blog/${article.slug}`) },
          ]} />
          <StructuredData article={article} />
        </>
      ) : null}
      <div className="container max-w-[1280px]">
        <header className="grid min-w-0 items-center gap-8 pb-10 lg:grid-cols-[1.03fr_.97fr] lg:gap-10">
          <ArticleHeader article={article} />
          <ArticleCoverImage image={article.image} />
        </header>

        <div className="grid min-w-0 gap-x-7 gap-y-6 lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)] xl:gap-x-9">
          <section aria-labelledby="quick-answer" className="min-w-0 rounded-[1.25rem] border border-vet-aqua/30 bg-vet-sky/60 px-5 py-6 shadow-card sm:px-7 lg:col-start-2 lg:row-start-1">
            <h2 id="quick-answer" className="font-display text-[2rem] font-semibold leading-[1.16] text-vet-deepTeal sm:text-[2.3rem]">Quick Answer</h2>
            <p className="mt-3 break-words text-[17px] leading-[1.85] text-vet-body sm:text-[18px]">{article.quickAnswer}</p>
          </section>
          <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:row-span-2">
            <div className="lg:sticky lg:top-28"><ArticleTableOfContents article={article} /></div>
          </div>
          <div className="min-w-0 lg:col-start-2 lg:row-start-2">
            <ArticleBody article={article} />
            <ArticleFinalCTA service={article.service} />
          </div>
        </div>
        {related.length > 0 ? (
          <section aria-labelledby="more-helpful-guides" className="mt-8">
            <h2 id="more-helpful-guides" className="mb-5 font-display text-[2rem] font-semibold text-vet-deepTeal">Related Articles</h2>
            <div className="grid gap-4 sm:grid-cols-2">{related.map((item) => (
              <Link key={item.slug} className="focus-ring flex gap-4 rounded-xl border border-vet-deepTeal/10 bg-white p-3 shadow-card" href={`/blog/${item.slug}`}>
                <Image src={item.image} alt={item.imageAlt} width={104} height={92} className="h-[92px] w-[104px] shrink-0 rounded-lg object-cover" />
                <span className="min-w-0"><strong className="block font-display text-[1.4rem] leading-tight text-vet-deepTeal">{item.title}</strong><span className="mt-1 block text-xs leading-relaxed text-vet-body">{item.summary}</span></span>
              </Link>
            ))}</div>
          </section>
        ) : null}
        <Link className="focus-ring mt-7 inline-flex min-h-11 items-center rounded font-semibold text-vet-richTeal underline underline-offset-4" href={article.category.href}>
          Explore more {article.category.title} articles
        </Link>
      </div>
    </article>
  );
}
