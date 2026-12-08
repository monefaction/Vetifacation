import { Search } from "lucide-react";
import Link from "next/link";
import type { BlogSort } from "@/lib/blog/listing";
import styles from "./BlogHero.module.css";

export default function BlogSearch({ query = "", category = "", sort = "latest", variant = "standard" }: {
  query?: string;
  category?: string;
  sort?: BlogSort;
  variant?: "standard" | "hero";
}) {
  const hero = variant === "hero";
  return (
    <form
      action="/blog"
      method="get"
      role="search"
      className={hero ? styles.searchForm : "mt-7 max-w-[580px]"}
    >
      <label htmlFor="journal-search" className={hero ? "sr-only" : "mb-2 block text-sm font-semibold text-vet-deepTeal"}>
        Search veterinary articles
      </label>
      {category ? <input type="hidden" name="category" value={category} /> : null}
      {sort === "oldest" ? <input type="hidden" name="sort" value="oldest" /> : null}
      {hero ? (
        <div className={styles.searchShell}>
          <Search aria-hidden="true" className={styles.searchLeadingIcon} />
          <input
            id="journal-search"
            name="q"
            type="search"
            enterKeyHint="search"
            maxLength={120}
            defaultValue={query}
            placeholder="Search articles, topics, or keywords..."
            className={styles.searchInput}
          />
          <button type="submit" aria-label="Search articles" className={styles.searchButton}>
            <Search aria-hidden="true" className={styles.searchButtonIcon} />
          </button>
        </div>
      ) : (
        <div className="flex w-full min-w-0 flex-col gap-2 rounded-2xl border border-vet-deepTeal/15 bg-white p-2 shadow-card sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-2 px-2">
            <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-vet-richTeal" />
            <input
              id="journal-search"
              name="q"
              type="search"
              enterKeyHint="search"
              maxLength={120}
              defaultValue={query}
              placeholder="Search articles, topics, or pet care questions"
              className="focus-ring min-h-11 w-full min-w-0 rounded-md border-0 bg-transparent text-[15px] text-vet-deepTeal placeholder:text-vet-muted focus:outline-none"
            />
          </div>
          <button type="submit" className="focus-ring min-h-11 rounded-xl bg-vet-orange px-6 py-2 font-semibold text-white transition hover:bg-vet-tangerine">
            Search
          </button>
        </div>
      )}
      {(query || category || sort === "oldest") ? (
        <Link className={hero ? styles.clearLink : "focus-ring mt-2 inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-vet-richTeal underline underline-offset-4"} href="/blog">
          Clear search and filters
        </Link>
      ) : null}
    </form>
  );
}
