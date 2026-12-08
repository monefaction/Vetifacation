import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import { blogCategories, getBlogCategory } from "@/data/blog-categories";
import { canonicalUrl } from "@/lib/seo/canonicals";
import { filterPublishedPosts, getPublishedPosts } from "@/lib/blog/get-posts";
import { buildBlogListing, normalizeBlogQuery, parseBlogPage, parseBlogSort } from "@/lib/blog/listing";
import { bookingConfig } from "@/config/booking";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import { CategoryArticleList, CategoryFeaturedArticle } from "./_components/CategoryArticleList";
import CategoryPagination, { categoryHref } from "./_components/CategoryPagination";

type PageSearchParams = { q?: string | string[]; sort?: string | string[]; page?: string | string[] };
type Props = { params: Promise<{ slug: string }>; searchParams: Promise<PageSearchParams> };
const CATEGORY_PAGE_SIZE = 6;

function single(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}

export const dynamicParams = false;
export function generateStaticParams() {
  return blogCategories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getBlogCategory(slug);
  if (!category) notFound();
  const search = await searchParams;
  const q = normalizeBlogQuery(single(search.q));
  const sort = parseBlogSort(single(search.sort));
  const page = parseBlogPage(single(search.page));
  const approved = filterPublishedPosts(getPublishedPosts(), "", slug);
  const matches = filterPublishedPosts(approved, q, slug);
  const listing = buildBlogListing(matches, { page, pageSize: CATEGORY_PAGE_SIZE, sort, featureFirst: !q });
  if (!listing.valid) notFound();
  const count = approved.length;
  const categoryPath = `/blog/category/${slug}`;
  // Filtered and paginated variants should not be indexed as duplicate categories.
  // The canonical category landing page becomes indexable only with real published content.
  const hasFilterParams = Boolean(single(search.q) || single(search.sort) || single(search.page));
  const canonical = canonicalUrl(categoryPath);
  const isIndexable = count > 0 && !hasFilterParams && page === 1;
  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: { canonical },
    robots: { index: isIndexable, follow: true },
    openGraph: {
      type: "website", title: category.seoTitle, description: category.seoDescription,
      url: canonicalUrl(categoryPath),
      images: [{ url: canonicalUrl(category.image), alt: category.imageAlt }],
    },
  };
}

export default async function BlogCategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const category = getBlogCategory(slug);
  if (!category) notFound();
  const search = await searchParams;
  const query = normalizeBlogQuery(single(search.q));
  const sort = parseBlogSort(single(search.sort));
  const requestedPage = parseBlogPage(single(search.page));
  const allPosts = filterPublishedPosts(getPublishedPosts(), "", category.slug);
  const matches = filterPublishedPosts(allPosts, query, category.slug);
  // Featured is reserved only for unsearched category pages; searches include all matches.
  const listing = buildBlogListing(matches, { page: requestedPage, pageSize: CATEGORY_PAGE_SIZE, sort, featureFirst: !query });
  if (!listing.valid) notFound();
  const featured = listing.featured;
  const articles = listing.items;
  const related = category.relatedCategorySlugs.map(getBlogCategory).filter((item) => item != null);
  const base = `/blog/category/${category.slug}`;

  return (
    <div className="min-w-0 overflow-x-clip bg-vet-cream pb-28 text-vet-body lg:pb-0">
      <BreadcrumbSchema items={[
        { name: "Home", url: canonicalUrl("/") },
        { name: "Blog", url: canonicalUrl("/blog") },
        { name: category.title, url: canonicalUrl(base) },
      ]} />
      <section aria-labelledby="category-title" className="relative overflow-hidden bg-vet-ivory">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-vet-warmCream/70 via-vet-ivory to-vet-sage/20" />
        <div className="relative mx-auto grid max-w-content min-w-0 items-center gap-6 px-4 pb-8 pt-8 md:grid-cols-[1.05fr_.95fr] md:gap-10 md:px-6 md:py-12 xl:px-8">
          <div className="min-w-0">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-6 text-vet-richTeal">
              <Link className="focus-ring rounded underline-offset-4 hover:underline" href="/">Home</Link><span aria-hidden="true">/</span>
              <Link className="focus-ring rounded underline-offset-4 hover:underline" href="/blog">Blog</Link><span aria-hidden="true">/</span>
              <span aria-current="page" className="text-vet-body">{category.title}</span>
            </nav>
            <p className="font-subheading text-xs font-semibold uppercase tracking-[.16em] text-vet-orange">Blog Category</p>
            <h1 id="category-title" className="mt-3 max-w-[660px] font-display text-[clamp(2.4rem,4.7vw,4.25rem)] font-semibold leading-[1.02] tracking-[-.02em] text-vet-deepTeal">{category.heading}</h1>
            <p className="mt-5 max-w-2xl text-[15.5px] leading-7 text-vet-body md:text-[17px] md:leading-8">{category.introduction}</p>
            <Link className="focus-ring mt-5 inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-vet-richTeal underline underline-offset-4" href={category.serviceHref}>
              Learn about {category.serviceLabel} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>
          </div>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-[520px] overflow-hidden rounded-[1.6rem] bg-vet-warmCream/60 md:aspect-[5/4] md:max-w-none md:rounded-[2rem]">
            <Image src={category.image} alt={category.imageAlt} fill priority sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 50vw, 580px" className="object-contain object-bottom" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-content px-4 py-10 md:px-6 md:py-14 xl:px-8">
        {!query ? <section aria-labelledby="category-featured-heading">
          <p className="font-subheading text-xs uppercase tracking-[.16em] text-vet-orange">Thoughtful reading</p>
          <h2 id="category-featured-heading" className="mb-6 mt-2 font-display text-[clamp(2.15rem,3vw,3rem)] font-semibold leading-tight text-vet-deepTeal">Featured Guide</h2>
          <CategoryFeaturedArticle article={featured} />
        </section> : null}

        <div className="mt-10 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,225px)_minmax(0,1fr)] lg:gap-7 xl:gap-10">
          <aside className="min-w-0 lg:order-1" aria-labelledby="category-browse-heading">
            <div className="rounded-[1.25rem] border border-vet-deepTeal/10 bg-vet-ivory p-5 shadow-sm">
              <h2 id="category-browse-heading" className="font-display text-[1.8rem] font-semibold text-vet-deepTeal">In This Category</h2>
              <p className="mt-2 text-sm leading-6 text-vet-body">{allPosts.length === 0 ? "New reviewed resources are in preparation." : `${allPosts.length} published ${allPosts.length === 1 ? "article" : "articles"} available.`}</p>
              <Link href={base} className="focus-ring mt-3 inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-vet-richTeal underline underline-offset-4">All {category.title} guides</Link>
              <details open={Boolean(query)} className="mt-4 rounded-lg border border-vet-deepTeal/15 bg-white p-3 lg:open:border-0 lg:open:bg-transparent lg:open:p-0">
                <summary className="focus-ring cursor-pointer rounded-md font-semibold text-vet-deepTeal">Search this category</summary>
                <form className="mt-3" action={base} role="search" method="get">
                    {sort === "oldest" ? <input type="hidden" name="sort" value="oldest" /> : null}
                    <label className="block text-xs font-semibold text-vet-deepTeal" htmlFor="category-search">Article keywords</label>
                    <div className="mt-2 flex flex-col gap-2">
                      <input id="category-search" type="search" name="q" defaultValue={query} maxLength={120} className="focus-ring min-h-11 min-w-0 rounded-lg border border-vet-deepTeal/20 bg-white px-3 text-sm" placeholder="Find a guide" />
                      <button type="submit" className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-vet-richTeal px-4 text-sm font-semibold text-white"><Search aria-hidden="true" className="h-4 w-4" /> Search</button>
                    </div>
                  </form>
              </details>
            </div>
            <div className="mt-5 rounded-[1.25rem] border border-vet-deepTeal/10 bg-white p-5 shadow-sm">
              <h2 className="font-display text-[1.65rem] font-semibold text-vet-deepTeal">Explore Related Topics</h2>
              <ul className="mt-3 space-y-1">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/blog/category/${item.slug}`} className="focus-ring inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-md text-sm font-semibold text-vet-richTeal underline-offset-4 hover:underline">
                      <span>{item.title}</span><ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-vet-orange" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <section className="min-w-0 lg:order-2" aria-labelledby="category-articles-heading">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <p className="font-subheading text-xs uppercase tracking-[.16em] text-vet-orange">More to explore</p>
                <h2 id="category-articles-heading" className="mt-2 font-display text-[clamp(2.1rem,3vw,3rem)] font-semibold leading-tight text-vet-deepTeal">{query ? `${category.title} Search Results` : `More ${category.title} Articles`}</h2>
                {query ? <p className="mt-2 break-words text-sm text-vet-body">Search results for <strong>{query}</strong></p> : null}
              </div>
              {listing.total > 1 ? (
                <div aria-label="Sort category articles" className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="text-vet-body">Sort:</span>
                  <Link href={categoryHref(category.slug, 1, query, "latest")} aria-current={sort === "latest" ? "page" : undefined} className="focus-ring inline-flex min-h-11 items-center rounded-md border border-vet-deepTeal/15 bg-white px-3 font-semibold text-vet-richTeal">Newest</Link>
                  <Link href={categoryHref(category.slug, 1, query, "oldest")} aria-current={sort === "oldest" ? "page" : undefined} className="focus-ring inline-flex min-h-11 items-center rounded-md border border-vet-deepTeal/15 bg-white px-3 font-semibold text-vet-richTeal">Oldest</Link>
                </div>
              ) : null}
            </div>
            <p role="status" className="mb-4 text-sm text-vet-body">{listing.total ? `Showing ${listing.from}–${listing.to} of ${listing.total} published articles` : "No additional published articles match these selections yet."}</p>
            <CategoryArticleList articles={articles} hadPosts={allPosts.length > 0} hasSearch={Boolean(query)} />
            <CategoryPagination slug={category.slug} page={requestedPage} pages={listing.pages} query={query} sort={sort} />
            {query ? <Link href={base} className="focus-ring mt-4 inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-vet-richTeal underline underline-offset-4">Clear search</Link> : null}
          </section>
        </div>
      </div>

      <section aria-labelledby="category-questions-heading" className="bg-vet-sky/30 py-12 md:py-16">
        <div className="mx-auto max-w-content px-4 md:px-6 xl:px-8">
          <p className="font-subheading text-xs uppercase tracking-[.16em] text-vet-orange">Conversation starters</p>
          <h2 id="category-questions-heading" className="mt-2 font-display text-[clamp(2.2rem,3vw,3rem)] font-semibold leading-tight text-vet-deepTeal">Helpful Questions to Explore</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-vet-body">Bring your questions to a qualified veterinary professional. These are discussion prompts, not medical recommendations or unreviewed article links.</p>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {category.questions.map((question) => (
              <li key={question} className="flex min-w-0 gap-3 rounded-xl border border-vet-deepTeal/10 bg-white p-5 shadow-sm">
                <BookOpen aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-vet-orange" />
                <span className="font-display text-[1.35rem] font-semibold leading-tight text-vet-deepTeal">{question}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="category-care-heading" className="bg-vet-ivory py-12 md:py-16">
        <div className="mx-auto grid max-w-content min-w-0 items-center gap-5 px-4 md:grid-cols-[1fr_auto] md:px-6 xl:px-8">
          <div className="min-w-0">
            <p className="font-subheading text-xs uppercase tracking-[.16em] text-vet-orange">Compassionate care at home</p>
            <h2 id="category-care-heading" className="mt-2 font-display text-[clamp(2.2rem,3vw,3rem)] font-semibold leading-tight text-vet-deepTeal">Personalized Guidance for Your Pet</h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-7 text-vet-body">Educational articles can help organize your questions. For care specific to your pet, learn more about Vetifaction&apos;s services or speak with our team.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:flex-col md:items-start">
            <a href={bookingConfig.url} className="focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-vet-orange px-6 py-3 font-semibold text-white transition hover:bg-vet-tangerine">Book an Appointment <ArrowRight aria-hidden="true" className="h-4 w-4" /></a>
            <Link href={category.serviceHref} className="focus-ring inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold text-vet-richTeal underline underline-offset-4">Learn about {category.serviceLabel}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
