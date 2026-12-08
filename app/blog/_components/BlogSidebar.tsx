import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Heart, Home, Mail, Search, Sparkles, PawPrint, BookOpen } from "lucide-react";
import type { VeterinaryArticle } from "@/app/blog/[slug]/article-types";
import { blogCategories } from "@/data/blog-categories";
import { filterPublishedPosts } from "@/lib/blog/get-posts";
import type { BlogSort } from "@/lib/blog/listing";
import styles from "./BlogEditorial.module.css";

const categoryIcons = [PawPrint, Heart, Home, Heart, Sparkles, BookOpen];

export default function BlogSidebar({ articles, query, category, sort }: {
  articles: readonly VeterinaryArticle[];
  query: string;
  category: string;
  sort: BlogSort;
}) {
  const newest = articles.slice(0, 5);
  return (
    <aside aria-label="Blog resources and articles" className={styles.sidebar}>
      <section className={styles.panel} aria-labelledby="blog-sidebar-search-heading">
        <h2 id="blog-sidebar-search-heading" className={styles.panelHeading}>Search Blogs</h2>
        <form action="/blog" method="get" role="search" className={styles.sideSearch}>
          <label className="sr-only" htmlFor="blog-sidebar-search">Search published articles</label>
          {category ? <input type="hidden" name="category" value={category} /> : null}
          {sort === "oldest" ? <input type="hidden" name="sort" value="oldest" /> : null}
          <input id="blog-sidebar-search" type="search" name="q" maxLength={120} defaultValue={query} placeholder="Search articles..." />
          <button type="submit" aria-label="Search blog articles" className={styles.sideSearchButton}><Search aria-hidden="true" size={17} /></button>
        </form>
      </section>

      <section className={styles.panel} aria-labelledby="blog-sidebar-reads-heading">
        <h2 id="blog-sidebar-reads-heading" className={styles.panelHeading}><Flame aria-hidden="true" color="#f47a27" size={18} /> {newest.length > 0 ? "Recent Articles" : "Trending Articles"}</h2>
        {newest.length > 0 ? (
          <div className={styles.trendingList}>
            {newest.map((article, index) => (
              <Link key={article.slug} className={styles.trendingItem} href={`/blog/${article.slug}`}>
                <span className={styles.trendingRank}>{index + 1}</span>
                <span className={styles.trendingThumb}><Image alt="" src={article.image.src} fill sizes="54px" /></span>
                <span><span className={styles.trendingTitle}>{article.title}</span>
                  {article.publishedAt ? <time className={styles.trendingDate} dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time> : null}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <>
            <p className={styles.sidebarEmpty}>Our editorial articles are in preparation. Recent reads will appear here when they are published.</p>
            <nav className={styles.suggestedTopics} aria-label="Explore care topics while articles are in review">
              <Link className={styles.sideLink} href="/blog/category/pet-health-wellness"><ArrowRight size={14} aria-hidden="true" /> Pet Health & Wellness</Link>
              <Link className={styles.sideLink} href="/blog/category/in-home-pet-euthanasia"><ArrowRight size={14} aria-hidden="true" /> End-of-Life Care</Link>
              <Link className={styles.sideLink} href="/blog/category/senior-pet-care"><ArrowRight size={14} aria-hidden="true" /> Senior Pet Care</Link>
            </nav>
          </>
        )}
      </section>

      <section className={`${styles.panel} ${styles.newsletter}`} aria-labelledby="blog-sidebar-newsletter-heading">
        <h2 id="blog-sidebar-newsletter-heading" className={styles.panelHeading}>Get Helpful Pet Care Tips in Your Inbox</h2>
        <p>Newsletter signup is being prepared. You can contact our team if you&apos;d like to ask about future educational updates.</p>
        <Link href="/contact" className={styles.newsletterLink}><Mail aria-hidden="true" size={15} /> Ask About Updates <ArrowRight aria-hidden="true" size={14} /></Link>
        <span className={styles.newsletterNote}>No email address is collected here. Subscription service is not active yet.</span>
      </section>

      <section className={styles.panel} aria-labelledby="blog-sidebar-categories-heading">
        <h2 id="blog-sidebar-categories-heading" className={styles.panelHeading}>Popular Categories</h2>
        <nav className={styles.popularList} aria-label="Blog category pages">
          {blogCategories.map((item, index) => {
            const Icon = categoryIcons[index] ?? PawPrint;
            const count = filterPublishedPosts(articles, "", item.slug).length;
            return (
              <Link key={item.slug} href={`/blog/category/${item.slug}`} className={styles.popularLink}>
                <span className={styles.popularName}><span className={styles.popularIcon}><Icon size={15} aria-hidden="true" /></span>{item.title}</span>
                <span className={styles.popularCount} aria-label={`${count} published articles`}>{count}</span>
              </Link>
            );
          })}
        </nav>
        <Link href="/blog#journal-categories" className={styles.popularAll}>View All Categories <ArrowRight aria-hidden="true" size={15} color="#f47a27" /></Link>
      </section>
    </aside>
  );
}
