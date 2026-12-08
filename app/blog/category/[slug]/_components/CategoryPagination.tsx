import Link from "next/link";

/** Numbered, crawlable page URLs for approved published category articles. */
export function categoryHref(slug: string, page: number, query: string, sort: string): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (sort === "oldest") params.set("sort", "oldest");
  if (page > 1) params.set("page", String(page));
  const suffix = params.toString();
  return `/blog/category/${slug}${suffix ? `?${suffix}` : ""}`;
}

export default function CategoryPagination({ slug, page, pages, query, sort }: { slug: string; page: number; pages: number; query: string; sort: string }) {
  if (pages <= 1) return null;
  const from = Math.max(1, Math.min(page - 2, pages - 4));
  const to = Math.min(pages, from + 4);
  return (
    <nav aria-label="Category article pages" className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm">
      {page > 1 ? <Link href={categoryHref(slug, page - 1, query, sort)} className="focus-ring inline-flex min-h-11 items-center rounded-lg border border-vet-deepTeal/15 bg-white px-3 font-semibold text-vet-deepTeal">Previous</Link> : null}
      {Array.from({ length: to - from + 1 }, (_, index) => from + index).map((number) => (
        <Link key={number} href={categoryHref(slug, number, query, sort)} aria-current={number === page ? "page" : undefined}
          className={`focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border px-3 font-semibold ${number === page ? "border-vet-orange bg-vet-orange text-white" : "border-vet-deepTeal/15 bg-white text-vet-deepTeal"}`}>
          {number}
        </Link>
      ))}
      {page < pages ? <Link href={categoryHref(slug, page + 1, query, sort)} className="focus-ring inline-flex min-h-11 items-center rounded-lg border border-vet-deepTeal/15 bg-white px-3 font-semibold text-vet-deepTeal">Next</Link> : null}
    </nav>
  );
}
