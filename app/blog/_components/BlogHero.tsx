import Image from "next/image";
import BlogSearch from "./BlogSearch";
import type { BlogSort } from "@/lib/blog/listing";
import styles from "./BlogHero.module.css";

const heroArt = "/images/blog/hero/";

/** Blog-only editorial hero. Does not change the site's shared header, footer or search behavior. */
export default function BlogHero({ query, category, sort }: { query: string; category: string; sort: BlogSort }) {
  return (
    <section className={styles.hero} aria-labelledby="journal-heading">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Vetifaction Blogs</p>
          <h1 id="journal-heading" className={styles.heading}>
            Trusted Guidance<br className={styles.desktopBreak} /> for Every Step of Your Pet’s Journey
          </h1>
          <p className={styles.description}>
            Helpful advice, compassionate support, and expert guidance on pet health, quality of life, and in-home veterinary care.
          </p>
          <BlogSearch query={query} category={category} sort={sort} variant="hero" />
        </div>

        <div className={styles.art}>
          <Image
            src={`${heroArt}07_abstract_sage_peach_swoosh.webp`}
            alt=""
            width={577}
            height={314}
            className={`${styles.decoration} ${styles.softBackdrop}`}
            aria-hidden="true"
          />
          <Image
            src={`${heroArt}06_abstract_sage_peach_leaves.webp`}
            alt=""
            width={467}
            height={329}
            className={`${styles.decoration} ${styles.sageBackdrop}`}
            aria-hidden="true"
          />
          <Image
            src={`${heroArt}08_branch_green.webp`}
            alt=""
            width={269}
            height={353}
            className={`${styles.decoration} ${styles.branchLeft}`}
            aria-hidden="true"
          />
          <Image
            src={`${heroArt}09_branch_sage.webp`}
            alt=""
            width={169}
            height={306}
            className={`${styles.decoration} ${styles.branchRight}`}
            aria-hidden="true"
          />
          <Image
            src={`${heroArt}01_dog_white_samoyed.webp`}
            alt="Happy white fluffy dog resting with its front paws forward"
            width={582}
            height={530}
            className={`${styles.dog} ${styles.whiteDog}`}
            priority
            sizes="(max-width: 640px) 62vw, (max-width: 1100px) 340px, 520px"
          />
          <Image
            src={`${heroArt}02_dog_golden_longhaired.webp`}
            alt="Golden long-haired dog resting comfortably"
            width={576}
            height={529}
            className={`${styles.dog} ${styles.goldenDog}`}
            priority
            sizes="(max-width: 640px) 68vw, (max-width: 1100px) 400px, 570px"
          />
          <div className={styles.quote}>
            <Image
              src={`${heroArt}03_quote_handwritten.webp`}
              alt="Knowledge for happier, healthier tomorrows."
              width={402}
              height={280}
              sizes="(max-width: 640px) 142px, 235px"
              className={styles.quoteImage}
            />
            <Image
              src={`${heroArt}05_heart_line_icon.webp`}
              alt=""
              width={189}
              height={210}
              className={styles.quoteHeart}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
