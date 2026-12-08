import Link from "next/link";
import { blogCategories } from "@/data/blog-categories";
import type { BlogSort } from "@/lib/blog/listing";

/** Progressive-enhancement-friendly filters: native GET forms, no client JS required. */
export default function BlogToolbar({ query, category, sort }: {
  query: string;
  category: string;
  sort: BlogSort;
}) {
  return (
    <form action="/blog" method="get" className="mt-6 flex flex-wrap items-end gap-3 rounded-xl border border-vet-deepTeal/10 bg-white p-4 shadow-sm" aria-label="Filter published articles">
      {query ? <input type="hidden" name="q" value={query} /> : null}
      <div className="min-w-[180px] flex-1">
        <label htmlFor="journal-category-filter" className="mb-1 block text-xs font-semibold text-vet-deepTeal">Category</label>
        <select id="journal-category-filter" name="category" defaultValue={category} className="focus-ring min-h-11 w-full min-w-0 rounded-lg border border-vet-deepTeal/20 bg-white px-3 text-sm text-vet-deepTeal">
          <option value="">All categories</option>
          {blogCategories.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}
        </select>
      </div>
      <div className="min-w-[135px] flex-1 sm:flex-none">
        <label htmlFor="journal-sort-filter" className="mb-1 block text-xs font-semibold text-vet-deepTeal">Sort articles</label>
        <select id="journal-sort-filter" name="sort" defaultValue={sort} className="focus-ring min-h-11 w-full rounded-lg border border-vet-deepTeal/20 bg-white px-3 text-sm text-vet-deepTeal">
          <option value="latest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>
      <button type="submit" className="focus-ring min-h-11 rounded-lg bg-vet-richTeal px-5 font-semibold text-white transition hover:bg-vet-deepTeal">Apply filters</button>
      {(query || category || sort === "oldest") ? (
        <Link href="/blog" className="focus-ring inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-vet-richTeal underline underline-offset-4">Clear search and filters</Link>
      ) : null}
    </form>
  );
}
