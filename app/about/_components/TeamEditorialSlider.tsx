"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { AboutShell } from "./AboutPrimitives";
import { aboutTeamMembers } from "./aboutData";

function TeamPortrait({ image, name, priority = false }: { image?: string; name: string; priority?: boolean }) {
  if (!image) return null;

  return (
    <Image
      src={image}
      alt={`${name} portrait`}
      fill
      priority={priority}
      quality={88}
      sizes="(max-width: 639px) 82vw, (max-width: 767px) 420px, (max-width: 1023px) 330px, 270px"
      className="object-contain object-bottom"
    />
  );
}

const desktopVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 34 : -34,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -34 : 34,
  }),
};

const mobileVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 46 : -46,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -46 : 46,
  }),
};

export default function TeamEditorialSlider() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const count = aboutTeamMembers.length;

  const go = (step: number) => {
    if (!count) return;
    setDirection(step >= 0 ? 1 : -1);
    setActive((value) => (value + step + count) % count);
  };

  const goTo = (nextIndex: number, preferredDirection?: number) => {
    if (!count || nextIndex === active) return;

    if (preferredDirection) {
      setDirection(preferredDirection > 0 ? 1 : -1);
    } else {
      const forward = (nextIndex - active + count) % count;
      const backward = (active - nextIndex + count) % count;
      setDirection(forward <= backward ? 1 : -1);
    }

    setActive(nextIndex);
  };

  const desktopWindow = useMemo(
    () =>
      [-2, -1, 0, 1, 2].map((offset) => {
        const index = (active + offset + count) % count;
        return { member: aboutTeamMembers[index], index, offset };
      }),
    [active, count],
  );

  const activeMember = aboutTeamMembers[active];
  const transition = reduceMotion
    ? { duration: 0.01 }
    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

  return (
    <section
      className="relative overflow-hidden bg-vet-ivory py-12 sm:py-14 md:py-16 lg:py-16 xl:py-20"
      aria-roledescription="carousel"
      aria-label="Vetifaction team"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-vet-deepTeal/10" />

      <AboutShell className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.32em] text-vet-richTeal sm:text-xs">OUR PEOPLE</p>
          <h2 className="mt-1 text-[clamp(2.55rem,5vw,4.6rem)] leading-[0.94] text-vet-deepTeal">Our team</h2>
          <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-[#F47A27]" aria-hidden="true" />
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] font-semibold leading-6 text-vet-body sm:text-base sm:leading-7">
            Our team is dedicated to delivering thoughtful, holistic veterinary care that keeps the individual pet and family at the center of every conversation.
          </p>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {activeMember.name}, slide {active + 1} of {count}.
        </p>

        {/* Desktop / large desktop */}
        <div className="relative mx-auto mt-8 hidden max-w-[1320px] lg:block xl:mt-10">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous team member"
            className="absolute -left-1 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-vet-deepTeal/15 bg-vet-cream text-vet-deepTeal shadow-card transition-[border-color,color,transform] duration-200 hover:border-[#F47A27]/70 hover:text-[#F47A27] active:scale-95 xl:-left-6"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next team member"
            className="absolute -right-1 top-1/2 z-30 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-vet-deepTeal/15 bg-vet-cream text-vet-deepTeal shadow-card transition-[border-color,color,transform] duration-200 hover:border-[#F47A27]/70 hover:text-[#F47A27] active:scale-95 xl:-right-6"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="overflow-hidden px-1 py-1">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={reduceMotion ? undefined : desktopVariants}
                initial={reduceMotion ? false : "enter"}
                animate="center"
                exit={reduceMotion ? undefined : "exit"}
                transition={transition}
                className="grid grid-cols-[0.9fr_0.9fr_1.75fr_0.9fr_0.9fr] items-end gap-3 will-change-transform xl:gap-4"
              >
                {desktopWindow.map(({ member, index, offset }) => {
                  const isActive = offset === 0;

                  return (
                    <button
                      type="button"
                      key={`${active}-${member.id}-${offset}`}
                      onClick={() => goTo(index, offset)}
                      className={`group relative w-full overflow-hidden rounded-[1.25rem] text-left shadow-card ring-1 transition-[transform,box-shadow,ring-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] ${
                        isActive
                          ? "min-h-[318px] bg-vet-deepTeal ring-[#F47A27]/70 shadow-lift"
                          : "min-h-[274px] bg-vet-cream ring-vet-deepTeal/10 hover:-translate-y-1 hover:ring-[#F47A27]/45"
                      }`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {isActive ? (
                        <div className="grid min-h-[318px] grid-cols-[0.9fr_1.1fr]">
                          <div className="relative min-h-[318px] overflow-hidden bg-vet-aqua/[0.14]">
                            <div className="absolute left-[10%] top-[10%] h-[62%] w-[82%] rounded-full bg-vet-cream" aria-hidden="true" />
                            <div className="absolute inset-x-0 bottom-0 top-3">
                              <TeamPortrait image={member.image} name={member.name} />
                            </div>
                            <div className="absolute bottom-5 left-5 h-1 w-10 rounded-full bg-[#F47A27]" aria-hidden="true" />
                          </div>

                          <div className="flex min-w-0 flex-col justify-center p-5 text-white xl:p-6">
                            <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-vet-aqua">
                              {member.verified ? "VERIFIED PROFILE" : "PROFILE PREVIEW"}
                            </p>
                            <h3 className="mt-2 text-[clamp(1.55rem,2vw,2.15rem)] leading-tight text-white">{member.name}</h3>
                            <p className="mt-1 text-[15.5px] font-semibold text-vet-cream/85">{member.role}</p>
                            <p className="mt-4 line-clamp-4 text-[15.5px] leading-6 text-vet-cream/80">{member.bio}</p>

                            {member.focus && (
                              <div className="mt-4 grid grid-cols-2 gap-2">
                                {member.focus.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full bg-vet-cream px-2.5 py-1.5 text-center text-[0.66rem] font-bold text-vet-deepTeal ring-1 ring-[#F47A27]/25"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="flex min-h-[274px] flex-col items-center justify-end p-4">
                          <div className={`absolute inset-x-4 top-4 h-[190px] overflow-hidden rounded-full ${member.theme} ring-1 ring-vet-deepTeal/10`}>
                            <TeamPortrait image={member.image} name={member.name} />
                          </div>
                          <div className="relative z-10 mt-auto w-full border-t border-vet-deepTeal/8 pt-3 text-center">
                            <p className="truncate text-[15.5px] font-bold text-vet-deepTeal xl:text-base">{member.name}</p>
                            {!member.verified && (
                              <p className="mt-1 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-vet-muted">Profile preview</p>
                            )}
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2" aria-label="Team slider pagination">
            {aboutTeamMembers.map((member, index) => (
              <button
                key={member.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show ${member.name}`}
                aria-current={index === active ? "true" : undefined}
                className={`h-2.5 rounded-full transition-[width,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27]/60 focus-visible:ring-offset-2 ${
                  index === active ? "w-9 bg-[#F47A27]" : "w-2.5 bg-vet-deepTeal/20 hover:bg-vet-richTeal/45"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mobile + tablet */}
        <div className="mt-7 lg:hidden">
          <div className="mx-auto mb-4 flex max-w-[760px] items-center justify-between gap-3 px-1 sm:px-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous team member"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-vet-deepTeal/15 bg-vet-cream text-vet-deepTeal shadow-card transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27]/60"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <span className="text-xs font-bold tracking-[0.22em] text-vet-deepTeal">
              {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next team member"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#F47A27]/35 bg-vet-cream text-[#F47A27] shadow-card transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27]/60"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mx-auto max-w-[760px] overflow-hidden px-1 py-1 sm:px-2">
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.article
                key={activeMember.id}
                custom={direction}
                variants={reduceMotion ? undefined : mobileVariants}
                initial={reduceMotion ? false : "enter"}
                animate="center"
                exit={reduceMotion ? undefined : "exit"}
                transition={transition}
                drag={reduceMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.08}
                dragMomentum={false}
                dragDirectionLock
                whileDrag={reduceMotion ? undefined : { scale: 0.995 }}
                onDragEnd={(_, info) => {
                  const swipePower = info.offset.x + info.velocity.x * 0.12;
                  if (swipePower <= -48) go(1);
                  if (swipePower >= 48) go(-1);
                }}
                style={{ touchAction: "pan-y" }}
                className="relative mx-auto w-full overflow-hidden rounded-[1.75rem] bg-vet-deepTeal shadow-lift ring-1 ring-[#F47A27]/55 will-change-transform md:grid md:min-h-[390px] md:grid-cols-[0.88fr_1.12fr]"
              >
                <div className="relative h-[clamp(280px,82vw,345px)] overflow-hidden bg-vet-aqua/[0.14] sm:h-[360px] md:h-auto md:min-h-[390px]">
                  <div className="absolute left-[13%] top-[8%] h-[72%] w-[74%] rounded-full bg-vet-cream md:left-[10%] md:top-[10%] md:h-[66%] md:w-[80%]" aria-hidden="true" />
                  <div className="absolute inset-x-3 bottom-0 top-3 sm:inset-x-6 md:inset-x-0 md:top-4">
                    <TeamPortrait image={activeMember.image} name={activeMember.name} />
                  </div>
                  <div className="absolute bottom-4 left-5 h-1 w-11 rounded-full bg-[#F47A27] md:bottom-5 md:left-6" aria-hidden="true" />
                </div>

                <div className="flex min-h-[285px] flex-col justify-center p-5 text-white sm:p-6 md:min-h-[390px] md:p-7">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-vet-aqua">
                    {activeMember.verified ? "VERIFIED PROFILE" : "PROFILE PREVIEW"}
                  </p>
                  <h3 className="mt-2 text-3xl leading-tight text-white sm:text-[2.2rem] md:text-[2.35rem]">{activeMember.name}</h3>
                  <p className="mt-1 text-[15.5px] font-semibold text-vet-cream/85">{activeMember.role}</p>
                  <p className="mt-4 text-[15.5px] leading-6 text-vet-cream/80 sm:text-[0.95rem] sm:leading-7">{activeMember.bio}</p>

                  {activeMember.focus && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeMember.focus.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-vet-cream px-3 py-1.5 text-[0.68rem] font-bold text-vet-deepTeal ring-1 ring-[#F47A27]/25"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <div className="mt-5 flex justify-center gap-2" aria-label="Team slider pagination">
            {aboutTeamMembers.map((member, index) => (
              <button
                key={member.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show ${member.name}`}
                aria-current={index === active ? "true" : undefined}
                className={`h-2.5 rounded-full transition-[width,background-color] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27]/60 focus-visible:ring-offset-2 ${
                  index === active ? "w-8 bg-[#F47A27]" : "w-2.5 bg-vet-deepTeal/20"
                }`}
              />
            ))}
          </div>
        </div>
      </AboutShell>
    </section>
  );
}
