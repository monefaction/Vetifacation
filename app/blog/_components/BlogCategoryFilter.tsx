import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { VeterinaryArticle } from "@/app/blog/[slug]/article-types";
import { filterPublishedPosts } from "@/lib/blog/get-posts";
import styles from "./BlogCategoryFilter.module.css";

/**
 * Visual discovery tiles for the blog homepage (not a new category taxonomy).
 * The first five cards reuse approved category routes. Dog/Cat are keyword
 * searches, and Guides points to the existing editorial resources section.
 * No sample article totals or unapproved category pages are invented.
 */
const topics = [
  {
    title: "Pet Health & Wellness",
    icon: "01_pet_health_wellness.svg",
    href: "/blog/category/pet-health-wellness",
    categorySlug: "pet-health-wellness",
  },
  {
    title: "End-of-Life Care & Euthanasia",
    icon: "02_end_of_life_care.svg",
    href: "/blog/category/in-home-pet-euthanasia",
    categorySlug: "in-home-pet-euthanasia",
  },
  {
    title: "In-Home Veterinary Care",
    icon: "03_in_home_veterinary.svg",
    href: "/blog/category/mobile-veterinary-care",
    categorySlug: "mobile-veterinary-care",
  },
  {
    title: "Hospice & Palliative Care",
    icon: "04_hospice_palliative.svg",
    href: "/blog/category/hospice-palliative-care",
    categorySlug: "hospice-palliative-care",
  },
  {
    title: "Senior Pet Care",
    icon: "05_senior_pet_care.svg",
    href: "/blog/category/senior-pet-care",
    categorySlug: "senior-pet-care",
  },
  {
    title: "Dog Care",
    icon: "06_dog_care.svg",
    href: "/blog?q=dog#journal-latest-heading",
    query: "dog",
  },
  {
    title: "Cat Care",
    icon: "07_cat_care.svg",
    href: "/blog?q=cat#journal-latest-heading",
    query: "cat",
  },
  {
    title: "Guides & Resources",
    icon: "08_guides_resources.svg",
    href: "/blog#journal-resources-heading",
  },
] as const;

export default function BlogCategoryFilter({
  selectedCategory = "",
  publishedPosts = [],
}: {
  selectedCategory?: string;
  publishedPosts?: readonly VeterinaryArticle[];
}) {
  return (
    <section className={styles.section} aria-labelledby="journal-categories">
      <div className={styles.container}>
        <div className={styles.headingRow}>
          <div>
            <h2 id="journal-categories" className={styles.heading}>Explore Blog Categories</h2>
            <p className={styles.subtitle}>Find helpful articles organized by topic.</p>
          </div>
          <Link href="/blog#journal-latest-heading" className={styles.allLink}>
            View All Articles <ArrowRight aria-hidden="true" size={15} strokeWidth={2} />
          </Link>
        </div>
        <div className={styles.grid}>
          {topics.map((topic) => {
            const count = "categorySlug" in topic
              ? filterPublishedPosts(publishedPosts, "", topic.categorySlug).length
              : "query" in topic
                ? filterPublishedPosts(publishedPosts, topic.query, "").length
                : undefined;
            const selected = "categorySlug" in topic && selectedCategory === topic.categorySlug;
            return (
              <Link
                key={topic.title}
                href={topic.href}
                className={`${styles.card} ${selected ? styles.selected : ""}`}
                aria-label={`${topic.title}${count !== undefined ? `, ${count} published ${count === 1 ? "article" : "articles"}` : ", browse guides and resources"}`}
              >
                <Image
                  src={`/images/blog/categories/${topic.icon}`}
                  alt=""
                  aria-hidden="true"
                  width={72}
                  height={72}
                  className={styles.icon}
                  unoptimized
                />
                <h3 className={styles.cardTitle}>{topic.title}</h3>
                <span className={styles.cardMeta}>
                  {count !== undefined ? `${count} ${count === 1 ? "Article" : "Articles"}` : "Explore Guides"}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
