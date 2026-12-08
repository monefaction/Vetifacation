"use client";

import Image from "next/image";
import { ArrowLeft, ArrowDown } from "lucide-react";
import type { TeamProfile } from "./HomeTeamProfileSlider";
import styles from "./HomeLauraMobileProfile.module.css";
import victoriaStyles from "./HomeVictoriaMobileProfile.module.css";

const A = "/technicians/victoria-03/" as const;

const storyCards = [
  {
    icon: "03_medical_kit.webp",
    title: "Veterinary Experience",
    description: "Experience across emergency hospitals, specialty surgery, general practice, shelter medicine, and high-volume spay and neuter facilities.",
  },
  {
    icon: "03_heart_paw.webp",
    title: "Compassionate Care",
    description: "Dedicated to helping pets and their families through every stage of care, making each visit comfortable and positive.",
  },
  {
    icon: "03_mountain_trail.webp",
    title: "Nature & Adventure",
    description: "Enjoys nature, spending time outdoors, traveling, and exploring new places.",
  },
] as const;

export default function HomeVictoriaMobileProfile({
  profile,
  onClose,
}: {
  profile: TeamProfile;
  onClose: () => void;
}) {
  return (
    <article className={styles.page} aria-label="Victoria veterinary technician complete profile">
      <header className={styles.header}>
        <button type="button" onClick={onClose} aria-label="Back to team carousel" className={styles.back}>
          <ArrowLeft size={22} strokeWidth={2.2} />
        </button>
        <span className={styles.headerTitle}>Technician Profile</span>
        <span className={styles.headerSpacer} aria-hidden="true" />
      </header>

      <div className={`${styles.hero} ${victoriaStyles.hero}`}>
        <div className={`${styles.heroBackground} ${victoriaStyles.heroBackground}`} aria-hidden="true" />
        <Image
          src={`${A}03_victoria_original_cutout.webp`}
          alt="Victoria outdoors on a hike"
          fill
          quality={86}
          sizes="(max-width: 639px) 100vw, 520px"
          className={`${styles.heroPhoto} ${victoriaStyles.heroPhoto}`}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.identity}>
          <span className={styles.role}>
            <Image src={`${A}03_paw_badge.webp`} width={27} height={27} alt="" />
            Veterinary Technician
          </span>
          <h2 className={styles.name}>{profile.name}</h2>
        </div>

        <section className={styles.biography} aria-labelledby="victoria-mobile-about">
          <h3 id="victoria-mobile-about">About Victoria</h3>
          <div className={styles.underline} aria-hidden="true" />
          <div className={styles.paragraphs}>
            {profile.bio.map((paragraph, index) => (
              <p key={paragraph}>{index === 0
                ? <><strong>I’m Victoria!</strong>{paragraph.replace(/^(I’m|I'm) Victoria!/, "")}</>
                : paragraph}</p>
            ))}
          </div>
          <button
            type="button"
            className={styles.explore}
            onClick={() => document.getElementById("victoria-mobile-experience")?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              block: "start",
            })}
          >
            Explore experience & personal story <ArrowDown size={18} aria-hidden="true" />
          </button>
        </section>

        <section className={styles.experience} id="victoria-mobile-experience" aria-labelledby="victoria-mobile-experience-title">
          <h3 id="victoria-mobile-experience-title">Experience & Personal Story</h3>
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
            <Image src={`${A}03_award_medal.webp`} width={69} height={69} alt="" className={styles.quoteIcon} />
            <blockquote>“{profile.bio[3]}”</blockquote>
          </div>
        </section>
      </div>
      <div className={styles.bottomWave} aria-hidden="true" />
    </article>
  );
}
