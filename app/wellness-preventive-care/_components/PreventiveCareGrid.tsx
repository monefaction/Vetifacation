"use client";

import ViewportImage from "@/components/media/ViewportImage";
import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

const ASSET = "/images/wellness-preventive-care/services";

const cards = [
  { title: "Comprehensive Physical Examination", image: "01-comprehensive-physical-examination.webp" },
  { title: "Vaccinations", image: "04-vaccinations.webp" },
  { title: "Preventive Testing", image: "03-preventive-testing.webp" },
  { title: "Dental Health", image: "02-dental-health.webp" },
  { title: "Nutrition & Weight Management", image: "06-nutrition-weight-management.webp" },
  { title: "Parasite Prevention", image: "05-parasite-prevention.webp" },
] as const;

export default function PreventiveCareGrid() {
  const reduceMotion = useReducedMotion();
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const slideMobile = (direction: -1 | 1) => {
    const track = mobileTrackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * track.clientWidth * 0.88,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const reveal = (delay = 0, y = 12) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    whileInView: reduceMotion ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.14 },
    transition: {
      duration: 0.5,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section aria-labelledby="preventive-care-title" className="relative overflow-hidden bg-[#FFFCF6]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,rgba(237,249,251,.46),rgba(255,252,246,0))]"
      />

      <div className="relative mx-auto w-full max-w-[1680px] px-4 pb-7 pt-9 sm:px-6 sm:pb-8 sm:pt-11 lg:px-10 lg:pb-9 lg:pt-12 xl:px-14 2xl:px-20">
        <motion.div {...reveal(0.01, 8)} className="flex items-center justify-center gap-3 text-center">
          <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
          <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.1em] text-[#F15F2A] sm:text-[11px] xl:text-[12px]">
            Whole-pet wellness
          </p>
          <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
        </motion.div>

        <motion.h2
          id="preventive-care-title"
          {...reveal(0.05, 10)}
          className="mx-auto mt-2 max-w-[980px] text-center font-display text-[clamp(2rem,4vw,4.05rem)] font-semibold leading-[1] tracking-[-.035em] text-[#154A70]"
        >
          <span className="block">Preventive Care Built Around</span>
          <span className="block">the Health You Want to Protect</span>
        </motion.h2>

        <motion.div {...reveal(0.1, 10)} className="mt-4 sm:hidden">
          <div className="mb-2.5 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => slideMobile(-1)}
              aria-label="Previous wellness service"
              className="grid h-9 w-9 place-items-center rounded-full border border-[#BFE8EA] bg-white text-[#0D6F76] shadow-[0_6px_18px_rgba(13,111,118,.09)] transition active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => slideMobile(1)}
              aria-label="Next wellness service"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#0D6F76] text-white shadow-[0_7px_20px_rgba(13,111,118,.2)] transition active:scale-95"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div
            ref={mobileTrackRef}
            className="-mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ touchAction: "pan-x pan-y" }}
          >
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: 0.05 + index * 0.025, ease: [0.22, 1, 0.36, 1] }}
                className="w-[84%] max-w-[330px] shrink-0 snap-start"
              >
                <ViewportImage
                  media="(max-width: 639px)"
                  src={`${ASSET}/mobile/${card.image}`}
                  alt={card.title}
                  width={1086}
                  height={1448}
                  sizes="(max-width: 392px) 84vw, 330px"
                  className="h-auto w-full select-none"
                  draggable={false}
                />
              </motion.div>
            ))}
            <span className="w-[2px] shrink-0" aria-hidden="true" />
          </div>
        </motion.div>

        <motion.div
          {...reveal(0.1, 10)}
          className="mt-5 hidden gap-y-3 gap-x-3 sm:grid sm:grid-cols-2 lg:mt-6 lg:grid-cols-3 lg:gap-y-4 lg:gap-x-4 xl:gap-y-5 xl:gap-x-5"
        >
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.48, delay: 0.08 + index * 0.035, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              <ViewportImage
                media="(min-width: 640px)"
                src={`${ASSET}/mobile/${card.image}`}
                alt={card.title}
                width={1086}
                height={1448}
                sizes="(max-width: 1023px) calc(50vw - 30px), (max-width: 1679px) calc(33.333vw - 36px), 520px"
                className="h-auto w-full"
              />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
