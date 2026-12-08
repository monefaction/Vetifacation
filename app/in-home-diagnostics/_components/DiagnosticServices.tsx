"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import useMobileAnimationReduction from "@/hooks/useMobileAnimationReduction";

const services = [
  {
    title: "Comprehensive Blood Work",
    summary: "CBC, chemistry, wellness screening, and follow-up testing.",
    image: "/images/in-home-diagnostics/services/01_blood_collection_tubes.webp",
    alt: "Veterinary blood collection tubes",
    tone: "bg-[#FFF8F0]",
  },
  {
    title: "Kidney & Liver Monitoring",
    summary: "Assess kidney and liver values and track meaningful changes.",
    image: "/images/in-home-diagnostics/services/02_liver_kidney_anatomy.webp",
    alt: "Kidney and liver anatomy illustration",
    tone: "bg-[#FFF9F2]",
  },
  {
    title: "Thyroid & Hormonal Testing",
    summary: "Evaluate or monitor endocrine conditions when appropriate.",
    image: "/images/in-home-diagnostics/services/03_thyroid_hormone_testing.webp",
    alt: "Thyroid and hormone testing illustration",
    tone: "bg-[#FFF8F0]",
  },
  {
    title: "Urinalysis",
    summary: "Urinary health, hydration, kidney function, and metabolic clues.",
    image: "/images/in-home-diagnostics/services/04_urine_specimen_cup.webp",
    alt: "Veterinary urine specimen cup",
    tone: "bg-[#FFF9F2]",
  },
  {
    title: "Fecal & Parasite Testing",
    summary: "Selected fecal screening for gastrointestinal or parasite concerns.",
    image: "/images/in-home-diagnostics/services/05_fecal_sample.webp",
    alt: "Veterinary fecal sample illustration",
    tone: "bg-[#FFF8F0]",
  },
  {
    title: "Heartworm Screening",
    summary: "Appropriate testing for preventive or diagnostic care when indicated.",
    image: "/images/in-home-diagnostics/services/06_anatomical_heart.webp",
    alt: "Anatomical heart representing heartworm screening",
    tone: "bg-[#FFF9F2]",
  },
  {
    title: "Ear & Skin Sampling",
    summary: "Selected swabs, cytology, scrapings, and related samples.",
    image: "/images/in-home-diagnostics/services/07_dog_ear_health.webp",
    alt: "Dog ear representing ear and skin sampling",
    tone: "bg-[#FFF8F0]",
  },
  {
    title: "Fine-Needle Aspirates",
    summary: "Selected lumps or masses may be suitable for fine-needle sampling.",
    image: "/images/in-home-diagnostics/services/08_fine_needle_cytology.webp",
    alt: "Fine-needle cytology illustration",
    tone: "bg-[#FFF9F2]",
  },
  {
    title: "Selected Diagnostic Tissue Sampling",
    summary: "Some samples may be possible at home when appropriate and safe.",
    image: "/images/in-home-diagnostics/services/09_lung_tissue_slices.webp",
    alt: "Diagnostic tissue sampling illustration",
    tone: "bg-[#FFF8F0]",
  },
  {
    title: "Selected Screening Ultrasound",
    summary: "Screening ultrasound may be available for appropriate patients.",
    image: "/images/in-home-diagnostics/services/10_ultrasound_machine_and_probe.webp",
    alt: "Ultrasound machine and probe",
    tone: "bg-[#FFF9F2]",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function DiagnosticServices() {
  const reduceMotion = useReducedMotion();
  const reduceMobileMotion = useMobileAnimationReduction();

  return (
    <section
      aria-labelledby="diagnostic-services-title"
      className="relative overflow-hidden border-b border-vet-deepTeal/10 bg-[#FFFCF7] px-3 py-6 sm:px-5 sm:py-7 lg:px-8 lg:py-9"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(84,203,209,.055),transparent_30%),radial-gradient(circle_at_10%_100%,rgba(244,122,39,.035),transparent_24%)]" />

      <div className="relative mx-auto w-full max-w-[1780px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.55 }}
          transition={{ duration: 0.55, ease }}
          className="mx-auto max-w-[1180px] text-center"
        >
          <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.24em] text-vet-orange sm:text-[10px] lg:text-[11px]">
            Diagnostic Services
          </p>

          <h2
            id="diagnostic-services-title"
            className="mx-auto mt-1.5 max-w-[1080px] font-display text-[clamp(1.9rem,6vw,3rem)] font-semibold leading-[.98] tracking-[-.025em] text-vet-deepTeal lg:text-[clamp(2.3rem,2.7vw,3.25rem)]"
          >
            Professional Testing, Without Turning Your Living Room Into a Clinic.
          </h2>

          <p className="mx-auto mt-2.5 max-w-[1120px] text-[13.5px] font-medium leading-[1.45] text-vet-body sm:text-[13px] lg:text-[13px] lg:leading-5">
            The exact diagnostic plan depends on the reason for the visit, your pet&apos;s condition, and what can be performed safely in the home.
          </p>
        </motion.header>

        <div className="mt-11 grid grid-cols-2 gap-x-2.5 gap-y-5 sm:mt-12 sm:grid-cols-3 sm:gap-x-3 sm:gap-y-6 lg:mt-14 lg:grid-cols-5 lg:gap-x-3.5 lg:gap-y-6">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.32 }}
              transition={{ duration: 0.44, delay: reduceMotion ? 0 : index * 0.045, ease }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              className={`${service.tone} group relative flex min-h-[205px] flex-col items-center overflow-hidden rounded-[1rem] border border-[#E9DED0] px-2.5 pb-3.5 pt-3 text-center shadow-[0_10px_24px_rgba(29,77,73,.06)] sm:min-h-[222px] sm:px-3 sm:pb-4 sm:pt-3.5 ${index === services.length - 1 ? "sm:col-start-2 lg:col-start-auto" : ""} lg:min-h-[238px] lg:px-3.5 lg:pb-[18px] lg:pt-4`}
            >
              <div className="pointer-events-none absolute inset-x-4 bottom-0 h-[42%] rounded-full bg-white/[.45] blur-lg md:blur-2xl" />

              <motion.div
                animate={reduceMotion || reduceMobileMotion ? undefined : { y: [0, -3, 0] }}
                transition={reduceMotion || reduceMobileMotion ? undefined : { duration: 4.6 + index * 0.12, repeat: reduceMobileMotion ? 0 : Infinity, ease: "easeInOut" }}
                className="relative z-20 h-[88px] w-full max-w-[138px] shrink-0 drop-shadow-[0_10px_14px_rgba(29,77,73,.12)] sm:h-[98px] sm:max-w-[152px] lg:h-[108px] lg:max-w-[166px]"
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 639px) 140px, (max-width: 1023px) 160px, 180px"
                  className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </motion.div>

              <div className="relative z-10 mt-2 flex min-w-0 flex-1 flex-col items-center justify-start sm:mt-2.5 lg:mt-3">
                <h3 className="max-w-[95%] font-display text-[13px] font-semibold leading-[1.08] text-vet-deepTeal sm:text-[14px] lg:text-[15px]">
                  {service.title}
                </h3>
                <p className="mt-1.5 max-w-[94%] text-[12px] font-semibold leading-[1.36] text-vet-muted sm:mt-2 sm:text-[12px] lg:text-[12px]">
                  {service.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mx-auto mt-5 max-w-[1050px] text-center text-[12.5px] font-semibold leading-[1.45] text-vet-muted sm:text-[12.5px] lg:mt-6 lg:text-[13px]"
        >
          Not every service is appropriate for every patient. The safest and most useful diagnostic plan is determined case by case.
        </motion.p>
      </div>
    </section>
  );
}
