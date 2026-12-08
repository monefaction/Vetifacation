"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./HomeSamTechnicianSlide.module.css";

type Props = {
  activeIndex: number;
  totalProfiles: number;
  onPrevious: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  onOpenBio: () => void;
};

const ASSET_BASE = "/technicians/sam/" as const;

const experience = [
  {
    icon: "04_icon_calendar.webp",
    text: (
      <>
        I am a <strong>Certified Veterinary Assistant</strong> with a passion for animal care and over nine
        years of experience in the veterinary field. Since beginning my career in 2017, I have gained valuable
        experience in general practice, veterinary hospice, pet aquamation, and emergency medicine.
      </>
    ),
  },
  {
    icon: "04_icon_heart_paw.webp",
    text: (
      <>
        I spent four years in general practice, followed by four rewarding years in veterinary hospice and
        pet aquamation. These experiences showed me just how meaningful this profession can be. Being able to
        support pets and their families during some of the most difficult moments of their lives has been one
        of the most fulfilling parts of my career. Knowing I could provide comfort, compassion, and guidance
        during those times has made a lasting impact on me.
      </>
    ),
  },
  {
    icon: "04_icon_medical_case.webp",
    text: (
      <>
        I currently work in emergency veterinary medicine, where I enjoy taking on new challenges and
        providing care when it is needed most.
      </>
    ),
  },
  {
    icon: "04_icon_hands_heart.webp",
    text: (
      <>
        My goal is to continue making a difference in the lives of animals and the people who love them,
        always leading with compassion, dedication, and a willingness to help wherever I am needed.
      </>
    ),
  },
] as const;

function Navigation({
  activeIndex,
  totalProfiles,
  onPrevious,
  onNext,
  onGoTo,
}: Omit<Props, "onOpenBio">) {
  return (
    <nav className={styles.navigation} aria-label="Team profiles carousel navigation">
      <button className={styles.arrow} type="button" aria-label="Previous team profile" onClick={onPrevious}>
        <Image src={`${ASSET_BASE}04_icon_arrow_previous.webp`} alt="" width={48} height={48} />
      </button>
      <div className={styles.navigationCenter}>
        <p className={styles.navigationTitle}>Technician Profiles</p>
        <div className={styles.dots} role="group" aria-label="Select a team profile">
          {Array.from({ length: totalProfiles }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-current={index === activeIndex ? "step" : undefined}
              aria-label={`Show profile ${index + 1} of ${totalProfiles}`}
              className={`${styles.dot} ${index === activeIndex ? styles.dotActive : ""}`}
              onClick={() => onGoTo(index)}
            />
          ))}
        </div>
        <p className={styles.counter}>
          {String(activeIndex + 1).padStart(2, "0")} / {String(totalProfiles).padStart(2, "0")}
        </p>
      </div>
      <button className={styles.arrow} type="button" aria-label="Next team profile" onClick={onNext}>
        <Image src={`${ASSET_BASE}04_icon_arrow_next.webp`} alt="" width={48} height={48} />
      </button>
    </nav>
  );
}

export default function HomeSamTechnicianSlide(props: Props) {
  return (
    <section className={styles.slide} aria-label="Meet Sam, certified veterinary assistant">
      {/* Dedicated phone cover. The existing desktop and tablet layouts below are preserved. */}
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
        <div className={styles.phonePortraitWindow}>
          <Image
            src={`${ASSET_BASE}04_sam_softedge_cutout.webp`}
            alt="Sam kissing a small dog she holds in her arms"
            width={1024}
            height={1453}
            sizes="(max-width: 639px) 100vw, 390px"
            quality={85}
            className={styles.phoneCoverPortrait}
          />
        </div>
        <button
          className={styles.phoneCoverCard}
          type="button"
          onClick={props.onOpenBio}
          aria-label="View Sam's full certified veterinary assistant profile"
        >
          <Image src={`${ASSET_BASE}04_icon_paw_badge.webp`} alt="" width={54} height={54} className={styles.phoneCoverPaw} />
          <span className={styles.phoneCoverCardText}>
            <strong>Sam</strong>
            <span>Certified Veterinary Assistant</span>
            <span className={styles.phoneCoverLink}>View Full Profile <ArrowRight size={16} aria-hidden="true" /></span>
          </span>
          <span className={styles.phoneCoverArrow} aria-hidden="true"><ArrowRight size={23} strokeWidth={2.2} /></span>
        </button>
      </div>
      <div className={styles.mobileNav}>
        <Navigation {...props} />
      </div>

      <div className={styles.left}>
        <h2 className={styles.heading}>
          <span>Experienced</span>
          <span>Care.</span>
          <em>Personal</em>
          <em>Attention.</em>
        </h2>

        <div className={styles.portrait}>
          <Image
            src={`${ASSET_BASE}04_sam_softedge_cutout.webp`}
            alt="Sam holding and kissing a small dog"
            fill
            sizes="(max-width: 639px) 90vw, (max-width: 1023px) 70vw, (max-width: 1279px) 55vw, 660px"
            quality={85}
            className={styles.portraitImage}
          />
        </div>

        <button
          className={styles.nameplate}
          type="button"
          aria-label="Read Sam's complete certified veterinary assistant biography"
          onClick={props.onOpenBio}
        >
          <Image src={`${ASSET_BASE}04_icon_paw_badge.webp`} alt="" width={58} height={58} className={styles.nameIcon} />
          <span className={styles.nameText}>
            <strong>Sam</strong>
            <span>Certified Veterinary Assistant</span>
          </span>
        </button>
        <Image
          src={`${ASSET_BASE}04_decor_paw_heart_line.webp`}
          alt=""
          width={290}
          height={85}
          aria-hidden="true"
          className={styles.decor}
        />
      </div>

      <div className={styles.right}>
        <div className={styles.desktopNav}>
          <Navigation {...props} />
        </div>
        <div className={styles.cards}>
          {experience.map(({ icon, text }) => (
            <div className={styles.card} key={icon}>
              <Image src={`${ASSET_BASE}${icon}`} width={70} height={70} className={styles.cardIcon} alt="" />
              <p>{text}</p>
            </div>
          ))}
          <div className={`${styles.card} ${styles.quote}`}>
            <Image src={`${ASSET_BASE}04_icon_award.webp`} width={70} height={70} className={styles.cardIcon} alt="" />
            <blockquote>“Caring for pets and supporting their families is a privilege I am truly grateful for.”</blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
