"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { contactConfig } from "@/config/contact";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const trustPoints = [
  {
    label: "Compassionate Guidance",
    icon: "/images/cremation-aftercare/hero/compassionate-guidance-heart.webp",
  },
  {
    label: "Clear Information",
    icon: "/images/cremation-aftercare/hero/clear-information-paw.webp",
  },
  {
    label: "Support Every Step",
    icon: "/images/cremation-aftercare/hero/support-every-step-leaf.webp",
  },
] as const;

export default function AftercareHero() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  const reveal = (delay = 0, y = 20) => ({
    initial: reduceMotion ? false : { opacity: 0, y },
    animate: reduceMotion ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      aria-labelledby="cremation-aftercare-title"
      className="relative isolate overflow-hidden border-b border-vet-deepTeal/10 bg-[#FFF9EF]"
    >
      {/* Peaceful home backdrop. */}
      <motion.div
        className="pointer-events-none absolute inset-0 -z-30"
        initial={reduceMotion ? false : { opacity: 0, scale: 1.025 }}
        animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/images/cremation-aftercare/hero/cozy-room-background.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_50%] sm:object-[60%_50%]"
        />

        {/* Mobile needs more copy contrast; desktop keeps the visual open on the right. */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,249,239,.98)_0%,rgba(255,249,239,.95)_43%,rgba(255,249,239,.58)_68%,rgba(255,249,239,.16)_100%)] lg:hidden" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,#FFF9EF_0%,#FFF9EF_35%,rgba(255,249,239,.95)_46%,rgba(255,249,239,.48)_62%,rgba(255,249,239,.12)_100%)] lg:block" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,.16)_0%,transparent_30%,rgba(255,249,239,.14)_100%)]" />
      </motion.div>

      <div aria-hidden="true" className="pointer-events-none absolute -left-28 -top-32 -z-20 h-72 w-72 rounded-full bg-[#F4C85A]/16 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[46%] top-[7%] -z-20 hidden h-40 w-40 rounded-full bg-[#9BDBD6]/12 blur-xl md:blur-3xl lg:block" />

      <div className="relative mx-auto grid w-full max-w-[1560px] grid-cols-1 gap-1 px-3.5 pb-0 pt-4 sm:gap-2 sm:px-5 sm:pt-6 md:px-6 md:pt-6 lg:min-h-[650px] lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-2 lg:px-10 lg:py-0 xl:min-h-[700px] xl:px-12 2xl:min-h-[740px] 2xl:px-14">
        {/* Copy */}
        <div className="relative z-30 mx-auto w-full max-w-[690px] text-center lg:mx-0 lg:pl-3 lg:text-left xl:pl-5">
          <motion.p
            {...reveal(0.08, 12)}
            className="font-subheading text-[10px] font-extrabold uppercase tracking-[.25em] text-vet-orange sm:text-xs"
          >
            Cremation &amp; Aftercare
          </motion.p>

          <motion.h1
            {...reveal(0.16, 22)}
            id="cremation-aftercare-title"
            className="mx-auto mt-2 max-w-[14ch] font-display text-[clamp(2.8rem,11vw,4.65rem)] font-semibold leading-[.89] tracking-[-.04em] text-vet-deepTeal sm:text-[clamp(3.7rem,8vw,5.1rem)] lg:mx-0 lg:text-[clamp(4.2rem,4.55vw,5.7rem)] xl:max-w-[12.8ch]"
          >
            <span className="block text-[#3E4745]">The Goodbye Matters.</span>
            <span className="mt-1 block text-vet-deepTeal">What Happens Afterward Matters Too.</span>
          </motion.h1>

          <motion.p
            {...reveal(0.24, 18)}
            className="mx-auto mt-3.5 max-w-[620px] text-[15px] font-medium leading-6 text-vet-body sm:text-[14px] sm:leading-6 lg:mx-0 lg:max-w-[590px] lg:text-[15px] xl:text-base"
          >
            When a beloved pet passes away, families are often asked to make unfamiliar decisions during an already emotional time. Vetifaction helps you understand your options and coordinate the next steps with clarity, dignity, and compassion.
          </motion.p>

          <motion.div
            {...reveal(0.32, 16)}
            className="mt-4 flex flex-col justify-center gap-3 min-[430px]:flex-row min-[430px]:flex-wrap lg:justify-start"
          >
            <motion.div whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }}>
              <Link
                href="/contact?intent=cremation-aftercare"
                className="focus-ring group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-vet-orange px-6 py-3 text-sm font-extrabold text-white shadow-[0_14px_30px_rgba(244,122,39,.24)] transition-colors duration-300 hover:bg-vet-tangerine min-[430px]:w-auto min-[430px]:min-w-[225px]"
              >
                Discuss Aftercare Options
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }}>
              <a
                href={phoneHref}
                aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-vet-richTeal/45 bg-white/88 px-5 py-3 text-sm font-extrabold text-vet-deepTeal shadow-[0_10px_24px_rgba(18,63,61,.08)] backdrop-blur-sm transition-colors duration-300 hover:border-vet-orange/50 hover:bg-white min-[430px]:w-auto min-[430px]:min-w-[205px]"
              >
                <Phone className="h-4 w-4 text-vet-richTeal" aria-hidden="true" />
                Call {contactConfig.phone.replace("+1 ", "")}
              </a>
            </motion.div>
          </motion.div>

          <motion.p
            {...reveal(0.4, 12)}
            className="mx-auto mt-2.5 max-w-[560px] text-[13.5px] font-semibold leading-5 text-vet-muted sm:text-xs lg:mx-0"
          >
            Planning ahead is optional. Asking questions is always appropriate.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "show"}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.09, delayChildren: 0.44 } },
            }}
            className="mx-auto mt-3.5 grid max-w-[620px] grid-cols-1 gap-2.5 min-[390px]:grid-cols-3 sm:mt-6 lg:mx-0 lg:mt-7"
          >
            {trustPoints.map((item) => (
              <motion.div
                key={item.label}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                whileHover={reduceMotion ? undefined : { y: -3, scale: 1.015 }}
                className="flex min-h-[58px] items-center justify-center gap-2 rounded-2xl border border-vet-deepTeal/[.08] bg-white/78 px-2.5 py-2.5 text-left shadow-[0_8px_18px_rgba(18,63,61,.045)] backdrop-blur-sm sm:px-3 lg:justify-start lg:border-transparent lg:bg-transparent lg:px-0 lg:shadow-none"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={1254}
                  height={1254}
                  aria-hidden="true"
                  sizes="36px"
                  className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
                />
                <span className="max-w-[8.5rem] text-[10px] font-bold leading-[1.18] text-vet-deepTeal sm:text-[11px]">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Visual stage */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 34, scale: 0.97 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mx-auto min-h-[280px] w-full max-w-[700px] sm:min-h-[330px] sm:max-w-[820px] md:min-h-[370px] lg:min-h-[650px] lg:max-w-none xl:min-h-[700px] 2xl:min-h-[740px]"
        >
          <motion.div
            className="absolute bottom-[-2%] left-1/2 h-[108%] w-[108%] -translate-x-1/2 sm:bottom-[-2%] sm:h-[108%] sm:w-[104%] md:h-[108%] md:w-[102%] lg:bottom-[-1%] lg:left-auto lg:right-[-7%] lg:h-[88%] lg:w-[108%] lg:translate-x-0 xl:right-[-5%]"
            animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -5, 0] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 6.5, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/images/cremation-aftercare/hero/dog-cat-resting.webp"
              alt="Golden retriever and cat resting together on a soft cream blanket in a peaceful home"
              fill
              priority
              sizes="(max-width: 639px) 108vw, (max-width: 1023px) 104vw, 57vw"
              className="object-contain object-center drop-shadow-[0_24px_34px_rgba(61,67,50,.12)] lg:object-bottom"
            />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute right-[2%] top-[0%] z-20 w-[118px] rotate-[-5deg] sm:right-[7%] sm:top-[3%] sm:w-[165px] lg:right-[5%] lg:top-[5%] lg:w-[190px] xl:right-[7%] xl:w-[215px]"
            animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -7, 0], rotate: [-5, -3.8, -5] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 4.8, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.7 }}
          >
            <Image
              src="/images/cremation-aftercare/hero/more-good-days-badge.webp"
              alt="More Good Days. Same Love."
              width={1448}
              height={1086}
              sizes="(max-width: 639px) 130px, 215px"
              className="h-auto w-full object-contain drop-shadow-[0_12px_20px_rgba(18,63,61,.08)]"
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="absolute left-[2%] top-[6%] h-10 w-10 rotate-[-12deg] opacity-35 sm:h-12 sm:w-12 lg:left-[6%] lg:top-[12%] lg:h-16 lg:w-16"
            animate={reduceMotion || reduceMobileMotion ? undefined : { rotate: [-12, -5, -12], scale: [1, 1.06, 1] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 5.4, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
          >
            <Image
              src="/images/cremation-aftercare/hero/compassionate-guidance-heart.webp"
              alt=""
              fill
              sizes="64px"
              className="object-contain"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
