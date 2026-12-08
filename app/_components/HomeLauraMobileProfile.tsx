"use client";

import Image from "next/image";
import { ArrowLeft, ArrowDown } from "lucide-react";
import type { TeamProfile } from "./HomeTeamProfileSlider";
import styles from "./HomeLauraMobileProfile.module.css";

const A = "/technicians/";

const storyCards = [
  {
    icon: "01_icon_calendar.webp",
    title: "Since 2018",
    description:
      "Experience in general practice, shelter medicine, low-cost clinics, and emergency veterinary care.",
  },
  {
    icon: "01_icon_paw_heart.webp",
    title: "Compassionate Care",
    description: "Dedicated to helping animals and supporting the families who love them.",
  },
  {
    icon: "01_icon_open_book.webp",
    title: "Lifelong Learning",
    description:
      "Enjoys reading, staying active, and continuing to grow personally and professionally.",
  },
] as const;

export default function HomeLauraMobileProfile({
  profile,
  onClose,
}: {
  profile: TeamProfile;
  onClose: () => void;
}) {
  return (
    <article className={styles.page} aria-label="Laura veterinary technician complete profile">
      <header className={styles.header}>
        <button type="button" onClick={onClose} aria-label="Back to team carousel" className={styles.back}>
          <ArrowLeft size={22} strokeWidth={2.2} />
        </button>
        <span className={styles.headerTitle}>Technician Profile</span>
        <span className={styles.headerSpacer} aria-hidden="true" />
      </header>

      <div className={styles.hero}>
        <div className={styles.heroBackground} aria-hidden="true" />
        <Image
          src={`${A}01_technician_photo_3_dogs.webp`}
          alt="Laura seated with three dogs"
          fill
          quality={85}
          sizes="(max-width: 639px) 92vw, 520px"
          className={styles.heroPhoto}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.identity}>
          <span className={styles.role}>
            <Image src={`${A}01_icon_paw_badge.webp`} width={27} height={27} alt="" />
            Veterinary Technician
          </span>
          <h2 className={styles.name}>{profile.name}</h2>
        </div>

        <section className={styles.biography} aria-labelledby="laura-mobile-about">
          <h3 id="laura-mobile-about">About Our Veterinary Technician</h3>
          <div className={styles.underline} aria-hidden="true" />
          <div className={styles.paragraphs}>
            {profile.bio.slice(0, 3).map((paragraph, index) => (
              <p key={paragraph}>{index === 0 ? <><strong>Since 2018,</strong>{paragraph.replace(/^Since 2018,/, "")}</> : paragraph}</p>
            ))}
          </div>
          <button
            type="button"
            className={styles.explore}
            onClick={() => document.getElementById("laura-mobile-experience")?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              block: "start",
            })}
          >
            Explore experience & personal story <ArrowDown size={18} aria-hidden="true" />
          </button>
        </section>

        <section className={styles.experience} id="laura-mobile-experience" aria-labelledby="laura-mobile-experience-title">
          <h3 id="laura-mobile-experience-title">Experience & Personal Story</h3>
          <div className={styles.cards}>
            {storyCards.map((card) => (
              <div className={styles.card} key={card.title}>
                <span className={styles.iconShell}>
                  <Image src={`${A}${card.icon}`} alt="" width={66} height={66} />
                </span>
                <div className={styles.cardCopy}>
                  <h4>{card.title}</h4>
                  <p>{card.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.quote}>
            <Image src={`${A}01_icon_award.webp`} width={69} height={69} alt="" className={styles.quoteIcon} />
            <blockquote>“{profile.bio[3]}”</blockquote>
          </div>
        </section>
      </div>
      <div className={styles.bottomWave} aria-hidden="true" />
    </article>
  );
}
