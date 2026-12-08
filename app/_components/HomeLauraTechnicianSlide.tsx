"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./HomeLauraTechnicianSlide.module.css";

const ASSET_BASE = "/technicians/";

const details = [
  {
    icon: "01_icon_calendar.webp",
    alt: "",
    text: (
      <>
        <strong>Since 2018,</strong> I have had the privilege of working in veterinary medicine across a variety of settings, including general practice, shelter medicine, low-cost clinics such as The Greater Good, and emergency medicine.
      </>
    ),
  },
  {
    icon: "01_icon_paw_heart.webp",
    alt: "",
    text: (
      <>
        Throughout my career, I have found great fulfillment in helping animals and supporting the people who love and care for them. Being able to make a difference in the lives of pets and their owners is something I am truly grateful for. I couldn’t imagine a more rewarding career.
      </>
    ),
  },
  {
    icon: "01_icon_open_book.webp",
    alt: "",
    text: (
      <>
        Outside of work, I enjoy reading, staying active, and continuing to expand my knowledge and grow both personally and professionally. I believe there is always something new to learn, and I feel fortunate to be part of a field that allows me to do that every day.
      </>
    ),
  },
];

type Props = {
  activeIndex: number;
  totalProfiles: number;
  onPrevious: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  onOpenBio: () => void;
};

function TechnicianPagination({ activeIndex, totalProfiles, onPrevious, onNext, onGoTo }: Omit<Props, "onOpenBio">) {
  return (
    <nav className={styles.navigation} aria-label="Team profile carousel navigation">
      <button className={styles.previous} type="button" onClick={onPrevious} aria-label="Previous team profile">
        <ArrowLeft size={22} aria-hidden="true" />
      </button>
      <div className={styles.navCenter}>
        <p className={styles.navHeading}>Technician Profiles</p>
        <div className={styles.dots} aria-label="Choose a team profile">
          {Array.from({ length: totalProfiles }, (_, index) => (
            <button
              type="button"
              key={index}
              className={`${styles.dot} ${activeIndex === index ? styles.dotActive : ""}`}
              onClick={() => onGoTo(index)}
              aria-label={`Show team profile ${index + 1} of ${totalProfiles}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>
        <p className={styles.counter} aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} / {String(totalProfiles).padStart(2, "0")}
        </p>
      </div>
      <button className={styles.next} type="button" onClick={onNext} aria-label="Next team profile">
        <ArrowRight size={22} aria-hidden="true" />
      </button>
    </nav>
  );
}

export default function HomeLauraTechnicianSlide(props: Props) {
  return (
    <section className={styles.frame} aria-label="Meet Laura, veterinary technician">
      <div className={styles.left}>
        <div className={styles.mobileNav}>
          <TechnicianPagination {...props} />
        </div>
        <div className={styles.mobileIntro}>
          <p className={styles.mobileEyebrow}>Our Veterinary Team</p>
          <h2 className={styles.mobileHeading}>
            <span>Experienced Care.</span>
            <span>Personal Attention.</span>
          </h2>
          <p className={styles.mobileSupport}>
            Compassionate veterinary care in the comfort of your home.
          </p>
        </div>
        <h2 className={styles.heading}>
          <span>Experienced<br />Care.</span>
          <span className={styles.orange}>Personal<br />Attention.</span>
        </h2>
        <div className={styles.photoWrap}>
          <Image
            src={`${ASSET_BASE}01_technician_photo_3_dogs.webp`}
            alt="Laura, a veterinary technician, seated with three dogs"
            fill
            quality={85}
            sizes="(max-width: 639px) 85vw, (max-width: 1023px) 72vw, (max-width: 1279px) 48vw, 560px"
            className={styles.photo}
          />
        </div>
        <button type="button" className={styles.nameplate} onClick={props.onOpenBio} aria-label="Read Laura's full veterinary technician profile">
          <Image src={`${ASSET_BASE}01_icon_paw_badge.webp`} alt="" width={56} height={56} className={styles.nameIcon} />
          <span className={styles.nameText}>
            <strong>Laura</strong>
            <span>Veterinary Technician</span>
          </span>
          <span className={styles.mobileCta} aria-hidden="true">
            <ArrowRight size={24} strokeWidth={2.2} />
          </span>
        </button>
        <Image src={`${ASSET_BASE}01_decor_paw_heart_line.webp`} alt="" width={240} height={91} className={styles.decor} aria-hidden="true" />
      </div>

      <div className={styles.right}>
        <div className={styles.desktopNav}>
          <TechnicianPagination {...props} />
        </div>
        <div className={styles.factList}>
          {details.map(({ icon, alt, text }, index) => (
            <div className={styles.fact} key={icon}>
              <Image src={`${ASSET_BASE}${icon}`} alt={alt} width={82} height={82} className={styles.factIcon} />
              <p className={styles.factText}>{text}</p>
              {index < details.length - 1 ? <span className={styles.factDivider} aria-hidden="true" /> : null}
            </div>
          ))}
          <div className={styles.quote}>
            <Image src={`${ASSET_BASE}01_icon_award.webp`} alt="" width={76} height={76} className={styles.quoteIcon} />
            <blockquote>I am grateful for the opportunity to continue doing what I love and making a difference, one patient at a time.</blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
