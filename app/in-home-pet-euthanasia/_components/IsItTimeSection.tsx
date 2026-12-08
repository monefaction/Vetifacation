"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const cards = [
  {
    title: "Pain or Distress",
    text: "Discomfort that is becoming harder to control or interfering with rest.",
    icon: "/images/in-home-pet-euthanasia/is-it-time/heart-ecg.webp",
    bg: "#FFF2ED",
    border: "#F8DED3",
  },
  {
    title: "Breathing",
    text: "New or worsening difficulty breathing or inability to settle comfortably.",
    icon: "/images/in-home-pet-euthanasia/is-it-time/lungs.webp",
    bg: "#EAF9F7",
    border: "#CFEDEA",
  },
  {
    title: "Eating & Drinking",
    text: "Persistent decline in appetite, hydration, or ability to eat comfortably.",
    icon: "/images/in-home-pet-euthanasia/is-it-time/pet-bowl.webp",
    bg: "#FFF7EA",
    border: "#F3E4CA",
  },
  {
    title: "Mobility",
    text: "Increasing difficulty standing, walking, toileting, or reaching important areas.",
    icon: "/images/in-home-pet-euthanasia/is-it-time/dog-mobility.webp",
    bg: "#FFF3EC",
    border: "#F4DDD2",
  },
  {
    title: "Engagement",
    text: "Less interest in family, affection, favorite activities, or familiar routines.",
    icon: "/images/in-home-pet-euthanasia/is-it-time/paw-blue.webp",
    bg: "#EDF7FF",
    border: "#D5EAF7",
  },
  {
    title: "More Difficult Days",
    text: "A growing pattern of days where discomfort or distress outweighs periods of comfort.",
    icon: "/images/in-home-pet-euthanasia/is-it-time/calendar-teal.webp",
    bg: "#EFF9F4",
    border: "#D4EBE0",
  },
] as const;

export default function IsItTimeSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="is-it-time" className="relative overflow-hidden bg-[#FFFCF7] px-3 py-9 sm:px-5 sm:py-10 lg:px-8 lg:py-11">
      <div className="mx-auto max-w-[1500px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1060px] text-center"
        >
          <div className="mb-2 flex items-center justify-center gap-2 text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-[#F45B24] sm:text-xs">
            <span className="h-px w-8 bg-[#F45B24]" aria-hidden="true" />
            When the Answer Isn&apos;t Clear
            <span className="h-px w-8 bg-[#F45B24]" aria-hidden="true" />
          </div>

          <h2 className="font-display text-[2rem] font-semibold leading-[0.98] tracking-[-0.025em] text-[#0F4C79] sm:text-[2.65rem] lg:text-[3.15rem]">
            <span className="block">Sometimes the First Question Isn&apos;t “Is It Time?”</span>
            <span className="mt-1 block text-[#F45B24]">It&apos;s “How Do I Know?”</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[920px] text-[16px] font-medium leading-[1.45] text-[#2A6176] sm:text-[0.98rem] lg:text-[1rem]">
            There is rarely one single sign that makes an end-of-life decision simple. Instead, families may begin noticing changes in comfort, mobility, appetite, breathing, rest, interaction, or the ability to enjoy normal routines.
          </p>
          <p className="mt-1.5 text-[15px] font-bold text-[#507485] sm:text-[0.88rem]">Things worth discussing can include:</p>
        </motion.div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:gap-4">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.045, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="group flex min-h-[184px] flex-col items-center justify-start rounded-[22px] border px-3 pb-4 pt-3 text-center shadow-[0_12px_26px_rgba(16,74,91,.06)] sm:min-h-[192px] sm:px-4 sm:pb-5 lg:min-h-[200px] lg:rounded-[26px]"
              style={{ backgroundColor: card.bg, borderColor: card.border }}
            >
              <div className="relative h-[62px] w-[62px] sm:h-[68px] sm:w-[68px] lg:h-[74px] lg:w-[74px]">
                <Image
                  src={card.icon}
                  alt=""
                  fill
                  sizes="74px"
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-1.5 font-display text-[1.08rem] font-semibold leading-[1.02] text-[#0F4C79] sm:text-[1.22rem] lg:text-[1.36rem]">
                {card.title}
              </h3>
              <p className="mt-2 text-[14.5px] font-medium leading-[1.32] text-[#2A6176] sm:text-[13px] lg:text-[0.84rem]">
                {card.text}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="relative mx-auto mt-4 flex max-w-[1160px] items-center justify-center overflow-hidden rounded-[24px] border border-[#F2DFC0] bg-[#FFF6E8] px-4 py-3 shadow-[0_10px_22px_rgba(130,94,42,.08)] sm:px-6 sm:py-3.5"
        >
          <div className="relative z-10 flex items-center gap-3 text-left sm:gap-4">
            <Image
              src="/images/in-home-pet-euthanasia/is-it-time/paw-orange.webp"
              alt=""
              width={60}
              height={60} sizes="48px"
              className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
            />
            <div>
              <p className="font-display text-[1rem] font-semibold leading-tight text-[#0F4C79] sm:text-[1.18rem] lg:text-[1.28rem]">
                Not every one of these signs means euthanasia is the right decision.
              </p>
              <p className="mt-0.5 text-[14.5px] font-medium leading-[1.35] text-[#2A6176] sm:text-[13px] lg:text-[0.86rem]">
                A quality-of-life consultation can help you understand what your pet is experiencing, what options may still be available, and what questions are worth considering.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-4 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
          <Link
            href="/contact"
            className="focus-ring inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#F45B24] px-5 py-2.5 text-[0.82rem] font-extrabold text-white shadow-[0_10px_22px_rgba(244,91,36,.2)] transition hover:-translate-y-0.5 hover:bg-[#F47A27] sm:min-w-[230px] sm:text-[0.88rem]"
          >
            <span aria-hidden="true" className="text-lg">♡</span>
            I&apos;m Not Sure If It&apos;s Time
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/hospice-palliative-care"
            className="focus-ring inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#F47A27]/55 bg-white px-5 py-2.5 text-[0.82rem] font-extrabold text-[#0F4C79] shadow-sm transition hover:-translate-y-0.5 hover:border-[#F47A27] sm:min-w-[250px] sm:text-[0.88rem]"
          >
            <span aria-hidden="true" className="text-base text-[#2E82D8]">✦</span>
            Explore Hospice &amp; Palliative Care
          </Link>
        </div>
      </div>
    </section>
  );
}
