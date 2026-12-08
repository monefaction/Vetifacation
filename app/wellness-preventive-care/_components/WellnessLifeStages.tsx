"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const ASSET = "/images/wellness-preventive-care/life-stages";

const stages = [
  {
    title: "Puppy / Kitten",
    card: "01-puppy-kitten-card.webp",
    alt: "Puppy and kitten preventive care card showing life-stage guidance for puppy and kitten wellness.",
  },
  {
    title: "Adult",
    card: "02-adult-card.webp",
    alt: "Adult pet preventive care card showing adult wellness priorities.",
  },
  {
    title: "Senior",
    card: "03-senior-card.webp",
    alt: "Senior pet preventive care card showing senior wellness monitoring priorities.",
  },
] as const;

export default function WellnessLifeStages() {
  const reduceMotion = useReducedMotion();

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
    <section
      aria-labelledby="wellness-life-stage-title"
      className="relative overflow-hidden bg-[#FFFCF5]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(248,241,224,.52),rgba(255,252,245,0))]"
      />

      <div className="relative mx-auto w-full max-w-[1640px] px-4 pb-6 pt-7 sm:px-6 sm:pb-7 sm:pt-8 lg:px-10 lg:pb-8 lg:pt-8 xl:px-14 2xl:px-20">
        <motion.div {...reveal(0.01, 8)} className="flex items-center justify-center gap-3 text-center">
          <span className="h-px w-8 bg-[#F47A27]" aria-hidden="true" />
          <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.1em] text-[#F15F2A] sm:text-[11px] xl:text-[12px]">
            Care that changes with life
          </p>
          <span className="hidden h-px w-8 bg-[#F47A27] sm:block" aria-hidden="true" />
        </motion.div>

        <motion.h2
          id="wellness-life-stage-title"
          {...reveal(0.05, 10)}
          className="mx-auto mt-2 max-w-[1080px] text-center font-display text-[clamp(2.15rem,4.1vw,4.15rem)] font-semibold leading-[.98] tracking-[-.035em] text-[#154A70]"
        >
          One Pet. Different Needs at Every Stage.
        </motion.h2>

        <div className="mt-3 sm:mt-4 lg:mt-4">
          <div className="grid grid-cols-1 items-center gap-y-1 sm:gap-y-2 lg:grid-cols-[minmax(0,1fr)_58px_minmax(0,1fr)_58px_minmax(0,1fr)] lg:gap-x-2 lg:gap-y-0 xl:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)_64px_minmax(0,1fr)] xl:gap-x-3">
            {stages.map((stage, index) => (
              <div key={stage.title} className="contents">
                <motion.article
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:max-w-none"
                >
                  <Image
                    src={`${ASSET}/${stage.card}`}
                    alt={stage.alt}
                    width={1122}
                    height={1402}
                    sizes="(max-width: 639px) 86vw, (max-width: 1023px) 360px, 30vw"
                    className="block h-auto w-full object-contain"
                    priority={false}
                  />
                </motion.article>

                {index < stages.length - 1 ? (
                  <motion.div
                    {...reveal(0.14 + index * 0.06, 4)}
                    className="mx-auto -my-1 flex h-10 w-10 items-center justify-center sm:h-11 sm:w-11 lg:my-0 lg:h-[52px] lg:w-[52px] xl:h-[58px] xl:w-[58px]"
                    aria-hidden="true"
                  >
                    <Image
                      src={`${ASSET}/04-arrow-icon.webp`}
                      alt=""
                      width={1254}
                      height={1254}
                      sizes="58px"
                      className="h-full w-full rotate-90 object-contain lg:rotate-0"
                    />
                  </motion.div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
