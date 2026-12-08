"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";
import { contactConfig } from "@/config/contact";

const cardMotion = {
  hidden: { opacity: 0, y: 26, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AftercareSupportCards() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-label="Memorial, grief support, and aftercare help"
      className="relative overflow-hidden bg-[#FFFBF3] py-5 sm:py-6 lg:py-9 xl:py-10"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-vet-deepTeal/10" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-12 h-60 w-60 rounded-full bg-[#FDE8D7]/50 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 bottom-4 h-60 w-60 rounded-full bg-[#DDF4EE]/50 blur-xl md:blur-3xl" />

      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView={reduceMotion ? undefined : "show"}
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
        }}
        className="relative z-10 mx-auto grid w-full max-w-[1480px] gap-3 px-4 sm:gap-4 sm:px-6 md:grid-cols-3 lg:gap-5 lg:px-8 xl:px-10"
      >
        <motion.article
          variants={reduceMotion ? undefined : cardMotion}
          whileHover={reduceMotion ? undefined : { y: -6 }}
          id="memorial-options"
          className="group flex min-h-[330px] flex-col overflow-hidden rounded-[1.5rem] border border-[#F3D9BF] bg-[linear-gradient(145deg,#FFF1E2_0%,#FFF8F0_100%)] p-4 shadow-[0_16px_34px_rgba(115,70,30,.08)] sm:min-h-[350px] sm:p-5 lg:min-h-[420px] lg:rounded-[1.7rem] lg:p-5"
        >
          <motion.div
            animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -5, 0], rotate: [0, -1.2, 0] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 5.4, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
            className="relative mx-auto h-[125px] w-full max-w-[250px] sm:h-[135px] lg:h-[132px]"
          >
            <Image
              src="/images/cremation-aftercare/support-cards/memorial-options.webp"
              alt="Pet memorial urn with paw-print keepsake and flowers"
              fill
              sizes="(max-width: 767px) 75vw, 30vw"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
            />
          </motion.div>

          <div className="mt-2 flex flex-1 flex-col">
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.18em] text-[#B8733A] sm:text-[11px]">
              Honor Their Memory
            </p>
            <h3 className="mt-1.5 font-display text-[1.7rem] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal sm:text-[1.85rem] lg:text-[2rem]">
              Memorial Options
            </h3>
            <p className="mt-2 max-w-[34ch] text-[15px] font-medium leading-[1.5] text-vet-body sm:text-sm">
              Create a lasting tribute with personalized keepsakes, paw impressions, engravings, photographs, and more.
            </p>

            <a
              href="https://view.publitas.com/96048/3055022/pdfs/e51cfda4-ff9a-4653-a1f8-80d2a52f1727.pdf?response-content-disposition=attachment%3B+filename%2A%3DUTF-8%27%27Gateway%2520Services%2520-%2520Place%2520holder%2520for%2520unpriced%2520round%2520white%2520paw%2520print%2520catalog.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pet Memorial and Aftercare Products — open PDF catalog in a new tab"
              className="focus-ring mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-vet-richTeal px-4 py-3 text-center text-[13px] font-extrabold leading-snug text-white shadow-[0_10px_22px_rgba(14,107,105,.18)] transition hover:-translate-y-0.5 hover:bg-vet-deepTeal sm:text-[14px]"
            >
              <span>Pet Memorial and Aftercare Products</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            <p className="text-xs leading-relaxed text-vet-body">
              Catalog not opening? <a href="https://www.gatewayservicesinc.com/gateway-for-families" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">Gateway family resources</a> or <Link href="/contact" className="font-semibold underline underline-offset-2">ask Vetifaction about memorial options</Link>.
            </p>
          </div>
        </motion.article>

        <motion.article
          variants={reduceMotion ? undefined : cardMotion}
          whileHover={reduceMotion ? undefined : { y: -6 }}
          id="grief-support"
          className="group flex min-h-[330px] flex-col overflow-hidden rounded-[1.5rem] border border-[#CDE8F2] bg-[linear-gradient(145deg,#E9F8FE_0%,#F5FBFF_100%)] p-4 shadow-[0_16px_34px_rgba(46,95,118,.08)] sm:min-h-[350px] sm:p-5 lg:min-h-[420px] lg:rounded-[1.7rem] lg:p-5"
        >
          <motion.div
            animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -6, 0], scale: [1, 1.012, 1] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 5.1, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.35 }}
            className="relative mx-auto h-[125px] w-full max-w-[250px] sm:h-[135px] lg:h-[132px]"
          >
            <Image
              src="/images/cremation-aftercare/support-cards/grief-support.webp"
              alt="Open hand holding a warm heart"
              fill
              sizes="(max-width: 767px) 75vw, 30vw"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
            />
          </motion.div>

          <div className="mt-2 flex flex-1 flex-col">
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.18em] text-vet-orange sm:text-[11px]">
              You Are Not Alone
            </p>
            <h3 className="mt-1.5 font-display text-[1.7rem] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal sm:text-[1.85rem] lg:text-[2rem]">
              Grief Support
            </h3>
            <p className="mt-2 max-w-[34ch] text-[15px] font-medium leading-[1.5] text-vet-body sm:text-sm">
              Helpful resources and compassionate guidance can support you and your family as you move through loss.
            </p>

            <Link
              href="#grief-support"
              className="focus-ring mt-auto inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-vet-richTeal/45 bg-white/65 px-4 py-2.5 text-[13px] font-extrabold text-vet-deepTeal transition hover:-translate-y-0.5 hover:bg-white"
            >
              View Resources
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.article>

        <motion.article
          variants={reduceMotion ? undefined : cardMotion}
          whileHover={reduceMotion ? undefined : { y: -6 }}
          className="group flex min-h-[330px] flex-col overflow-hidden rounded-[1.5rem] border border-[#CFE6DE] bg-[linear-gradient(145deg,#EAF8F2_0%,#F8FCF9_100%)] p-4 shadow-[0_16px_34px_rgba(26,94,83,.09)] sm:min-h-[350px] sm:p-5 lg:min-h-[420px] lg:rounded-[1.7rem] lg:p-5"
        >
          <motion.div
            animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -5, 0], rotate: [0, 1.2, 0] }}
            transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 5.2, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut", delay: 0.6 }}
            className="relative mx-auto h-[125px] w-full max-w-[240px] sm:h-[135px] lg:h-[132px]"
          >
            <Image
              src="/images/cremation-aftercare/support-cards/questions.webp"
              alt="Conversation bubbles with paw-print symbols"
              fill
              sizes="(max-width: 767px) 70vw, 28vw"
              className="object-contain transition-transform duration-500 group-hover:scale-[1.025]"
            />
          </motion.div>

          <div className="mt-2 flex flex-1 flex-col">
            <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.18em] text-vet-richTeal sm:text-[11px]">
              Here When You Need Us
            </p>
            <h3 className="mt-1.5 max-w-[13ch] font-display text-[1.65rem] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal sm:text-[1.8rem] lg:text-[1.95rem]">
              Have Questions? We Are Here for You.
            </h3>
            <p className="mt-2 max-w-[35ch] text-[15px] font-medium leading-[1.5] text-vet-body sm:text-sm">
              Every journey is different. Our team can help you understand available choices and coordinate aftercare with compassion and care.
            </p>

            <div className="mt-auto grid gap-2 pt-4">
              <Link
                href="/contact"
                className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-vet-orange px-4 py-2.5 text-[13px] font-extrabold text-white shadow-[0_10px_22px_rgba(244,122,39,.2)] transition hover:-translate-y-0.5 hover:bg-[#E96D1A]"
              >
                Discuss Aftercare Options
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={contactConfig.phoneHref}
                className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-vet-richTeal/50 bg-white/70 px-4 py-2.5 text-[13px] font-extrabold text-vet-deepTeal transition hover:-translate-y-0.5 hover:bg-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {contactConfig.phone}
              </a>
            </div>
          </div>
        </motion.article>
      </motion.div>
    </section>
  );
}
