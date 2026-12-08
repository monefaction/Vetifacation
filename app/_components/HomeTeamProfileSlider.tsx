"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import HomeLauraTechnicianSlide from "./HomeLauraTechnicianSlide";
import HomeVictoriaTechnicianSlide from "./HomeVictoriaTechnicianSlide";
import HomeJamieTechnicianSlide from "./HomeJamieTechnicianSlide";
import HomeSamTechnicianSlide from "./HomeSamTechnicianSlide";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  HeartPulse,
  Home,
  PawPrint,
  Stethoscope,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { doctor } from "@/data/doctor";

const DOCTOR_IMAGE = doctor.image;
const LAURA_BACKGROUND = "/technicians/01_clean_background_desktop.webp" as const;
const JAMIE_BACKGROUND = "/technicians/jamie/03_jamie_background_desktop.webp" as const;
const SAM_BACKGROUND = "/technicians/sam/04_sam_background_desktop.webp" as const;

const HomeTeamBioDialog = lazy(() => import("./HomeTeamBioDialog"));

const PROFILE_BACKGROUNDS = [
  "/images/home/team-profile-backgrounds/team-profile-bg-05-gold.webp",
  "/images/home/team-profile-backgrounds/team-profile-bg-01-teal.webp",
  "/images/home/team-profile-backgrounds/team-profile-bg-03-blue.webp",
  "/images/home/team-profile-backgrounds/team-profile-bg-02-sage.webp",
  "/images/home/team-profile-backgrounds/team-profile-bg-04-orange.webp",
] as const;

export type Highlight = {
  value: string;
  label: string;
  detail: string;
  icon: typeof Award;
};

export type TeamProfile = {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  background: (typeof PROFILE_BACKGROUNDS)[number] | typeof LAURA_BACKGROUND | typeof JAMIE_BACKGROUND | typeof SAM_BACKGROUND;
  cardLabel: string;
  meetLabel: string;
  bioTitle: string;
  bioDescription: string;
  bio: string[];
  highlights: Highlight[];
  isDemo?: boolean;
};

const teamProfiles: TeamProfile[] = [
  {
    id: "obaid-ullah",
    name: doctor.name,
    role: "Veterinarian • Emergency & Critical Care Experience",
    image: DOCTOR_IMAGE,
    imageAlt: "Dr. Obaid Ullah holding a cat",
    background: PROFILE_BACKGROUNDS[0],
    cardLabel: "Featured Veterinarian",
    meetLabel: "Meet Dr. Obaid Ullah",
    bioTitle: "About Dr. Obaid Ullah",
    bioDescription: "Short biography and clinical experience for Dr. Obaid Ullah.",
    bio: [
      "Dr. Obaid Ullah brings more than a decade of experience in emergency and critical care medicine, including extensive experience caring for pets with advanced and complex medical conditions.",
      "His clinical background also includes significant experience with senior pets, chronically ill patients, wellness care, hospice, palliative care, quality-of-life discussions, and compassionate end-of-life care.",
      "Through Vetifaction, he brings that experience into the home, creating a calmer, more personal environment for pets and their families.",
    ],
    highlights: [
      {
        value: "10+",
        label: "Years of Experience",
        detail: "More than a decade in emergency and critical care medicine.",
        icon: Award,
      },
      {
        value: "Emergency & Critical Care",
        label: "Complex Patient Experience",
        detail: "Experience caring for advanced and medically complex patients.",
        icon: HeartPulse,
      },
      {
        value: "Senior & Chronic Care",
        label: "Thoughtful Support",
        detail: "Care for aging pets and pets living with chronic illness.",
        icon: PawPrint,
      },
      {
        value: "In-Home Visits",
        label: "Comfort-Focused Care",
        detail: "A calmer, more personal environment for pets and families.",
        icon: Home,
      },
    ],
  },
  {
    id: "laura",
    name: "Laura",
    role: "Veterinary Technician",
    image: "/technicians/01_technician_photo_3_dogs.webp",
    imageAlt: "Laura, a veterinary technician, seated with three dogs",
    background: LAURA_BACKGROUND,
    cardLabel: "Veterinary Technician",
    meetLabel: "Meet Laura",
    bioTitle: "Meet Laura",
    bioDescription: "Veterinary technician with experience in general practice, shelter medicine, and emergency care.",
    bio: [
      "Since 2018, I have had the privilege of working in veterinary medicine across a variety of settings, including general practice, shelter medicine, low-cost clinics such as The Greater Good, and emergency medicine.",
      "Throughout my career, I have found great fulfillment in helping animals and supporting the people who love and care for them. Being able to make a difference in the lives of pets and their owners is something I am truly grateful for. I couldn’t imagine a more rewarding career.",
      "Outside of work, I enjoy reading, staying active, and continuing to expand my knowledge and grow both personally and professionally. I believe there is always something new to learn, and I feel fortunate to be part of a field that allows me to do that every day.",
      "I am grateful for the opportunity to continue doing what I love and making a difference, one patient at a time.",
    ],
    highlights: [
      { value: "Since 2018", label: "Veterinary Experience", detail: "General practice, shelter medicine, low-cost clinics, and emergency medicine.", icon: Award },
      { value: "Compassionate Care", label: "Helping Pets & Families", detail: "Supporting the animals and people who love them.", icon: HeartPulse },
      { value: "Continued Learning", label: "Always Growing", detail: "Committed to expanding knowledge and professional growth.", icon: PawPrint },
    ],
  },
  {
    id: "victoria",
    name: "Victoria",
    role: "Veterinary Technician",
    image: "/technicians/victoria-03/03_victoria_original_cutout.webp",
    imageAlt: "Victoria outdoors on a hike",
    background: PROFILE_BACKGROUNDS[2],
    cardLabel: "Veterinary Technician",
    meetLabel: "Meet Victoria",
    bioTitle: "Meet Victoria",
    bioDescription: "Veterinary technician with experience across emergency hospitals, specialty surgery, general practice, shelter medicine, and high-volume spay and neuter facilities.",
    bio: [
      "I’m Victoria! I have a passion for working with animals and have been fortunate to gain experience across many areas of veterinary medicine, including emergency hospitals, specialty surgery, general practice, shelter medicine, and high-volume spay and neuter facilities.",
      "I love helping pets and their families through every stage of care and strive to make each visit as comfortable and positive as possible.",
      "Outside of work, I am most passionate about nature and enjoy spending time outdoors, traveling, and exploring new places.",
      "I look forward to meeting you and your pets and being a part of their care.",
    ],
    highlights: [
      { value: "Multi-Setting Experience", label: "Hands-On Care", detail: "Experience across emergency hospitals, specialty surgery, general practice, shelter medicine, and high-volume spay and neuter facilities.", icon: Award },
      { value: "Comfort-Focused Visits", label: "Helping Pets & Families", detail: "Strives to make each visit as comfortable and positive as possible.", icon: HeartPulse },
      { value: "Nature & Travel", label: "Outside of Work", detail: "Enjoys spending time outdoors, traveling, and exploring new places.", icon: PawPrint },
    ],
  },
  {
    id: "jamie",
    name: "Jamie",
    role: "Licensed Veterinary Technician",
    image: "/technicians/jamie/03_jamie_cutout.webp",
    imageAlt: "Jamie holding a small dog",
    background: JAMIE_BACKGROUND,
    cardLabel: "Licensed Veterinary Technician",
    meetLabel: "Meet Jamie",
    bioTitle: "Meet Jamie",
    bioDescription: "Licensed veterinary technician since 2016 with experience in general practice, specialty surgery, emergency medicine and senior-pet care.",
    bio: [
      "I'm a Licensed Veterinary Technician who has been working in veterinary medicine since 2016. I graduated from the Veterinary Technology program at Lone Star College and have experience in general practice, specialty surgery, and emergency medicine. Throughout my career, I've developed a special place in my heart for senior pets. The older, crunchier, and more opinionated, the better!",
      "At home, I'm owned by Peanut, my 17-year-old Chihuahua, who keeps me on my toes. My ultimate dream is to one day have a geriatric Chihuahua farm where all the little old souls can live out their golden years being spoiled and loved. Senior pets will always have a special place in my heart!",
    ],
    highlights: [
      { value: "Since 2016", label: "Veterinary Experience", detail: "Lone Star College Veterinary Technology program graduate with experience across general practice, specialty surgery, and emergency care.", icon: Award },
      { value: "Senior Pets", label: "Special Place in Her Heart", detail: "Passionate about supporting older pets through their golden years.", icon: HeartPulse },
      { value: "Peanut", label: "17-Year-Old Chihuahua", detail: "Jamie dreams of a geriatric Chihuahua farm for little old souls to be spoiled and loved.", icon: PawPrint },
    ],
  },
  {
    id: "sam",
    name: "Sam",
    role: "Certified Veterinary Assistant",
    image: "/technicians/sam/04_sam_original_cutout.webp",
    imageAlt: "Sam holding and kissing a small dog",
    background: SAM_BACKGROUND,
    cardLabel: "Certified Veterinary Assistant",
    meetLabel: "Meet Sam",
    bioTitle: "Meet Sam",
    bioDescription: "Certified Veterinary Assistant with experience in general practice, veterinary hospice, pet aquamation, and emergency medicine.",
    bio: [
      "I am a Certified Veterinary Assistant with a passion for animal care and over nine years of experience in the veterinary field. Since beginning my career in 2017, I have gained valuable experience in general practice, veterinary hospice, pet aquamation, and emergency medicine.",
      "I spent four years in general practice, followed by four rewarding years in veterinary hospice and pet aquamation. These experiences showed me just how meaningful this profession can be. Being able to support pets and their families during some of the most difficult moments of their lives has been one of the most fulfilling parts of my career. Knowing I could provide comfort, compassion, and guidance during those times has made a lasting impact on me.",
      "I currently work in emergency veterinary medicine, where I enjoy taking on new challenges and providing care when it is needed most.",
      "My goal is to continue making a difference in the lives of animals and the people who love them, always leading with compassion, dedication, and a willingness to help wherever I am needed.",
    ],
    highlights: [
      { value: "Since 2017", label: "Veterinary Experience", detail: "General practice, hospice, pet aquamation, and emergency medicine.", icon: Award },
      { value: "Hospice & Aquamation", label: "Compassionate Support", detail: "Experienced supporting families through difficult moments.", icon: HeartPulse },
      { value: "Emergency Medicine", label: "Care When Needed", detail: "Responds to new challenges with compassion and dedication.", icon: PawPrint },
    ],
  },
];

const MOBILE_AUTOPLAY_MS = 5000;
const DESKTOP_AUTOPLAY_MS = 7600;
// Laura's full on-slide bio needs more reading time than the short highlight cards.
const LAURA_MOBILE_AUTOPLAY_MS = 38000;
const LAURA_DESKTOP_AUTOPLAY_MS = 24000;
const VICTORIA_MOBILE_AUTOPLAY_MS = 26000;
const VICTORIA_DESKTOP_AUTOPLAY_MS = 18000;
const JAMIE_MOBILE_AUTOPLAY_MS = 32000;
const JAMIE_DESKTOP_AUTOPLAY_MS = 25000;
const SAM_MOBILE_AUTOPLAY_MS = 45000;
const SAM_DESKTOP_AUTOPLAY_MS = 32000;
const transition = { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const };

function PaginationControls({
  activeIndex,
  onPrevious,
  onNext,
  onGoTo,
  compact = false,
}: {
  activeIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-2 border border-vet-deepTeal/[.08] bg-white/[.97] shadow-[0_12px_30px_rgba(18,63,67,.10)] ${
        compact
          ? "rounded-[1rem] p-1.5"
          : "rounded-[1.15rem] p-2 sm:rounded-[1.25rem] sm:p-2.5"
      }`}
    >
      <button
        type="button"
        onClick={onPrevious}
        aria-label="Previous veterinarian profile"
        className={`focus-ring inline-flex shrink-0 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-[#FFF9EE] text-vet-richTeal shadow-sm transition hover:-translate-x-0.5 ${
          compact ? "h-9 w-9" : "h-10 w-10 sm:h-11 sm:w-11"
        }`}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="min-w-0 flex-1 text-center">
        <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.14em] text-vet-richTeal sm:text-[10px]">
          Veterinarian profiles
        </p>
        <div className="mt-1 flex items-center justify-center gap-1.5" aria-label="Veterinarian profile pagination">
          {teamProfiles.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onGoTo(index)}
              aria-label={`Show veterinarian profile ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`focus-ring h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-6 bg-vet-richTeal"
                  : "w-2 bg-vet-deepTeal/15 hover:bg-[#F47A27]/55"
              }`}
            />
          ))}
        </div>
        <p className="mt-1 whitespace-nowrap text-[12.5px] font-bold text-vet-deepTeal/45 sm:text-[12.5px]">
          {String(activeIndex + 1).padStart(2, "0")} / {String(teamProfiles.length).padStart(2, "0")}
        </p>
      </div>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next veterinarian profile"
        className={`focus-ring inline-flex shrink-0 items-center justify-center rounded-full bg-vet-richTeal text-white shadow-[0_10px_22px_rgba(17,139,133,.20)] transition hover:translate-x-0.5 hover:bg-[#F47A27] ${
          compact ? "h-9 w-9" : "h-10 w-10 sm:h-11 sm:w-11"
        }`}
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function ProfileCard({ profile, onOpen }: { profile: TeamProfile; onOpen: () => void }) {
  return (
    <div className="rounded-[1.35rem] border border-white/90 bg-white/[.97] p-4 text-left shadow-[0_20px_46px_rgba(18,63,67,.15)] sm:rounded-[1.5rem] sm:p-5">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vet-richTeal text-white shadow-[0_10px_24px_rgba(17,139,133,.22)] sm:h-11 sm:w-11">
          <Stethoscope className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.15em] text-vet-richTeal sm:text-[10px]">
            {profile.cardLabel}
          </p>
          {profile.isDemo ? (
            <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[.1em] text-[#F47A27]">Demo Profile</p>
          ) : null}
        </div>
      </div>

      <p className="font-display text-[1.9rem] font-semibold leading-none tracking-[-.02em] text-vet-deepTeal sm:text-[2.15rem]">
        {profile.name}
      </p>
      <p className="mt-2 text-[14.5px] leading-[1.5] text-vet-deepTeal/65 sm:text-[13px] sm:leading-5">
        {profile.role}
      </p>

      <button
        type="button"
        onClick={onOpen}
        className="focus-ring group mt-4 inline-flex items-center gap-3 text-[13px] font-extrabold text-vet-richTeal sm:text-sm"
      >
        <span className="border-b border-vet-richTeal/35 pb-0.5 transition group-hover:border-[#F47A27] group-hover:text-[#F47A27]">
          {profile.meetLabel}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F47A27] text-white shadow-[0_10px_24px_rgba(244,122,39,.28)] transition group-hover:translate-x-1">
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}

function HighlightCard({ item }: { item: Highlight }) {
  const Icon = item.icon;

  return (
    <div className="w-full rounded-[1.1rem] border border-vet-deepTeal/[.07] bg-white/[.97] px-4 py-3.5 text-left shadow-[0_13px_30px_rgba(18,63,67,.09)] xl:px-5 xl:py-4">
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[.9rem] bg-vet-richTeal text-white shadow-[0_9px_20px_rgba(17,139,133,.18)] xl:h-11 xl:w-11">
          <Icon className="h-4.5 w-4.5 xl:h-5 xl:w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p
            className={`font-display font-semibold leading-[1.02] tracking-[-.02em] text-vet-deepTeal ${
              item.value.length <= 4 ? "text-[1.7rem]" : "text-[1.2rem] xl:text-[1.4rem]"
            }`}
          >
            {item.value === "10+" ? (<>10<span className="text-[#F47A27]">+</span></>) : (item.value)}
          </p>
          <p className="mt-1 font-subheading text-[9px] font-extrabold uppercase tracking-[.1em] text-vet-deepTeal/60 xl:text-[10px]">
            {item.label}
          </p>
          <p className="mt-1.5 text-[13.5px] leading-[1.45] text-vet-deepTeal/52 xl:text-[13px] xl:leading-5">
            {item.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function HomeTeamProfileSlider() {
  const [activeProfileIndex, setActiveProfileIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isBioOpen, setIsBioOpen] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reduceMotion = useReducedMotion();

  const activeProfile = teamProfiles[activeProfileIndex];

  useEffect(() => {
    const media = window.matchMedia("(max-width: 639px)");
    const syncViewport = () => setIsMobile(media.matches);

    syncViewport();
    media.addEventListener("change", syncViewport);
    return () => media.removeEventListener("change", syncViewport);
  }, []);

  useEffect(() => {
    const node = carouselRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setIsInViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(Boolean(entry?.isIntersecting)),
      { rootMargin: "200px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncVisibility = () => setIsPageVisible(document.visibilityState === "visible");
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (isPaused || isBioOpen || reduceMotion || !isInViewport || !isPageVisible) return;

    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveProfileIndex((current) => (current + 1) % teamProfiles.length);
    }, activeProfile.id === "laura"
      ? (isMobile ? LAURA_MOBILE_AUTOPLAY_MS : LAURA_DESKTOP_AUTOPLAY_MS)
      : activeProfile.id === "victoria"
        ? (isMobile ? VICTORIA_MOBILE_AUTOPLAY_MS : VICTORIA_DESKTOP_AUTOPLAY_MS)
        : activeProfile.id === "jamie"
          ? (isMobile ? JAMIE_MOBILE_AUTOPLAY_MS : JAMIE_DESKTOP_AUTOPLAY_MS)
          : activeProfile.id === "sam"
            ? (isMobile ? SAM_MOBILE_AUTOPLAY_MS : SAM_DESKTOP_AUTOPLAY_MS)
            : (isMobile ? MOBILE_AUTOPLAY_MS : DESKTOP_AUTOPLAY_MS));

    return () => window.clearTimeout(timer);
  }, [activeProfileIndex, activeProfile.id, isBioOpen, isMobile, isPaused, isInViewport, isPageVisible, reduceMotion]);

  const goTo = (index: number) => {
    const normalized = (index + teamProfiles.length) % teamProfiles.length;
    setDirection(normalized >= activeProfileIndex ? 1 : -1);
    setActiveProfileIndex(normalized);
  };

  const goPrevious = () => {
    setDirection(-1);
    setActiveProfileIndex((current) => (current - 1 + teamProfiles.length) % teamProfiles.length);
  };

  const goNext = () => {
    setDirection(1);
    setActiveProfileIndex((current) => (current + 1) % teamProfiles.length);
  };

  const slideMotion = reduceMotion
    ? { initial: false as const, animate: undefined, exit: undefined }
    : {
        initial: { opacity: 0, x: direction > 0 ? 22 : -22 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: direction > 0 ? -16 : 16 },
      };

  return (
    <div
      ref={carouselRef}
      className="relative w-full min-w-0"
      onMouseEnter={() => {
        if (!isMobile) setIsPaused(true);
      }}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => {
        if (!isMobile) setIsPaused(true);
      }}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div
        // Keep only outgoing carousel frames and decorative backgrounds clipped.
        // A horizontal gesture changes the active slide without moving the document.
        onTouchStart={(event) => {
          const touch = event.touches[0];
          if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          const touch = event.changedTouches[0];
          if (!start || !touch || isBioOpen) return;
          const deltaX = touch.clientX - start.x;
          const deltaY = touch.clientY - start.y;
          if (Math.abs(deltaX) < 55 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.4) return;
          if (deltaX < 0) goNext();
          else goPrevious();
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        className="relative isolate w-full min-w-0 overflow-hidden rounded-[1.55rem] border border-vet-deepTeal/[.08] shadow-[0_24px_64px_rgba(18,63,67,.13)] sm:rounded-[2.25rem] sm:shadow-[0_32px_90px_rgba(18,63,67,.15)] lg:min-h-[620px]">
        {activeProfile.id === "laura" ? (
          <HomeLauraTechnicianSlide
            activeIndex={activeProfileIndex}
            totalProfiles={teamProfiles.length}
            onPrevious={goPrevious}
            onNext={goNext}
            onGoTo={goTo}
            onOpenBio={() => setIsBioOpen(true)}
          />
        ) : activeProfile.id === "victoria" ? (
          <HomeVictoriaTechnicianSlide
            activeIndex={activeProfileIndex}
            totalProfiles={teamProfiles.length}
            onPrevious={goPrevious}
            onNext={goNext}
            onGoTo={goTo}
            onOpenBio={() => setIsBioOpen(true)}
          />
        ) : activeProfile.id === "jamie" ? (
          <HomeJamieTechnicianSlide
            activeIndex={activeProfileIndex}
            totalProfiles={teamProfiles.length}
            onPrevious={goPrevious}
            onNext={goNext}
            onGoTo={goTo}
            onOpenBio={() => setIsBioOpen(true)}
          />
        ) : activeProfile.id === "sam" ? (
          <HomeSamTechnicianSlide
            activeIndex={activeProfileIndex}
            totalProfiles={teamProfiles.length}
            onPrevious={goPrevious}
            onNext={goNext}
            onGoTo={goTo}
            onOpenBio={() => setIsBioOpen(true)}
          />
        ) : (
          <>
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={activeProfile.background}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={activeProfile.background}
                alt=""
                fill
                quality={88}
                sizes="(max-width: 639px) calc(100vw - 24px), (max-width: 1023px) calc(100vw - 40px), (max-width: 1535px) calc(100vw - 48px), 1480px"
                className="object-cover object-[38%_center] sm:object-[42%_center] lg:object-center"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile / small tablet */}
        <div className="relative z-10 px-3.5 pb-5 pt-4 sm:px-7 sm:pb-8 sm:pt-7 lg:hidden">
          <div className="relative z-40 mx-auto max-w-[390px]">
            <PaginationControls
              activeIndex={activeProfileIndex}
              onPrevious={goPrevious}
              onNext={goNext}
              onGoTo={goTo}
            />
          </div>

          <div className="relative z-30 mx-auto mt-5 w-full min-w-0 max-w-[390px] text-center sm:mt-7 sm:max-w-[500px]">
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.18em] text-vet-deepTeal/65 sm:text-[11px]">
              Your Veterinarian
            </p>
            <h2 className="mt-2 break-words font-display text-[clamp(2.1rem,10.2vw,3.7rem)] font-semibold leading-[.98] tracking-[-.04em] text-black sm:text-[4.2rem]">
              <span className="block">Experienced Care.</span>
              <span className="block">Personal Attention.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[22rem] text-[15px] font-medium leading-5 text-black sm:mt-4 sm:text-[14px] sm:leading-6">
              Compassionate veterinary care in the <span className="font-extrabold text-black">comfort of your home.</span>
            </p>
          </div>

          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={activeProfile.id}
              {...slideMotion}
              transition={transition}
              className="relative"
            >
              <div className="relative z-20 mx-auto mt-1 h-[clamp(330px,96vw,430px)] w-full max-w-[445px] sm:mt-0 sm:h-[455px] sm:max-w-[520px]">
                <ViewportImage
                  media="(max-width: 1023px)"
                  src={activeProfile.image}
                  alt={activeProfile.imageAlt}
                  fill
                  quality={88}
                  sizes="(max-width: 472px) calc(100vw - 28px), (max-width: 639px) 445px, 520px"
                  className="object-contain object-bottom drop-shadow-[0_18px_20px_rgba(18,63,67,.14)]"
                />
              </div>

              <div className="relative z-40 mx-auto -mt-8 w-full min-w-0 max-w-[390px] sm:-mt-11 sm:max-w-[420px]">
                <ProfileCard profile={activeProfile} onOpen={() => setIsBioOpen(true)} />
              </div>

              <div className="relative z-30 mx-auto mt-4 hidden max-w-[420px] gap-2.5 sm:grid sm:grid-cols-2">
                {activeProfile.highlights.map((item) => (
                  <HighlightCard key={`${activeProfile.id}-${item.label}`} item={item} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop */}
        <div className="relative z-10 hidden min-h-[620px] lg:grid lg:grid-cols-[minmax(0,1.48fr)_minmax(360px,.82fr)]">
          <div className="relative min-h-[620px] overflow-hidden px-10 pb-10 pt-10 xl:px-14 xl:pt-12 2xl:px-16">
            <div className="relative z-30 max-w-[455px]">
              <div className="flex items-center gap-3">
                <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.18em] text-vet-deepTeal/65">
                  Your Veterinarian
                </p>
                <span className="h-px w-16 bg-vet-richTeal/55" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-[clamp(4rem,5.1vw,5.75rem)] font-semibold leading-[.82] tracking-[-.045em] text-black">
                <span className="block">Experienced</span>
                <span className="block">Care. Personal</span>
                <span className="block">Attention.</span>
              </h2>
              <p className="mt-4 max-w-[290px] text-[15.5px] font-medium leading-6 text-black xl:text-[15px]">
                Compassionate veterinary care in the <span className="font-extrabold text-black">comfort of your home.</span>
              </p>
            </div>

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div key={activeProfile.id} {...slideMotion} transition={transition} className="absolute inset-0">
                <div className="absolute bottom-0 left-[65%] z-20 h-[530px] w-[530px] -translate-x-1/2 xl:left-[67%] xl:h-[565px] xl:w-[565px] 2xl:left-[68%] 2xl:h-[590px] 2xl:w-[590px]">
                  <ViewportImage
                    media="(min-width: 1024px)"
                    src={activeProfile.image}
                    alt={activeProfile.imageAlt}
                    fill
                    quality={88}
                    sizes="(max-width: 1279px) 530px, (max-width: 1535px) 565px, 590px"
                    className="object-contain object-bottom drop-shadow-[0_20px_24px_rgba(18,63,67,.14)]"
                  />
                </div>

                <div className="absolute bottom-8 left-10 z-40 w-[310px] xl:bottom-10 xl:left-14 xl:w-[325px] 2xl:left-16">
                  <ProfileCard profile={activeProfile} onOpen={() => setIsBioOpen(true)} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative flex min-h-[620px] flex-col justify-center px-5 py-8 xl:px-7 2xl:px-9">
            <div className="relative z-30 mx-auto w-full max-w-[440px]">
              <PaginationControls
                activeIndex={activeProfileIndex}
                onPrevious={goPrevious}
                onNext={goNext}
                onGoTo={goTo}
                compact
              />
            </div>

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={`highlights-${activeProfile.id}`}
                {...slideMotion}
                transition={transition}
                className="relative z-20 mx-auto mt-3 grid w-full max-w-[440px] gap-2.5 xl:mt-4 xl:gap-3"
              >
                {activeProfile.highlights.map((item) => (
                  <HighlightCard key={`${activeProfile.id}-${item.label}`} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
          </>
        )}
      </div>

      {isBioOpen ? (
        <Suspense fallback={null}>
          <HomeTeamBioDialog
            open={isBioOpen}
            onOpenChange={setIsBioOpen}
            profile={activeProfile}
          />
        </Suspense>
      ) : null}
    </div>
  );
}
