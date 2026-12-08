"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const symptoms = [
  {
    title: "Eating or Weight Changes",
    text: "Reduced appetite, increased appetite, unexplained weight loss, or weight gain.",
    image: "/images/in-home-diagnostics/symptoms/eating-weight.webp",
    alt: "Food bowl representing eating and weight changes",
    tone: "bg-[#FFF8EE]",
  },
  {
    title: "Drinking or Urination Changes",
    text: "Drinking more or less, urinating more often, accidents, or other urinary changes.",
    image: "/images/in-home-diagnostics/symptoms/drinking-urination.webp",
    alt: "Water droplet representing drinking and urination changes",
    tone: "bg-[#F4FBFD]",
  },
  {
    title: "Digestive Changes",
    text: "Vomiting, diarrhea, stool changes, or persistent gastrointestinal concerns.",
    image: "/images/in-home-diagnostics/symptoms/digestive.webp",
    alt: "Stomach representing digestive changes",
    tone: "bg-[#FFF5EE]",
  },
  {
    title: "Energy or Behavior Changes",
    text: "Unusual tiredness, hiding, restlessness, reduced interaction, or a change in normal routine.",
    image: "/images/in-home-diagnostics/symptoms/energy-behavior.webp",
    alt: "Resting dog representing energy and behavior changes",
    tone: "bg-[#F8F6EE]",
  },
  {
    title: "Mobility or Comfort Changes",
    text: "Stiffness, difficulty rising, reduced activity, or other changes in movement.",
    image: "/images/in-home-diagnostics/symptoms/mobility-comfort.webp",
    alt: "Dog representing mobility and comfort changes",
    tone: "bg-[#FFF8EE]",
  },
  {
    title: "Ongoing Medical Monitoring",
    text: "A chronic condition, medication, or previous abnormal result that requires follow-up.",
    image: "/images/in-home-diagnostics/symptoms/ongoing-monitoring.webp",
    alt: "Cat representing ongoing medical monitoring",
    tone: "bg-[#F5FAF3]",
  },
];

export default function DiagnosticsIntro() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="diagnostics-symptoms-title"
      className="relative overflow-hidden border-b border-vet-deepTeal/10 bg-[#FFFDF8] px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(84,203,209,.07),transparent_34%),radial-gradient(circle_at_5%_100%,rgba(244,122,39,.045),transparent_28%)]" />

      <div className="relative mx-auto w-full max-w-[1760px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1160px] text-center"
        >
          <p className="font-subheading text-[10px] font-extrabold uppercase tracking-[.24em] text-vet-orange sm:text-[11px]">
            From Symptoms to Answers
          </p>

          <h2
            id="diagnostics-symptoms-title"
            className="mx-auto mt-2 max-w-[1050px] font-display text-[clamp(2rem,6.8vw,3.35rem)] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal lg:text-[clamp(2.55rem,3.05vw,3.55rem)]"
          >
            An Examination Shows Us Part of the Story. Diagnostics Can Reveal More.
          </h2>

          <p className="mx-auto mt-3 max-w-[1080px] text-[14.5px] font-medium leading-5 text-vet-body sm:text-[13px] sm:leading-[1.45] lg:text-sm lg:leading-6">
            A physical examination can tell the veterinarian a great deal about a pet&apos;s condition. But many important changes happen inside the body before they are obvious from the outside. Blood, urine, stool, cytology, imaging, and other diagnostic information can help connect what a family is noticing at home with what may be happening medically.
          </p>

          <p className="mt-2 text-[11px] font-extrabold uppercase tracking-[.11em] text-vet-richTeal sm:text-[12px]">
            Testing may be useful when you notice:
          </p>
        </motion.header>

        <div className="mt-10 grid grid-cols-2 gap-x-2.5 gap-y-9 sm:mt-12 sm:gap-x-3 sm:gap-y-11 md:grid-cols-3 lg:mt-14 lg:grid-cols-6 lg:gap-x-3.5 lg:gap-y-0">
          {symptoms.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.48, delay: reduceMotion ? 0 : index * 0.055, ease: [0.22, 1, 0.36, 1] }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={`${item.tone} group relative flex min-h-[178px] flex-col items-center overflow-visible rounded-[1.2rem] border border-vet-deepTeal/10 px-2.5 pb-3 pt-[72px] text-center shadow-[0_12px_28px_rgba(18,63,61,.07)] sm:min-h-[190px] sm:px-3 sm:pb-3.5 sm:pt-[82px] lg:min-h-[202px] lg:px-3.5 lg:pb-4 lg:pt-[94px]`}
            >
              <div className="absolute left-1/2 top-0 z-10 h-[92px] w-[92px] -translate-x-1/2 -translate-y-[20%] drop-shadow-[0_12px_16px_rgba(18,63,61,.16)] sm:h-[104px] sm:w-[104px] lg:h-[116px] lg:w-[116px] xl:h-[124px] xl:w-[124px]">
                <motion.div
                  animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -4, 0] }}
                  transition={
                    reduceMotion
                      ? undefined
                      : { duration: 4.2 + index * 0.15, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }
                  }
                  className="relative h-full w-full"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 639px) 92px, (max-width: 1023px) 104px, 124px"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.06]"
                  />
                </motion.div>
              </div>

              <div className="flex min-w-0 flex-1 flex-col items-center justify-start">
                <h3 className="font-display text-[15px] font-semibold leading-[1.05] text-vet-deepTeal sm:text-[16px] lg:text-[clamp(15px,1vw,18px)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12.5px] font-semibold leading-[1.38] text-vet-muted sm:text-[12.5px] lg:text-[12.5px] xl:text-[12.5px]">
                  {item.text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mx-auto mt-4 max-w-[980px] rounded-full border border-vet-aqua/20 bg-[#F0FAF8] px-4 py-2.5 text-center text-[11px] font-extrabold leading-5 text-vet-deepTeal shadow-[0_8px_20px_rgba(18,63,61,.04)] sm:mt-5 sm:text-[12px] lg:mt-5 lg:text-[13px]"
        >
          Symptoms tell us that something may have changed. Diagnostics help us investigate what changed.
        </motion.div>
      </div>
    </section>
  );
}
