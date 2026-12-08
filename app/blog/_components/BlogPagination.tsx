import Link from "next/link";
import { blogHref, type BlogSort } from "@/lib/blog/listing";

export default function BlogPagination({ page, pages, query, category, sort }: {
  page: number;
  pages: number;
  query: string;
  category: string;
  sort: BlogSort;
}) {
  if (pages <= 1) return null;
  const from = Math.max(1, Math.min(page - 2, pages - 4));
  const to = Math.min(pages, from + 4);
  return (
    <nav aria-label="Article pagination" className="mt-7 flex flex-wrap items-center justify-center gap-2 text-sm">
      {page > 1 ? <Link className="focus-ring inline-flex min-h-11 items-center rounded-lg border border-vet-deepTeal/20 bg-white px-4 font-semibold text-vet-deepTeal" href={blogHref(page - 1, query, category, sort)}>Previous</Link> : null}
      {Array.from({ length: to - from + 1 }, (_, index) => from + index).map((number) => (
        <Link key={number} href={blogHref(number, query, category, sort)} aria-current={number === page ? "page" : undefined}
          className={`focus-ring inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border px-3 font-semibold ${number === page ? "border-vet-orange bg-vet-orange text-white" : "border-vet-deepTeal/20 bg-white text-vet-deepTeal"}`}>
          {number}
        </Link>
      ))}
      {page < pages ? <Link className="focus-ring inline-flex min-h-11 items-center rounded-lg border border-vet-deepTeal/20 bg-white px-4 font-semibold text-vet-deepTeal" href={blogHref(page + 1, query, category, sort)}>Next</Link> : null}
      <span className="sr-only">Page {page} of {pages}</span>
    </nav>
  );
}
