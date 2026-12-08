"use client";

import Image from "next/image";
import { ArrowLeft, ArrowDown } from "lucide-react";
import type { TeamProfile } from "./HomeTeamProfileSlider";
import styles from "./HomeLauraMobileProfile.module.css";
import samStyles from "./HomeSamMobileProfile.module.css";

const A = "/technicians/sam/" as const;

const experienceCards = [
  {
    icon: "04_icon_calendar.webp",
    title: "Veterinary Experience",
    description: "Since 2017: general practice, veterinary hospice, pet aquamation, and emergency medicine.",
  },
  {
    icon: "04_icon_heart_paw.webp",
    title: "Support for Pets & Families",
    description: "Four years in general practice and four years in hospice and pet aquamation, providing comfort during difficult moments.",
  },
  {
    icon: "04_icon_medical_case.webp",
    title: "Emergency Care",
    description: "Currently works in emergency veterinary medicine, taking on challenges and providing care when it is needed most.",
  },
  {
    icon: "04_icon_hands_heart.webp",
    title: "My Goal",
    description: "To keep making a difference for animals and their people, with compassion, dedication, and a willingness to help.",
  },
] as const;

export default function HomeSamMobileProfile({
  profile,
  onClose,
}: {
  profile: TeamProfile;
  onClose: () => void;
}) {
  return (
    <article className={styles.page} aria-label="Sam certified veterinary assistant complete profile">
      <header className={styles.header}>
        <button type="button" onClick={onClose} aria-label="Back to team carousel" className={styles.back}>
          <ArrowLeft size={22} strokeWidth={2.2} />
        </button>
        <span className={styles.headerTitle}>Technician Profile</span>
        <span className={styles.headerSpacer} aria-hidden="true" />
      </header>

      <div className={`${styles.hero} ${samStyles.hero}`}>
        <div className={`${styles.heroBackground} ${samStyles.heroBackground}`} aria-hidden="true" />
        <Image
          src={`${A}04_sam_softedge_cutout.webp`}
          alt="Sam kissing a small dog in her arms"
          fill
          sizes="(max-width: 639px) 100vw, 520px"
          quality={85}
          className={`${styles.heroPhoto} ${samStyles.heroPhoto}`}
        />
      </div>

      <div className={styles.content}>
        <div className={styles.identity}>
          <span className={`${styles.role} ${samStyles.role}`}>
            <Image src={`${A}04_icon_paw_badge.webp`} width={27} height={27} alt="" />
            Certified Veterinary Assistant
          </span>
          <h2 className={styles.name}>{profile.name}</h2>
        </div>

        <section className={styles.biography} aria-labelledby="sam-mobile-about">
          <h3 id="sam-mobile-about">About Sam</h3>
          <div className={styles.underline} aria-hidden="true" />
          <div className={styles.paragraphs}>
            {profile.bio.map((paragraph, index) => (
              <p key={paragraph}>
                {index === 0 ? <><strong>I’m Sam!</strong> {paragraph}</> : paragraph}
              </p>
            ))}
          </div>
          <button
            type="button"
            className={styles.explore}
            onClick={() => document.getElementById("sam-mobile-experience")?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              block: "start",
            })}
          >
            Explore experience & personal story <ArrowDown size={18} aria-hidden="true" />
          </button>
        </section>

        <section className={styles.experience} id="sam-mobile-experience" aria-labelledby="sam-mobile-experience-heading">
          <h3 id="sam-mobile-experience-heading">Experience & Personal Story</h3>
          <div className={styles.cards}>
            {experienceCards.map((card) => (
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
            <Image src={`${A}04_icon_award.webp`} width={69} height={69} alt="" className={styles.quoteIcon} />
            <blockquote>“Caring for pets and supporting their families is a privilege I am truly grateful for.”</blockquote>
          </div>
        </section>
      </div>
      <div className={styles.bottomWave} aria-hidden="true" />
    </article>
  );
}
