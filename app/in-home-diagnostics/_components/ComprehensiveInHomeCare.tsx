"use client";

import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const careCards = [
  {
    title: "Full Health Evaluation",
    text: "A thorough in-home examination.",
    image: "/images/in-home-diagnostics/comprehensive-care/01_red_heartbeat_badge.webp",
    alt: "Heartbeat health evaluation icon",
  },
  {
    title: "Personalized Recommendations",
    text: "Tailored guidance for your pet’s unique needs.",
    image: "/images/in-home-diagnostics/comprehensive-care/02_orange_paw_badge.webp",
    alt: "Paw icon representing personalized veterinary recommendations",
  },
  {
    title: "Preventive Care Focus",
    text: "Help keep your pet healthy and comfortable.",
    image: "/images/in-home-diagnostics/comprehensive-care/03_blue_medical_shield_badge.webp",
    alt: "Medical shield icon representing preventive veterinary care",
  },
  {
    title: "Clear Next Steps",
    text: "Understand results and create a plan together.",
    image: "/images/in-home-diagnostics/comprehensive-care/04_green_document_list_icon.webp",
    alt: "Document icon representing clear next steps",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function ComprehensiveInHomeCare() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="comprehensive-care-title"
      className="relative isolate overflow-hidden bg-[#075E69] px-3 py-7 sm:px-5 sm:py-8 lg:px-8 lg:py-10"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-55" aria-hidden="true">
        <div className="absolute -left-[8%] top-[10%] h-52 w-[42%] rotate-[-8deg] rounded-[50%] bg-[#0C7480]/[.55] blur-[1px]" />
        <div className="absolute bottom-[-20%] left-[2%] h-48 w-[58%] rotate-[5deg] rounded-[50%] bg-[#0B6D78]/[.65]" />
        <div className="absolute right-[-6%] top-[-22%] h-52 w-[48%] rotate-[-5deg] rounded-[50%] bg-[#0A6974]/70" />
        <div className="absolute bottom-[-22%] right-[-3%] h-52 w-[45%] rounded-[50%] bg-[#0C707A]/[.55]" />
      </div>

      <div className="pointer-events-none absolute left-2 top-10 hidden h-44 w-24 opacity-20 lg:block" aria-hidden="true">
        <span className="absolute left-6 top-1 h-28 w-[2px] rotate-[18deg] bg-[#BFD98C]/70" />
        <span className="absolute left-2 top-6 h-14 w-8 -rotate-[28deg] rounded-[80%_20%_80%_20%] bg-[#BFD98C]/[.65]" />
        <span className="absolute left-10 top-12 h-16 w-9 rotate-[34deg] rounded-[20%_80%_20%_80%] bg-[#9FC57D]/60" />
      </div>

      <div className="relative mx-auto w-full max-w-[1760px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease }}
          className="mx-auto max-w-[1180px] px-1 text-center text-white"
        >
          <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.3em] text-[#CFEFF1] sm:text-[10px] lg:text-[11px]">
            Comprehensive In-Home Care
          </p>
          <h2
            id="comprehensive-care-title"
            className="mx-auto mt-2 max-w-[1120px] font-display text-[clamp(1.9rem,7vw,3rem)] font-semibold leading-[1] tracking-[-.025em] text-[#FFF9F1] sm:text-[clamp(2.2rem,5vw,3.15rem)] lg:text-[clamp(2.55rem,3vw,3.6rem)]"
          >
            More Than a Visit — A Complete Approach
          </h2>
          <p className="mx-auto mt-2.5 max-w-[1040px] text-[13.5px] font-medium leading-[1.5] text-white/[.88] sm:text-[13px] lg:text-[13px] lg:leading-5">
            Each in-home appointment includes a full evaluation and a personalized plan for your pet&apos;s health and well-being.
          </p>
        </motion.header>

        <div className="mt-6 grid grid-cols-2 gap-2.5 max-[360px]:grid-cols-1 sm:mt-7 sm:gap-3 lg:grid-cols-4 lg:gap-4">
          {careCards.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.46, delay: reduceMotion ? 0 : index * 0.06, ease }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="group flex min-h-[214px] min-w-0 flex-col items-center justify-start rounded-[1.15rem] border border-white/[.35] bg-[#FFFEFB] px-3 py-4 text-center shadow-[0_14px_26px_rgba(0,36,42,.16)] sm:min-h-[228px] sm:px-4 sm:py-5 lg:min-h-[244px] lg:px-5"
            >
              <motion.div
                animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
                transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 4 + index * 0.25, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
                className="relative mb-3 h-[92px] w-[92px] shrink-0 sm:h-[104px] sm:w-[104px] lg:h-[116px] lg:w-[116px]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 639px) 92px, (max-width: 1023px) 104px, 116px"
                  className="object-contain drop-shadow-[0_10px_14px_rgba(4,72,78,.12)] transition-transform duration-300 group-hover:scale-[1.05]"
                />
              </motion.div>

              <div className="flex min-w-0 w-full flex-1 flex-col items-center">
                <h3 className="mx-auto max-w-[15ch] font-display text-[1.02rem] font-semibold leading-[1.08] text-vet-deepTeal sm:text-[1.17rem] lg:text-[1.34rem]">
                  {item.title}
                </h3>
                <p className="mx-auto mt-2 max-w-[24ch] text-[12.5px] font-semibold leading-[1.45] text-vet-muted sm:text-[12px] lg:text-[12.5px]">
                  {item.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.45, delay: 0.16, ease }}
          className="mt-5 flex justify-center sm:mt-6"
        >
          <motion.div whileHover={reduceMotion ? undefined : { y: -3 }} whileTap={reduceMotion ? undefined : { scale: 0.985 }} className="w-full max-w-[320px] sm:w-auto sm:max-w-none">
            <Link
              href={bookingConfig.url}
              className="focus-ring group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-vet-orange px-6 py-3 text-[11px] font-extrabold text-white shadow-[0_12px_26px_rgba(244,122,39,.28)] transition-colors duration-300 hover:bg-vet-tangerine sm:w-auto sm:min-w-[240px] sm:text-[12px]"
            >
              Schedule a Visit
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
