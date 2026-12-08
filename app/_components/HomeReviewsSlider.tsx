"use client";

import { useEffect, useState } from "react";
import ViewportImage from "@/components/media/ViewportImage";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  PawPrint,
  Quote,
  Star,
  Stethoscope,
} from "lucide-react";
import type { HomeReview } from "@/data/home-reviews";

const accentClasses: Record<
  HomeReview["accent"],
  {
    shell: string;
    chip: string;
    dot: string;
    wash: string;
  }
> = {
  aqua: {
    shell: "border-vet-aqua/35 bg-gradient-to-br from-white via-white to-vet-sky/45",
    chip: "border-vet-aqua/35 bg-vet-sky/70 text-vet-deepTeal",
    dot: "bg-vet-aqua",
    wash: "bg-vet-aqua/18",
  },
  gold: {
    shell: "border-vet-gold/35 bg-gradient-to-br from-white via-white to-vet-warmCream/65",
    chip: "border-vet-gold/40 bg-vet-warmCream/80 text-vet-deepTeal",
    dot: "bg-vet-gold",
    wash: "bg-vet-gold/18",
  },
  sage: {
    shell: "border-vet-freshSage/40 bg-gradient-to-br from-white via-white to-vet-sage/55",
    chip: "border-vet-freshSage/40 bg-vet-sage/75 text-vet-deepTeal",
    dot: "bg-vet-freshSage",
    wash: "bg-vet-freshSage/18",
  },
};

export default function HomeReviewsSlider({ reviews }: { reviews: HomeReview[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || window.matchMedia("(max-width: 767px)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % reviews.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [reduceMotion, reviews.length]);

  const activeReview = reviews[activeIndex];
  const accent = accentClasses[activeReview.accent];

  const goToPrev = () => setActiveIndex((current) => (current - 1 + reviews.length) % reviews.length);
  const goToNext = () => setActiveIndex((current) => (current + 1) % reviews.length);

  return (
    <div className="mx-auto mt-8 max-w-6xl">
      <article
        className={`relative overflow-hidden rounded-[2rem] border p-3 shadow-[0_22px_52px_rgba(18,63,67,.10)] md:p-4 ${accent.shell}`}
      >
        <div className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full blur-xl md:blur-3xl ${accent.wash}`} />

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeReview.id}
            initial={reduceMotion ? false : { opacity: 0, x: 18, scale: 0.995 }}
            animate={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -18, scale: 0.995 }}
            transition={{ duration: 0.42, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative grid overflow-hidden rounded-[1.6rem] bg-white/[.88] backdrop-blur-sm md:grid-cols-[0.4fr_0.6fr]"
          >
          <div className="relative min-h-[270px] overflow-hidden bg-gradient-to-br from-vet-warmCream via-white to-vet-sky/70 sm:min-h-[300px] md:min-h-[390px]">
            <div className="pointer-events-none absolute -left-12 top-12 h-40 w-40 rounded-full bg-vet-aqua/15 blur-xl md:blur-3xl" />
            <div className="pointer-events-none absolute -right-10 bottom-12 h-36 w-36 rounded-full bg-vet-gold/20 blur-xl md:blur-3xl" />
            <div className="pointer-events-none absolute inset-x-8 bottom-3 h-16 rounded-[50%] bg-vet-deepTeal/10 blur-lg md:blur-2xl" />

            <ViewportImage
              media="(min-width: 768px)"
              src={activeReview.image}
              alt={`Pet portrait for ${activeReview.name}'s review`}
              fill
              loading="lazy"
              fetchPriority="low"
              sizes="(max-width: 1199px) 40vw, 460px"
              className="object-contain object-bottom px-5 pb-1 pt-12 drop-shadow-[0_18px_20px_rgba(18,63,67,.16)] sm:px-8 md:px-6 md:pt-14 lg:px-10"
            />

            <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
              <span className={`rounded-full border px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[.12em] shadow-sm backdrop-blur-md ${accent.chip}`}>
                {activeReview.petLabel}
              </span>
              
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-3 rounded-[1.2rem] border border-white/55 bg-vet-deepTeal/[.86] px-4 py-3 shadow-[0_12px_30px_rgba(18,63,67,.16)] backdrop-blur-md">
              <div>
                <p className="font-display text-[1.7rem] leading-none text-white sm:text-3xl">{activeReview.name}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-white/80 sm:text-sm">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeReview.location}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-white/15 bg-white/[.08] px-2.5 py-2 sm:gap-1 sm:px-3">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                      index < activeReview.rating ? "fill-vet-gold text-vet-gold" : "text-white/30"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col p-5 sm:p-6 md:p-7 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-vet-deepTeal px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[.15em] text-white">
                <Quote className="h-3.5 w-3.5" />
                Client Review
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Show previous review"
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-vet-cream text-vet-deepTeal transition hover:-translate-y-0.5 hover:bg-vet-sky"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Show next review"
                  className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-vet-cream text-vet-deepTeal transition hover:-translate-y-0.5 hover:bg-vet-sage"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <blockquote className="mt-5">
              <p className="font-display text-[clamp(1.65rem,2.6vw,2.5rem)] leading-[1.18] text-vet-deepTeal">
                “{activeReview.quote}”
              </p>
            </blockquote>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-vet-gold/35 bg-vet-warmCream/75 px-3.5 py-2 text-xs font-bold text-vet-deepTeal">
                <Star className="h-3.5 w-3.5 fill-vet-gold text-vet-gold" />
                {activeReview.rating}.0 / 5
              </span>
              <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold ${accent.chip}`}>
                <Stethoscope className="h-3.5 w-3.5" />
                {activeReview.service}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-vet-richTeal/15 bg-vet-sky/45 px-3.5 py-2 text-xs font-bold text-vet-deepTeal">
                <PawPrint className="h-3.5 w-3.5 text-vet-richTeal" />
                {activeReview.petLabel}
              </span>
            </div>

            <div className="mt-auto pt-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-vet-deepTeal/10 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {reviews.map((review, index) => (
                      <button
                        key={`${review.id}-avatar`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Show review from ${review.name}`}
                        aria-current={index === activeIndex}
                        className={`focus-ring relative h-10 w-10 overflow-hidden rounded-full border-2 bg-vet-cream transition ${
                          index === activeIndex
                            ? "z-10 scale-105 border-vet-orange"
                            : "border-white opacity-75 hover:z-10 hover:opacity-100"
                        }`}
                      >
                        <ViewportImage media="(min-width: 768px)" src={review.image} alt="" fill loading="lazy" fetchPriority="low" sizes="40px" className="object-contain p-0.5" />
                      </button>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[.1em] text-vet-deepTeal">Review slider</p>
                    <p className="mt-0.5 text-[13px] text-vet-muted">Choose a client story</p>
                  </div>
                </div>

                <div className="flex items-center gap-2" aria-label="Review slider pagination">
                  {reviews.map((review, index) => (
                    <button
                      key={review.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show review ${index + 1}`}
                      aria-current={index === activeIndex}
                      className={`focus-ring h-2.5 rounded-full transition-all ${
                        index === activeIndex ? `w-8 ${accent.dot}` : "w-2.5 bg-vet-deepTeal/15 hover:bg-vet-deepTeal/30"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          </motion.div>
        </AnimatePresence>
      </article>
    </div>
  );
}
