"use client";

import Image from "next/image";
import {
  ClipboardCheck,
  Heart,
  PawPrint,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const cards = [
  {
    title: "Private or Communal Cremation",
    description: "Understand the difference and choose what feels right for your family.",
    image: "/images/cremation-aftercare/journey/cremation-dog-cat.webp",
    alt: "Golden retriever and cat representing pet cremation and memorial aftercare",
    icon: Heart,
    iconClass: "bg-[#63C4C8] text-white",
    cardClass: "bg-[#EAF8F7]",
  },
  {
    title: "Receive Cremated Remains",
    description: "Learn how your pet is identified and how remains are returned when private cremation is selected.",
    image: "/images/cremation-aftercare/journey/cremated-remains.webp",
    alt: "Elegant memorial urn with flowers",
    icon: Heart,
    iconClass: "bg-[#F8A35F] text-white",
    cardClass: "bg-[#FFF2DE]",
  },
  {
    title: "Memorial Keepsakes",
    description: "Explore options like paw impressions, engraving, and personalized items.",
    image: "/images/cremation-aftercare/journey/memorial-keepsakes.webp",
    alt: "Wooden paw print memorial keepsake",
    icon: PawPrint,
    iconClass: "bg-[#76B8A8] text-white",
    cardClass: "bg-[#EAF5EF]",
  },
  {
    title: "Plan Ahead",
    description: "Knowing your options now can make a difficult time a little easier later.",
    image: "/images/cremation-aftercare/journey/plan-ahead.webp",
    alt: "Checklist with heart",
    icon: ClipboardCheck,
    iconClass: "bg-[#F7A05E] text-white",
    cardClass: "bg-[#FFF0DC]",
  },
  {
    title: "Grief Support",
    description: "Access compassionate resources for you and your family when you need them.",
    image: "/images/cremation-aftercare/journey/grief-support.webp",
    alt: "Open hand supporting a heart",
    icon: Sparkles,
    iconClass: "bg-[#64BDD1] text-white",
    cardClass: "bg-[#E7F5FA]",
  },
  {
    title: "Respectful Care",
    description: "Your pet is treated with care, dignity, and respect at every step.",
    image: "/images/cremation-aftercare/journey/respectful-care.webp",
    alt: "Golden paw shield with leaves",
    icon: ShieldCheck,
    iconClass: "bg-[#F7A15E] text-white",
    cardClass: "bg-[#FFF0E5]",
  },
] as const;

export default function AftercareIntro() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="care-beyond-final-moment"
      aria-labelledby="care-beyond-final-moment-title"
      className="relative overflow-hidden bg-[#FFFDF8] py-6 sm:py-8 lg:py-16 xl:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-10 h-56 w-56 rounded-full bg-[#E8F4EF]/70 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-6 h-64 w-64 rounded-full bg-[#FFF0D9]/75 blur-xl md:blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1540px] px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid items-start gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
          <motion.header
            initial={reduceMotion ? false : { opacity: 0, y: 22 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[980px] text-center lg:text-left"
          >
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.24em] text-vet-orange sm:text-xs">
              Care Beyond the Final Moment
            </p>
            <h2
              id="care-beyond-final-moment-title"
              className="mx-auto mt-2 max-w-[18ch] font-display text-[clamp(2.6rem,8vw,4.65rem)] font-semibold leading-[.94] tracking-[-.035em] text-vet-deepTeal sm:text-[clamp(3.2rem,6vw,5rem)] lg:mx-0 lg:max-w-[14ch] lg:text-[clamp(3.6rem,4.4vw,5.35rem)]"
            >
              Care Doesn&apos;t Have to End at the Moment of Passing.
            </h2>
            <p className="mx-auto mt-3 max-w-[920px] text-[15px] font-medium leading-6 text-vet-body sm:text-[14px] sm:leading-6 lg:mx-0 lg:text-[15px] xl:text-base">
              Families may spend weeks or months thinking about treatment, comfort, hospice, quality of life, or an end-of-life decision. What happens afterward is often discussed much later. Aftercare planning gives you an opportunity to understand those choices before—or when—the time comes.
            </p>
          </motion.header>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 22, rotate: -3 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-[165px] sm:w-[190px] lg:mr-3 lg:w-[220px] xl:w-[250px]"
          >
            <Image
              src="/images/cremation-aftercare/journey/support-today.webp"
              alt="Support Today For Peace Tomorrow"
              width={1225}
              height={1236}
              sizes="(max-width: 639px) 150px, (max-width: 1023px) 175px, 250px"
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView={reduceMotion ? undefined : "show"}
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
          }}
          className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3 md:grid-cols-3 lg:mt-9 lg:gap-5"
        >
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.title}
                variants={{
                  hidden: { opacity: 0, y: 24, scale: 0.985 },
                  show: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                className={`group relative min-h-[225px] overflow-hidden rounded-[1.35rem] border border-vet-deepTeal/[.055] p-3.5 shadow-[0_16px_36px_rgba(15,70,72,.075)] transition-shadow duration-300 hover:shadow-[0_22px_46px_rgba(15,70,72,.12)] sm:min-h-[250px] sm:rounded-[1.65rem] sm:p-4 lg:min-h-[315px] lg:p-5 xl:min-h-[330px] ${card.cardClass}`}
              >
                <div className={`relative z-20 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-[0_6px_14px_rgba(18,63,61,.08)] sm:h-11 sm:w-11 ${card.iconClass}`}>
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} aria-hidden="true" />
                </div>

                <div className="pointer-events-none absolute right-[-3%] top-[2%] h-[48%] w-[58%] sm:right-[-1%] sm:top-[1%] sm:h-[54%] sm:w-[60%] lg:right-[-2%] lg:top-[2%] lg:h-[51%] lg:w-[56%]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 767px) 44vw, 28vw"
                    className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                </div>

                <div className="relative z-20 mt-[5rem] sm:mt-[6.4rem] lg:mt-[8.2rem] xl:mt-[8.8rem]">
                  <h3 className="max-w-[13ch] font-display text-[1.2rem] font-semibold leading-[1.02] text-vet-deepTeal sm:text-[1.55rem] lg:text-[1.7rem]">
                    {card.title}
                  </h3>
                  <p className="mt-2 max-w-[28ch] text-[12.5px] font-medium leading-[1.42] text-vet-body sm:text-[13px] sm:leading-[1.5] lg:text-[13px]">
                    {card.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
