import type { VeterinaryArticle } from "@/app/blog/[slug]/article-types";

export type BlogSort = "latest" | "oldest";

/** Progressive Latest Articles reveal: exact six-card batches, bounded per request. */
export const BLOG_LATEST_BATCH = 6;
export function parseBlogTake(value: string): number {
  if (!value) return BLOG_LATEST_BATCH;
  if (!/^[0-9]+$/.test(value)) return -1;
  const take = Number(value);
  return Number.isSafeInteger(take) && take >= BLOG_LATEST_BATCH && take <= 60 && take % BLOG_LATEST_BATCH === 0
    ? take : -1;
}


/** GET parameter parsers are shared by page rendering and metadata checks. */
export function parseBlogPage(value: string): number {
  if (!value) return 1;
  if (!/^[0-9]+$/.test(value)) return -1;
  const page = Number(value);
  return Number.isSafeInteger(page) && page > 0 ? page : -1;
}

export function parseBlogSort(value: string): BlogSort {
  return value === "oldest" ? "oldest" : "latest";
}

export function normalizeBlogQuery(value: string): string {
  return value.trim().slice(0, 120);
}

/**
 * Paginate an already-published, already-filtered newest-first collection.
 * A featured story can be reserved for the separate hero without appearing
 * twice in the regular listing. Search results always contain all matches.
 */
export function buildBlogListing(
  articles: readonly VeterinaryArticle[],
  { page, pageSize, sort = "latest", featureFirst = false }: {
    page: number;
    pageSize: number;
    sort?: BlogSort;
    featureFirst?: boolean;
  },
) {
  const featured = featureFirst ? articles[0] : undefined;
  const remaining = featureFirst ? articles.slice(1) : articles.slice();
  const ordered = sort === "oldest" ? remaining.reverse() : remaining;
  const pages = Math.max(1, Math.ceil(ordered.length / pageSize));
  const valid = Number.isSafeInteger(page) && page >= 1 && page <= pages && pageSize > 0;
  const offset = valid ? (page - 1) * pageSize : 0;
  return {
    featured,
    items: valid ? ordered.slice(offset, offset + pageSize) : [],
    total: ordered.length,
    pages,
    valid,
    from: ordered.length && valid ? offset + 1 : 0,
    to: valid ? Math.min(offset + pageSize, ordered.length) : 0,
  };
}

export function blogHref(page: number, query: string, category: string, sort: BlogSort): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (category) params.set("category", category);
  if (sort === "oldest") params.set("sort", "oldest");
  if (page > 1) params.set("page", String(page));
  const suffix = params.toString();
  return suffix ? `/blog?${suffix}` : "/blog";
}

/** Preserve active filters when progressively revealing the next six articles. */
export function blogTakeHref(take: number, query: string, category: string, sort: BlogSort): string {
  const base = blogHref(1, query, category, sort);
  if (take <= BLOG_LATEST_BATCH) return base;
  return `${base}${base.includes("?") ? "&" : "?"}take=${take}`;
}
