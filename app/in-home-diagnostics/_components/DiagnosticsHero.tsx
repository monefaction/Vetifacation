"use client";

import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import ViewportImage from "@/components/media/ViewportImage";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

export default function DiagnosticsHero() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  const reveal = (delay = 0, y = 18) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      aria-labelledby="diagnostics-hero-title"
      className="relative isolate overflow-hidden border-b border-vet-deepTeal/10 bg-[#FFF9EF]"
    >
      {/* Soft branded visual field */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[radial-gradient(circle_at_76%_36%,rgba(84,203,209,.12),transparent_34%),radial-gradient(circle_at_8%_10%,rgba(244,122,39,.08),transparent_24%)]" />

      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }}
        animate={reduceMotion ? undefined : { opacity: 0.92, scale: 1 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -right-[13%] top-[7%] -z-20 h-[64%] w-[68%] max-lg:right-[-26%] max-lg:top-[45%] max-lg:h-[48%] max-lg:w-[128%]"
      >
        <Image
          src="/images/in-home-diagnostics/hero/soft_teal_and_cream_wave_blobs.webp"
          alt=""
          fill
          loading="eager"
          sizes="(max-width: 1023px) 128vw, 68vw"
          className="object-contain object-center"
        />
      </motion.div>

      <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-0 px-3.5 pb-0 pt-4 sm:px-5 sm:pt-6 md:px-6 md:pt-6 lg:min-h-[610px] lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:gap-2 lg:px-10 lg:py-0 xl:min-h-[650px] xl:px-12 2xl:min-h-[690px] 2xl:px-14">
        {/* Copy */}
        <div className="relative z-30 mx-auto w-full max-w-[720px] pb-2 text-center lg:mx-0 lg:pb-0 lg:pl-2 lg:text-left xl:pl-4">
          <motion.p
            {...reveal(0.05, 10)}
            className="font-subheading text-[10px] font-extrabold uppercase tracking-[.24em] text-vet-orange sm:text-[11px]"
          >
            In-Home Pet Diagnostics
          </motion.p>

          <motion.h1 id="diagnostics-hero-title" {...reveal(0.12, 18)} className="mt-2 text-vet-deepTeal">
            <span className="block font-subheading text-[13px] font-extrabold leading-5 sm:text-[14px] lg:text-[15px]">
              In-Home Pet Diagnostics for Dogs &amp; Cats
            </span>
            <span className="mx-auto mt-1.5 block max-w-[13ch] font-display text-[clamp(2.85rem,12vw,4.8rem)] font-semibold leading-[.88] tracking-[-.045em] sm:text-[clamp(3.8rem,8.5vw,5.4rem)] lg:mx-0 lg:text-[clamp(4.35rem,4.7vw,5.85rem)]">
              Clinical Answers, Without the Clinic Trip.
            </span>
          </motion.h1>

          <motion.p
            {...reveal(0.2, 16)}
            className="mx-auto mt-3.5 max-w-[650px] text-[15px] font-medium leading-6 text-vet-body sm:text-[14px] sm:leading-6 lg:mx-0 lg:max-w-[625px] lg:text-[15px] lg:leading-7"
          >
            Vetifaction brings appropriate diagnostic testing and sample collection into the home so many dogs and cats can remain in familiar surroundings while we gather the information needed to understand what may be changing.
          </motion.p>

          <motion.p
            {...reveal(0.27, 14)}
            className="mx-auto mt-2.5 max-w-[640px] text-[14.5px] font-extrabold leading-5 text-vet-deepTeal sm:text-[13px] lg:mx-0"
          >
            Useful medical information. A familiar environment. Veterinary guidance on what comes next.
          </motion.p>

          <motion.div
            {...reveal(0.34, 14)}
            className="mt-4 flex flex-col justify-center gap-3 min-[430px]:flex-row min-[430px]:flex-wrap lg:justify-start"
          >
            <motion.div whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }}>
              <Link
                href={bookingConfig.url}
                className="focus-ring group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-vet-orange px-6 py-3 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(244,122,39,.24)] transition-colors duration-300 hover:bg-vet-tangerine min-[430px]:w-auto min-[430px]:min-w-[238px]"
              >
                Book an In-Home Diagnostic Visit
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }}>
              <a
                href={phoneHref}
                aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-vet-richTeal/[.45] bg-white/[.88] px-5 py-3 text-sm font-extrabold text-vet-deepTeal shadow-[0_10px_24px_rgba(18,63,61,.08)] backdrop-blur-sm transition-colors duration-300 hover:border-vet-orange/50 hover:bg-white min-[430px]:w-auto min-[430px]:min-w-[196px]"
              >
                <Phone className="h-4 w-4 text-vet-richTeal" aria-hidden="true" />
                Call Vetifaction
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            {...reveal(0.41, 10)}
            className="mx-auto mt-3 flex max-w-[650px] items-start justify-center gap-2 text-left text-[10px] font-semibold leading-4 text-vet-muted sm:text-[11px] lg:mx-0 lg:justify-start"
          >
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vet-richTeal" aria-hidden="true" />
            <span>
              In-home veterinary care across Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, Fulshear, Houston, and Greater Houston.
            </span>
          </motion.div>
        </div>

        {/* Visual — mobile/tablet uses a normal-flow centered image so it cannot drift right. */}
        <div className="relative z-20 mx-auto w-full lg:hidden">
          <div className="relative mx-auto h-[286px] w-full sm:h-[350px] md:h-[405px]">
            <div className="absolute inset-x-0 bottom-0 flex justify-center overflow-visible">
              <motion.div
                className="relative flex w-full justify-center"
                initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.78, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.div
                  className="flex w-full justify-center"
                  animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
                  transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 6.2, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
                >
                  <ViewportImage
                    media="(max-width: 1023px)"
                    src="/images/in-home-diagnostics/hero/in-home-diagnostics-hero-vet-pitbull-cat.webp"
                    alt="Veterinary professional with a pit bull dog and cat during an in-home diagnostic visit"
                    width={1448}
                    height={1086}
                    priority
                    sizes="(max-width: 447px) 96vw, (max-width: 639px) 430px, (max-width: 767px) 570px, (max-width: 783px) 88vw, 690px"
                    className="h-auto w-[96vw] max-w-[430px] object-contain object-center sm:w-[92vw] sm:max-w-[570px] md:w-[88vw] md:max-w-[690px]"
                  />
                </motion.div>
              </motion.div>
            </div>

            <motion.div
              className="pointer-events-none absolute right-[4%] top-[2%] z-30 w-[126px] sm:right-[7%] sm:top-[4%] sm:w-[164px] md:right-[9%] md:w-[184px]"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ViewportImage
                media="(max-width: 1023px)"
                src="/images/in-home-diagnostics/hero/same_great_care_at_home_badge.webp"
                alt="Same Great Care. Right at Home."
                width={1448}
                height={1086}
                sizes="(max-width: 639px) 126px, (max-width: 767px) 164px, 184px"
                className="h-auto w-full object-contain"
              />
            </motion.div>
          </div>
        </div>

        {/* Desktop visual kept separate so mobile centering cannot be affected by desktop offsets. */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 34, scale: 0.965 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 hidden min-h-[610px] w-full lg:block xl:min-h-[650px] 2xl:min-h-[690px]"
        >
          <div className="absolute bottom-[-1%] right-[-6%] h-[93%] w-[106%] xl:right-[-3%]">
            <motion.div
              className="relative h-full w-full"
              animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -5, 0] }}
              transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 6.2, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
            >
              <ViewportImage
                media="(min-width: 1024px)"
                src="/images/in-home-diagnostics/hero/in-home-diagnostics-hero-vet-pitbull-cat.webp"
                alt="Veterinary professional with a pit bull dog and cat during an in-home diagnostic visit"
                fill
                priority
                sizes="(max-width: 1279px) 56vw, 52vw"
                className="object-contain object-center object-bottom drop-shadow-[0_24px_36px_rgba(0,78,87,.12)]"
              />
            </motion.div>
          </div>

          <motion.div
            className="pointer-events-none absolute right-[1%] top-[13%] z-30 w-[205px] xl:right-[3%] xl:w-[225px]"
            animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -7, 0], rotate: [0, 1.2, 0] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 5.1, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <ViewportImage
              media="(min-width: 1024px)"
              src="/images/in-home-diagnostics/hero/same_great_care_at_home_badge.webp"
              alt="Same Great Care. Right at Home."
              width={1448}
              height={1086}
              sizes="(max-width: 1279px) 205px, 225px"
              className="h-auto w-full object-contain"
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="absolute right-[10%] top-[3%] z-20 h-14 w-14"
            animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -6, 0], rotate: [0, 7, 0] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 4.8, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/images/in-home-diagnostics/hero/glossy_heart_of_pets_emblem.webp"
              alt=""
              fill
              sizes="56px"
              className="object-contain"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
