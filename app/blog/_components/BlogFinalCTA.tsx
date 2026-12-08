import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Heart, Phone, PawPrint } from "lucide-react";
import { bookingConfig } from "@/config/booking";
import styles from "./BlogFinalCTA.module.css";

/** Scoped promotional close for the blog. Booking continues to use the canonical Digitail URL. */
export default function BlogFinalCTA() {
  return (
    <section aria-labelledby="journal-help-heading" className={styles.outer}>
      <div className={styles.banner}>
        <div className={styles.pets} aria-hidden="true">
          <Image
            src="/images/in-home-diagnostics/hero/in-home-diagnostics-cta-french-bulldog-cat.webp"
            alt=""
            fill
            sizes="(max-width: 700px) 70vw, 440px"
            className={styles.petsImage}
          />
        </div>
        <span className={styles.leavesLeft} aria-hidden="true">✦</span>
        <Heart className={styles.heart} aria-hidden="true" strokeWidth={1.1} />
        <div className={styles.content}>
          <h2 id="journal-help-heading">Compassionate In-Home<br />Care for Every Stage of Life.</h2>
          <p>Explore more resources or speak with our team for personalized guidance.</p>
          <div className={styles.actions}>
            <Link href="/blog#journal-resources-heading" className={styles.primary}>
              <PawPrint size={18} aria-hidden="true" /> Explore Our Services <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={styles.secondary}>
              <Phone size={17} aria-hidden="true" /> Contact Vetifaction
            </Link>
          </div>
          <a className={styles.bookingLink} href={bookingConfig.url}>Request In-Home Care <ArrowRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
