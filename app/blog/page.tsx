import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartHandshake, House, PawPrint } from "lucide-react";
import { canonicalUrl } from "@/lib/seo/canonicals";
import { notFound } from "next/navigation";
import { blogHref, blogTakeHref, buildBlogListing, normalizeBlogQuery, parseBlogPage, parseBlogSort, parseBlogTake, BLOG_LATEST_BATCH } from "@/lib/blog/listing";
import { blogCategories } from "@/data/blog-categories";
import { filterPublishedPosts, getPublishedPosts } from "@/lib/blog/get-posts";
import BlogHero from "./_components/BlogHero";
import BlogCategoryFilter from "./_components/BlogCategoryFilter";
import FeaturedArticle from "./_components/FeaturedArticle";
import BlogGrid from "./_components/BlogGrid";
import BlogPagination from "./_components/BlogPagination";
import BlogFinalCTA from "./_components/BlogFinalCTA";
import BlogToolbar from "./_components/BlogToolbar";
import BlogSidebar from "./_components/BlogSidebar";
import editorialStyles from "./_components/BlogEditorial.module.css";

type SearchParams = { q?: string | string[]; category?: string | string[]; page?: string | string[]; sort?: string | string[]; take?: string | string[] };
type Props = { searchParams: Promise<SearchParams> };

function single(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? "").trim();
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const isFiltered = Boolean(single(params.q) || single(params.category) || single(params.page) || single(params.sort) || single(params.take));
  const title = "Pet Care Articles & Veterinary Guidance";
  const description = "Explore helpful veterinary resources about wellness, senior pet care, hospice, aftercare, and in-home veterinary services from Vetifaction.";
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl("/blog") },
    robots: isFiltered ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: { type: "website", title, description, url: canonicalUrl("/blog") },
  };
}

const questions = [
  { text: "When should I schedule a pet wellness visit?", href: "/wellness-preventive-care" },
  { text: "How can an in-home veterinary visit help?", href: "/in-home-diagnostics" },
  { text: "What does hospice and palliative care mean for pets?", href: "/hospice-palliative-care" },
];
const resources = [
  { title: "Senior Pet Comfort", description: "Support for pets in their golden years", href: "/senior-geriatric-care", icon: PawPrint },
  { title: "Home Veterinary Visits", description: "What to know about care at home", href: "/wellness-preventive-care", icon: House },
  { title: "End-of-Life Guidance", description: "Understanding compassionate care and aftercare", href: "/in-home-pet-euthanasia", icon: HeartHandshake },
];

export default async function BlogHomePage({ searchParams }: Props) {
  const params = await searchParams;
  const query = normalizeBlogQuery(single(params.q));
  const category = single(params.category);
  const currentCategory = blogCategories.find((item) => item.slug === category);
  if (category && !currentCategory) notFound();
  const sort = parseBlogSort(single(params.sort));
  const page = parseBlogPage(single(params.page));
  const take = parseBlogTake(single(params.take));
  if (take < BLOG_LATEST_BATCH || (take > BLOG_LATEST_BATCH && page !== 1)) notFound();
  const published = getPublishedPosts();
  const filtered = filterPublishedPosts(published, query, category);
  // On the unfiltered homepage, reserve the first article for the separate featured card.
  // Searches and filters include that article among results, never hiding a match.
  const isBrowse = !query && !category && sort === "latest";
  // Six regular cards make a complete 3x2 editorial grid on desktop.
  // Search, category filters, sort and numbered paging still use the shared listing adapter.
  const listing = buildBlogListing(filtered, { page, pageSize: take, sort, featureFirst: isBrowse });
  if (!listing.valid) notFound();
  const selected = Boolean(query || category || sort === "oldest" || page > 1);
  // Compact screenshot-style quick filters preserve the current search/sort when
  // narrowing a category. Dog/Cat intentionally switch to keyword discovery.
  const quickFilters = [
    { label: "All", href: "/blog", active: !query && !category },
    { label: "Pet Health", href: blogHref(1, query, "pet-health-wellness", sort), active: category === "pet-health-wellness" },
    { label: "End-of-Life Care", href: blogHref(1, query, "in-home-pet-euthanasia", sort), active: category === "in-home-pet-euthanasia" },
    { label: "Dog Care", href: blogHref(1, "dog", "", sort), active: !category && query.toLowerCase() === "dog" },
    { label: "Cat Care", href: blogHref(1, "cat", "", sort), active: !category && query.toLowerCase() === "cat" },
  ];

  return (
    <div className="min-w-0 overflow-x-clip bg-vet-cream pb-24 text-vet-body lg:pb-0">
      <BlogHero query={query} category={category} sort={sort} />
      <BlogCategoryFilter selectedCategory={category} publishedPosts={published} />
      <section className={editorialStyles.section} aria-label="Featured and latest veterinary articles">
        <div className={editorialStyles.container}>
          <div className={editorialStyles.layout}>
            <div className={editorialStyles.main}>
              {isBrowse && page === 1 ? <FeaturedArticle article={listing.featured} /> : null}
              <div className={editorialStyles.latest} aria-labelledby="journal-latest-heading">
                <div className={editorialStyles.latestHeader}>
                  <h2 id="journal-latest-heading" className={editorialStyles.latestHeading}>
                    {selected ? "Explore Published Articles" : "Latest Articles"}
                  </h2>
                  <nav aria-label="Quick article topic filters" className={editorialStyles.quickFilters}>
                    {quickFilters.map((filter) => (
                      <Link key={filter.label} href={`${filter.href}#journal-latest-heading`}
                        aria-current={filter.active ? "page" : undefined}
                        className={`${editorialStyles.filterPill} ${filter.active ? editorialStyles.filterPillActive : ""}`}>
                        {filter.label}
                      </Link>
                    ))}
                  </nav>
                </div>
                {currentCategory ? <p className={editorialStyles.latestSubtext}>Topic: <strong>{currentCategory.title}</strong></p> : null}
                {query ? <p className={editorialStyles.latestSubtext}>Search results for <strong>{query}</strong></p> : null}
                <details className={editorialStyles.moreFilters} open={Boolean(query || category || sort === "oldest")}>
                  <summary>More filters &amp; sorting</summary>
                  <BlogToolbar query={query} category={category} sort={sort} />
                </details>
                <p role="status" className={editorialStyles.articleCount}>{listing.total ? `Showing ${listing.from}–${listing.to} of ${listing.total} published articles` : selected ? "No published articles match these selections yet." : "Original editorial articles will appear here after approval."}</p>
                <BlogGrid articles={listing.items} hasFilters={selected} variant="editorial" />
                {page === 1 && listing.total > take && take < 60 ? (
                  <Link href={`${blogTakeHref(Math.min(take + BLOG_LATEST_BATCH, 60), query, category, sort)}#journal-latest-heading`}
                    className={editorialStyles.loadMore}>
                    Load More Articles <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ) : null}
                {take > BLOG_LATEST_BATCH ? (
                  <Link href={`${blogTakeHref(BLOG_LATEST_BATCH, query, category, sort)}#journal-latest-heading`}
                    className={editorialStyles.showFewer}>Show fewer articles / numbered pages</Link>
                ) : <BlogPagination page={page} pages={listing.pages} query={query} category={category} sort={sort} />}
              </div>
            </div>
            <BlogSidebar articles={published} query={query} category={category} sort={sort} />
          </div>
        </div>
      </section>

      <section className="bg-vet-sky/30 py-12 md:py-16" aria-labelledby="journal-questions-heading">
        <div className="mx-auto max-w-content px-4 md:px-6 xl:px-8">
          <h2 id="journal-questions-heading" className="font-display text-[clamp(2.2rem,3.5vw,3.25rem)] font-semibold leading-none text-vet-deepTeal">Questions Pet Owners Ask</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-7">Useful starting points for understanding the care available to your pet.</p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {questions.map((item) => (
              <Link key={item.text} href={item.href} className="focus-ring group flex min-h-[82px] items-center justify-between gap-3 rounded-xl border border-vet-deepTeal/10 bg-white p-4 font-display text-[1.4rem] font-semibold leading-tight text-vet-deepTeal shadow-sm transition hover:border-vet-orange/40">
                {item.text}<ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-vet-orange" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-vet-cream py-12 md:py-16" aria-labelledby="journal-resources-heading">
        <div className="mx-auto max-w-content px-4 md:px-6 xl:px-8">
          <h2 id="journal-resources-heading" className="font-display text-[clamp(2.2rem,3.5vw,3.25rem)] font-semibold leading-none text-vet-deepTeal">Service-Specific Educational Resources</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-7">Find practical information about the in-home veterinary services Vetifaction offers.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {resources.map((item) => (
              <Link key={item.title} href={item.href} className="focus-ring group flex min-h-[126px] min-w-0 items-center gap-4 rounded-[1.2rem] border border-vet-deepTeal/10 bg-vet-ivory p-5 shadow-sm transition hover:shadow-card">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-vet-orange"><item.icon aria-hidden="true" className="h-6 w-6" /></span>
                <span className="min-w-0 flex-1"><strong className="block font-display text-[1.5rem] leading-none text-vet-deepTeal">{item.title}</strong><span className="mt-2 block text-xs leading-5 text-vet-muted">{item.description}</span></span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-vet-orange" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <BlogFinalCTA />
    </div>
  );
}
