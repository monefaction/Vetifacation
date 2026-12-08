"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./HomeJamieTechnicianSlide.module.css";

type Props = {
  activeIndex: number;
  totalProfiles: number;
  onPrevious: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  onOpenBio: () => void;
};

const ASSET_BASE = "/technicians/jamie/" as const;
const ICONS = `${ASSET_BASE}icons/` as const;

const highlights = [
  {
    icon: "03_icon_graduation_cap.webp",
    text: (
      <>
        I&apos;m a <strong>Licensed Veterinary Technician</strong> who has been working in veterinary medicine
        since 2016. I graduated from the Veterinary Technology program at Lone Star College and have experience
        in general practice, specialty surgery, and emergency medicine.
      </>
    ),
  },
  {
    icon: "03_icon_heart_paw.webp",
    text: (
      <>
        Throughout my career, I&apos;ve developed a special place in my heart for senior pets.
        The older, crunchier, and more opinionated, the better!
      </>
    ),
  },
  {
    icon: "03_icon_senior_home.webp",
    text: (
      <>
        At home, I&apos;m owned by Peanut, my 17-year-old Chihuahua, who keeps me on my toes.
        My ultimate dream is to one day have a geriatric Chihuahua farm where all the little old souls
        can live out their golden years being spoiled and loved.
      </>
    ),
  },
] as const;

function Navigation({ activeIndex, totalProfiles, onPrevious, onNext, onGoTo }: Omit<Props, "onOpenBio">) {
  return (
    <nav className={styles.navigation} aria-label="Team profile carousel navigation">
      <button type="button" className={styles.arrow} onClick={onPrevious} aria-label="Previous team profile">
        <Image src={`${ICONS}03_icon_arrow_previous.webp`} alt="" width={52} height={52} />
      </button>
      <div className={styles.navCenter}>
        <p className={styles.navTitle}>Technician Profiles</p>
        <div className={styles.dots} role="group" aria-label="Select a team profile">
          {Array.from({ length: totalProfiles }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-current={index === activeIndex ? "step" : undefined}
              aria-label={`Show profile ${index + 1} of ${totalProfiles}`}
              onClick={() => onGoTo(index)}
              className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
            />
          ))}
        </div>
        <p className={styles.counter}>
          {String(activeIndex + 1).padStart(2, "0")} / {String(totalProfiles).padStart(2, "0")}
        </p>
      </div>
      <button type="button" className={styles.arrow} onClick={onNext} aria-label="Next team profile">
        <Image src={`${ICONS}03_icon_arrow_next.webp`} alt="" width={52} height={52} />
      </button>
    </nav>
  );
}

export default function HomeJamieTechnicianSlide(props: Props) {
  return (
    <section className={styles.slide} aria-label="Jamie, licensed veterinary technician">
      {/* Phone-only cover: the existing tablet and desktop presentation below is unchanged. */}
      <div className={styles.phoneCover}>
        <div className={styles.phoneCoverNavigation}>
          <Navigation {...props} />
        </div>
        <div className={styles.phoneCoverIntroduction}>
          <h2 className={styles.phoneCoverHeading}>
            <span>Experienced Care.</span>
            <em>Personal Attention.</em>
          </h2>
          <span className={styles.phoneHeadingSwoosh} aria-hidden="true" />
          <p className={styles.phoneCoverSupport}>
            Compassionate veterinary care in the <strong>comfort of your home.</strong>
          </p>
        </div>
        <Image
          src={`${ASSET_BASE}03_jamie_cutout.webp`}
          alt="Jamie holding Peanut, her Chihuahua"
          width={1448}
          height={1076}
          sizes="(max-width: 639px) 100vw, 620px"
          quality={86}
          className={styles.phoneCoverPortrait}
        />
        <button
          type="button"
          className={styles.phoneCoverCard}
          onClick={props.onOpenBio}
          aria-label="View Jamie's full licensed veterinary technician profile"
        >
          <Image src={`${ICONS}03_icon_paw_badge.webp`} alt="" width={54} height={54} className={styles.phoneCoverPaw} />
          <span className={styles.phoneCoverCardText}>
            <strong>Jamie</strong>
            <span>Licensed Veterinary Technician</span>
            <span className={styles.phoneCoverLink}>View Full Profile <ArrowRight size={16} aria-hidden="true" /></span>
          </span>
          <span className={styles.phoneCoverArrow} aria-hidden="true"><ArrowRight size={23} strokeWidth={2.2} /></span>
        </button>
      </div>
      <div className={styles.mobileNav}>
        <Navigation {...props} />
      </div>

      <div className={styles.left}>
        <h2 className={styles.headline}>
          <span>Experienced</span>
          <span>Care.</span>
          <em>Personal</em>
          <em>Attention.</em>
        </h2>

        <div className={styles.portrait}>
          <Image
            src={`${ASSET_BASE}03_jamie_cutout.webp`}
            alt="Jamie holding a small dog"
            fill
            quality={85}
            sizes="(max-width: 639px) 95vw, (max-width: 1023px) 76vw, (max-width: 1279px) 51vw, 670px"
            className={styles.portraitImage}
          />
        </div>

        <button className={styles.nameplate} type="button" onClick={props.onOpenBio} aria-label="Read Jamie's complete licensed veterinary technician biography">
          <Image src={`${ICONS}03_icon_paw_badge.webp`} alt="" width={58} height={58} className={styles.nameIcon} />
          <span className={styles.nameContent}>
            <strong>Jamie</strong>
            <span>Licensed Veterinary Technician</span>
          </span>
        </button>
        <Image
          src={`${ICONS}03_decor_paw_heart_line.webp`}
          alt=""
          aria-hidden="true"
          width={290}
          height={82}
          className={styles.pawDecor}
        />
      </div>

      <div className={styles.right}>
        <div className={styles.desktopNav}>
          <Navigation {...props} />
        </div>
        <div className={styles.cards}>
          {highlights.map(({ icon, text }) => (
            <div className={styles.card} key={icon}>
              <Image className={styles.cardIcon} src={`${ICONS}${icon}`} alt="" width={78} height={78} />
              <p>{text}</p>
            </div>
          ))}
          <div className={`${styles.card} ${styles.quote}`}>
            <Image className={styles.cardIcon} src={`${ICONS}03_icon_award.webp`} alt="" width={78} height={78} />
            <blockquote>Senior pets will always have a special place in my heart!</blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
