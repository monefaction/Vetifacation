import { publishedArticles, isPublishableArticle } from "@/app/blog/[slug]/article-data";
import type { VeterinaryArticle } from "@/app/blog/[slug]/article-types";
import { blogCategories } from "@/data/blog-categories";

/** Single published-only source for the journal; replace the adapter after CMS approval. */
export function getPublishedPosts(): VeterinaryArticle[] {
  return publishedArticles
    .filter(isPublishableArticle)
    .filter((article) => Boolean(article.publishedAt) && !Number.isNaN(Date.parse(article.publishedAt!)))
    .slice()
    .sort((a, b) => Date.parse(b.publishedAt!) - Date.parse(a.publishedAt!));
}

export function filterPublishedPosts(
  posts: readonly VeterinaryArticle[],
  query: string,
  categorySlug: string,
): VeterinaryArticle[] {
  const normalized = query.trim().replace(/\s+/g, " ").toLocaleLowerCase("en-US");
  const category = blogCategories.find((item) => item.slug === categorySlug);
  // Invalid categories should show no results rather than silently changing intent.
  if (categorySlug && !category) return [];

  return posts.filter((post) => {
    const matchesCategory = !category || post.category.href === `/blog/category/${category.slug}`;
    const haystack = `${post.title} ${post.summary} ${post.category.title}`.toLocaleLowerCase("en-US");
    // The Dog/Cat discovery cards use keyword search. A plain substring match for
    // "cat" would incorrectly match "education" or "medication".
    const speciesMatch = normalized === "cat"
      ? /\b(cats?|kittens?|felines?)\b/.test(haystack)
      : normalized === "dog"
        ? /\b(dogs?|pupp(y|ies)|canines?)\b/.test(haystack)
        : undefined;
    const matchesQuery = speciesMatch ?? (!normalized || haystack.includes(normalized));
    return matchesCategory && matchesQuery;
  });
}

export const BLOG_PAGE_SIZE = 4;
