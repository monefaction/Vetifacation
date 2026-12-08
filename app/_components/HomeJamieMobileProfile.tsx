"use client";

import Image from "next/image";
import { ArrowLeft, ArrowDown } from "lucide-react";
import type { TeamProfile } from "./HomeTeamProfileSlider";
import styles from "./HomeLauraMobileProfile.module.css";
import jamieStyles from "./HomeJamieMobileProfile.module.css";

const ASSETS = "/technicians/jamie/" as const;
const ICONS = `${ASSETS}icons/` as const;

const storyCards = [
  {
    icon: "03_icon_graduation_cap.webp",
    title: "Veterinary Education",
    description: "Graduated from the Veterinary Technology program at Lone Star College and has worked in veterinary medicine since 2016.",
  },
  {
    icon: "03_icon_heart_paw.webp",
    title: "Senior Pet Care",
    description: "A special place in her heart for senior pets: the older, crunchier, and more opinionated, the better!",
  },
  {
    icon: "03_icon_senior_home.webp",
    title: "At Home",
    description: "Peanut, her 17-year-old Chihuahua, keeps her on her toes. Jamie dreams of a geriatric Chihuahua farm where senior dogs are spoiled and loved.",
  },
] as const;

export default function HomeJamieMobileProfile({
  profile,
  onClose,
}: {
  profile: TeamProfile;
  onClose: () => void;
}) {
  return (
    <article className={styles.page} aria-label="Jamie licensed veterinary technician complete profile">
      <header className={styles.header}>
        <button type="button" className={styles.back} onClick={onClose} aria-label="Back to team carousel">
          <ArrowLeft size={22} strokeWidth={2.2} />
        </button>
        <span className={styles.headerTitle}>Technician Profile</span>
        <span className={styles.headerSpacer} aria-hidden="true" />
      </header>

      <div className={`${styles.hero} ${jamieStyles.hero}`}>
        <div className={`${styles.heroBackground} ${jamieStyles.heroBackground}`} aria-hidden="true" />
        <Image
          src={`${ASSETS}03_jamie_cutout.webp`}
          alt="Jamie holding Peanut, her Chihuahua"
          fill
          quality={85}
          sizes="(max-width: 639px) 100vw, 520px"
          className={`${styles.heroPhoto} ${jamieStyles.heroPhoto}`}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.identity}>
          <span className={`${styles.role} ${jamieStyles.role}`}>
            <Image src={`${ICONS}03_icon_paw_badge.webp`} alt="" width={27} height={27} />
            Licensed Veterinary Technician
          </span>
          <h2 className={styles.name}>{profile.name}</h2>
        </div>

        <section className={styles.biography} aria-labelledby="jamie-mobile-about">
          <h3 id="jamie-mobile-about">About Jamie</h3>
          <div className={styles.underline} aria-hidden="true" />
          <div className={styles.paragraphs}>
            {profile.bio.map((paragraph, index) => (
              <p key={paragraph}>{index === 0 ? <><strong>I’m Jamie!</strong> {paragraph}</> : paragraph}</p>
            ))}
          </div>
          <button
            type="button"
            className={styles.explore}
            onClick={() => document.getElementById("jamie-mobile-experience")?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              block: "start",
            })}
          >
            Explore experience &amp; personal story <ArrowDown size={18} aria-hidden="true" />
          </button>
        </section>

        <section className={styles.experience} id="jamie-mobile-experience" aria-labelledby="jamie-mobile-experience-heading">
          <h3 id="jamie-mobile-experience-heading">Experience &amp; Personal Story</h3>
          <div className={styles.cards}>
            {storyCards.map((card) => (
              <div className={styles.card} key={card.title}>
                <span className={styles.iconShell}>
                  <Image src={`${ICONS}${card.icon}`} alt="" width={66} height={66} />
                </span>
                <div className={styles.cardCopy}>
                  <h4>{card.title}</h4>
                  <p>{card.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.quote}>
            <Image src={`${ICONS}03_icon_award.webp`} alt="" width={69} height={69} className={styles.quoteIcon} />
            <blockquote>“Senior pets will always have a special place in my heart!”</blockquote>
          </div>
        </section>
      </div>
      <div className={styles.bottomWave} aria-hidden="true" />
    </article>
  );
}
