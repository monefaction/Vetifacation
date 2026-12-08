import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import type { VeterinaryArticle } from "@/app/blog/[slug]/article-types";
import styles from "./BlogEditorial.module.css";

/** This card never publishes sample medical content. No date/read-time appears without a published record. */
export default function FeaturedArticle({ article }: { article?: VeterinaryArticle }) {
  const wordCount = article?.sections.reduce(
    (sum, section) => sum + section.blocks.reduce((count, block) => {
      if (block.type === "paragraph") return count + block.text.trim().split(/\s+/).length;
      if (block.type === "list") return count + block.items.join(" ").trim().split(/\s+/).length;
      if (block.type === "table") return count + block.rows.flat().join(" ").trim().split(/\s+/).length;
      return count;
    }, 0), 0,
  );
  const readingMinutes = wordCount ? Math.max(1, Math.ceil(wordCount / 220)) : undefined;

  return (
    <article className={styles.feature} aria-labelledby="featured-journal-article">
      {article ? (
        <Image src={article.image.src} alt={article.image.alt} fill sizes="(max-width: 980px) 100vw, 75vw" className={styles.featureArticleImage} />
      ) : (
        <>
          <Image src="/images/blog/featured/meadow_background.webp" alt="" fill sizes="(max-width: 980px) 100vw, 75vw" className={styles.featureMeadow} aria-hidden="true" />
          <div className={styles.featureDogLayer}>
            <Image src="/images/blog/featured/great_dane_cutout.webp" alt="Great Dane standing in a sunlit meadow" fill sizes="(max-width: 640px) 90vw, 45vw" className={styles.featureDogImage} />
          </div>
        </>
      )}
      <div className={styles.featureFade} aria-hidden="true" />
      <div className={styles.featureBody}>
        <span className={styles.featureRibbon}>{article ? "Featured Article" : "Featured Articles Coming Soon"}</span>
        <span className={styles.featureCategory}>{article?.category.title ?? "Care & Guidance"}</span>
        <div className={styles.featureCopy}>
          <h2 id="featured-journal-article" className={styles.featureHeading}>
            {article?.title ?? "Compassionate Guidance for Every Pet's Journey"}
          </h2>
          <p className={styles.featureDescription}>
            {article?.summary ?? "Helpful, veterinarian-reviewed articles will be featured here as soon as they are approved for publication. Explore the care available to your family in the meantime."}
          </p>
          <Link href={article ? `/blog/${article.slug}` : "/hospice-palliative-care"} className={styles.featureLink}>
            {article ? "Read Full Article" : "Explore Our Care Services"}
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
        {article?.publishedAt ? (
          <div className={styles.featureMeta}>
            {readingMinutes ? <span className={styles.featureMetaItem}><Clock3 aria-hidden="true" size={15} />{readingMinutes} min read</span> : null}
            <span className={styles.featureMetaItem}><CalendarDays aria-hidden="true" size={15} />
              <time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })}</time>
            </span>
          </div>
        ) : null}
      </div>
    </article>
  );
}
