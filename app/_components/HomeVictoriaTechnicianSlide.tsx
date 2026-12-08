"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./HomeVictoriaTechnicianSlide.module.css";

type Props = {
  activeIndex: number;
  totalProfiles: number;
  onPrevious: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  onOpenBio: () => void;
};

const ASSET_BASE = "/technicians/victoria-03/" as const;

const details = [
  {
    icon: "03_medical_kit.webp",
    alt: "Orange pet medical kit icon",
    text: (
      <>
        <strong>I’m Victoria!</strong> I have a passion for working with animals and have been fortunate to gain
        experience across many areas of veterinary medicine, including emergency hospitals, specialty surgery,
        general practice, shelter medicine, and high-volume spay and neuter facilities.
      </>
    ),
  },
  {
    icon: "03_heart_paw.webp",
    alt: "Teal heart and paw icon",
    text: (
      <>
        I love helping pets and their families through every stage of care and strive to make each visit as
        comfortable and positive as possible.
      </>
    ),
  },
  {
    icon: "03_mountain_trail.webp",
    alt: "Teal mountain trail icon",
    text: (
      <>
        Outside of work, I am most passionate about nature and enjoy spending time outdoors, traveling, and
        exploring new places.
      </>
    ),
  },
] as const;

function TechnicianPagination({
  activeIndex,
  totalProfiles,
  onPrevious,
  onNext,
  onGoTo,
}: Omit<Props, "onOpenBio">) {
  return (
    <nav className={styles.navigation} aria-label="Technician profiles">
      <button type="button" className={styles.previous} onClick={onPrevious} aria-label="Previous technician profile">
        <Image src={`${ASSET_BASE}03_previous_arrow.webp`} alt="" width={53} height={53} />
      </button>
      <div className={styles.navCenter}>
        <p className={styles.navHeading}>Technician Profiles</p>
        <div className={styles.dots} role="tablist" aria-label="Select technician profile">
          {Array.from({ length: totalProfiles }, (_, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show technician profile ${index + 1}`}
                className={`${styles.dot} ${active ? styles.dotActive : ""}`}
                onClick={() => onGoTo(index)}
              />
            );
          })}
        </div>
        <p className={styles.counter}>
          {String(activeIndex + 1).padStart(2, "0")} / {String(totalProfiles).padStart(2, "0")}
        </p>
      </div>
      <button type="button" className={styles.next} onClick={onNext} aria-label="Next technician profile">
        <Image src={`${ASSET_BASE}03_next_arrow.webp`} alt="" width={53} height={53} />
      </button>
    </nav>
  );
}

export default function HomeVictoriaTechnicianSlide(props: Props) {
  return (
    <section className={styles.stage} aria-label="Meet Victoria, veterinary technician">
      {/* Handset-only carousel cover. Desktop/tablet content below remains unchanged. */}
      <div className={styles.mobileCover}>
        <div className={styles.mobileCoverNavigation}>
          <TechnicianPagination {...props} />
        </div>
        <div className={styles.mobileCoverIntroduction}>
          <h2 className={styles.mobileCoverHeading}>
            <span>Experienced Care.</span>
            <span>Personal Attention.</span>
          </h2>
          <p className={styles.mobileCoverSupport}>
            Compassionate veterinary care in the <strong>comfort of your home.</strong>
          </p>
        </div>
        <Image
          src={`${ASSET_BASE}03_victoria_original_cutout.webp`}
          alt="Victoria outdoors on a hike"
          width={469}
          height={1082}
          sizes="(max-width: 360px) 65vw, (max-width: 639px) 74vw, 470px"
          quality={86}
          className={styles.mobileCoverPhoto}
        />
        <button
          type="button"
          className={styles.mobileCoverCard}
          onClick={props.onOpenBio}
          aria-label="View Victoria's full veterinary technician profile"
        >
          <Image src={`${ASSET_BASE}03_paw_badge.webp`} alt="" width={54} height={54} className={styles.mobileCoverPaw} />
          <span className={styles.mobileCoverCardText}>
            <strong>Victoria</strong>
            <span>Veterinary Technician</span>
            <span className={styles.mobileCoverLink}>View Full Profile <ArrowRight size={16} aria-hidden="true" /></span>
          </span>
          <span className={styles.mobileCoverArrow} aria-hidden="true"><ArrowRight size={24} strokeWidth={2.2} /></span>
        </button>
      </div>
      <div className={styles.mobileNav}>
        <TechnicianPagination {...props} />
      </div>

      <div className={styles.left}>
        <h2 className={styles.heading}>
          <span className={styles.teal}>Experienced</span>
          <span className={styles.teal}>Care.</span>
          <span className={styles.orange}>Personal</span>
          <span className={styles.orange}>Attention.</span>
        </h2>

        <button type="button" className={styles.nameplate} onClick={props.onOpenBio} aria-label="Read Victoria's full veterinary technician profile">
          <Image src={`${ASSET_BASE}03_paw_badge.webp`} alt="" width={56} height={56} className={styles.nameIcon} />
          <span className={styles.nameText}>
            <strong>Victoria</strong>
            <span>Veterinary Technician</span>
          </span>
        </button>

        <Image src={`${ASSET_BASE}03_paw_heart_divider.webp`} alt="" width={560} height={122} className={styles.decor} aria-hidden="true" />
      </div>

      <Image src={`${ASSET_BASE}03_victoria_red_rock_only.webp`} alt="" width={1600} height={528} className={styles.rock} aria-hidden="true" />
      <Image src={`${ASSET_BASE}03_victoria_original_cutout.webp`} alt="Victoria outdoors on a hike" width={469} height={1082} className={styles.person} priority />

      <div className={styles.right}>
        <div className={styles.desktopNav}>
          <TechnicianPagination {...props} />
        </div>

        <div className={styles.cards}>
          {details.map(({ icon, alt, text }, index) => (
            <div className={styles.card} key={icon}>
              <Image src={`${ASSET_BASE}${icon}`} alt={alt} width={83} height={83} className={styles.cardIcon} />
              <p className={styles.cardText}>{text}</p>
              {index < details.length - 1 ? <span className={styles.divider} aria-hidden="true" /> : null}
            </div>
          ))}
          <div className={`${styles.card} ${styles.quote}`}>
            <Image src={`${ASSET_BASE}03_award_medal.webp`} alt="" width={83} height={83} className={styles.cardIcon} />
            <blockquote>“I look forward to meeting you and your pets and being a part of their care.”</blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
