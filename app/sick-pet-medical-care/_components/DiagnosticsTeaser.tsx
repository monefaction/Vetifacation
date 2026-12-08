"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const ASSET_ROOT = "/images/sick-pet-medical-care/diagnostics-options";

const diagnostics = [
  {
    title: "Blood Work",
    description:
      "Can help investigate organ function, infection, inflammation, and other internal changes.",
    icon: "blood-work.webp",
  },
  {
    title: "Urinalysis",
    description:
      "Can help evaluate urinary tract health, kidney function, and metabolic conditions.",
    icon: "urinalysis.webp",
  },
  {
    title: "Fecal Testing",
    description:
      "Can help identify intestinal parasites or other gastrointestinal concerns.",
    icon: "fecal-testing.webp",
  },
  {
    title: "Skin / Ear Testing",
    description:
      "May include cytology, culture, or other testing for recurring skin or ear problems.",
    icon: "skin-ear-testing.webp",
  },
  {
    title: "Imaging",
    description:
      "X-rays or ultrasound may be recommended in selected cases when appropriate.",
    icon: "imaging.webp",
  },
  {
    title: "Other Diagnostics",
    description:
      "Additional tests may be recommended based on your pet’s symptoms and medical history.",
    icon: "other-diagnostics.webp",
  },
] as const;

export default function DiagnosticsTeaser() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="sick-pet-diagnostics-title"
      className="relative isolate overflow-hidden border-b border-[#164E5B]/10 bg-[#FFFCF7] px-3 py-7 sm:px-5 sm:py-8 md:px-7 lg:px-8 lg:py-9 xl:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_0%,rgba(229,248,249,.9),transparent_38%),linear-gradient(180deg,#fffdf8_0%,#fffaf2_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#F47A27]/25" />

      <div className="relative mx-auto w-full max-w-[1540px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.46, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1120px] text-center"
        >
          <div className="flex items-center justify-center gap-2.5 text-[#F15F2A]">
            <span className="h-px w-8 bg-current sm:w-10" aria-hidden="true" />
            <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.14em] sm:text-[10px] lg:text-[11px]">
              When We Need More Information
            </p>
          </div>

          <h2
            id="sick-pet-diagnostics-title"
            className="mx-auto mt-1.5 max-w-[1080px] font-display text-[clamp(1.85rem,6vw,2.85rem)] font-semibold leading-[.98] tracking-[-.025em] text-[#153F58] sm:text-[clamp(2.1rem,4.8vw,3.15rem)] lg:text-[clamp(2.35rem,2.7vw,3.2rem)]"
          >
            Sometimes the Examination Is Enough to Start.
            <span className="block">Sometimes We Need to Look Deeper.</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-[920px] text-[14.5px] font-medium leading-[1.45] text-[#4C727D] sm:text-[13px] md:text-[13.5px] lg:text-[14px]">
            Not every sick pet needs laboratory testing. When additional information could change the care plan,
            appropriate diagnostics may be recommended.
          </p>
        </motion.header>

        <div className="mt-5 grid grid-cols-1 gap-2.5 min-[390px]:grid-cols-2 sm:mt-6 sm:gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-6 xl:gap-3 2xl:gap-4">
          {diagnostics.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.42,
                delay: reduceMotion ? 0 : index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className="group flex min-h-[180px] flex-col items-center rounded-[20px] border border-[#164E5B]/10 bg-white/50 px-2.5 pb-3 pt-2.5 text-center shadow-[0_8px_20px_rgba(31,77,87,.045)] backdrop-blur-[1px] sm:min-h-[200px] sm:px-3 sm:pb-3.5 sm:pt-3 lg:min-h-[205px] lg:px-2.5 xl:px-3"
            >
              <motion.div
                animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -2, 0] }}
                transition={
                  reduceMotion
                    ? undefined
                    : { duration: 4.4 + index * 0.16, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }
                }
                className="relative h-[72px] w-[72px] sm:h-[78px] sm:w-[78px] lg:h-[82px] lg:w-[82px] xl:h-[86px] xl:w-[86px]"
              >
                <Image
                  src={`${ASSET_ROOT}/${item.icon}`}
                  alt=""
                  fill
                  sizes="86px"
                  className="object-contain drop-shadow-[0_6px_10px_rgba(20,88,96,.08)]"
                />
              </motion.div>

              <h3 className="mt-1.5 font-display text-[16px] font-semibold leading-[1.02] tracking-[-.015em] text-[#153F58] sm:text-[17px] lg:text-[17px] xl:text-[18px]">
                {item.title}
              </h3>

              <p className="mx-auto mt-1.5 max-w-[210px] text-[12.5px] font-medium leading-[1.34] text-[#4B6F79] sm:text-[12px] lg:text-[12px] xl:text-[12px]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.42, delay: reduceMotion ? 0 : 0.1 }}
          className="mx-auto mt-4 max-w-[980px] rounded-[16px] border border-[#E8DFC9] bg-[#FFF7E8] px-4 py-2.5 text-center shadow-[0_7px_18px_rgba(60,84,89,.04)] sm:px-6"
        >
          <p className="text-[13.5px] font-semibold leading-[1.4] text-[#4A6B74] sm:text-[12.5px] lg:text-[13px]">
            The examination helps determine which tests, if any, are likely to add useful information for your pet&apos;s next step.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
