import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { cityRoutePaths } from "@/data/city-pages";
import { blogCategories } from "@/data/blog-categories";
import { getPublishedPosts } from "@/lib/blog/get-posts";

/** Only complete, public, canonical routes belong in the XML sitemap.
 * Redirects and unfinished scaffold pages intentionally remain excluded.
 */
const publicRoutes = [
  "/",
  "/about",
  "/wellness-preventive-care",
  "/sick-pet-medical-care",
  "/in-home-diagnostics",
  "/senior-geriatric-care",
  "/hospice-palliative-care",
  "/in-home-pet-euthanasia",
  "/cremation-aftercare",
  "/blog",
  "/contact",
  "/concierge",
  "/payment-options",
  "/service-areas",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedPosts = getPublishedPosts();

  const publicPages: MetadataRoute.Sitemap = publicRoutes.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  // Category pages are noindex while empty. Keep the sitemap aligned with them.
  const categories: MetadataRoute.Sitemap = blogCategories
    .filter((category) =>
      publishedPosts.some(
        (post) => post.category.href === `/blog/category/${category.slug}`,
      ),
    )
    .map((category) => ({
      url: new URL(`/blog/category/${category.slug}`, siteConfig.url).toString(),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  // A genuine publication/update date is used only when the content provides one.
  const articles: MetadataRoute.Sitemap = publishedPosts.map((post) => {
    const lastModified =
      post.updatedAt && !Number.isNaN(Date.parse(post.updatedAt))
        ? post.updatedAt
        : post.publishedAt;

    return {
      url: new URL(`/blog/${post.slug}`, siteConfig.url).toString(),
      ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  const cityPages: MetadataRoute.Sitemap = cityRoutePaths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...publicPages, ...cityPages, ...categories, ...articles];
}
