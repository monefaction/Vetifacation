"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const faqs = [
  {
    question: "What is a sick pet visit?",
    answer:
      "A sick pet visit is a veterinary evaluation for a new or ongoing medical concern such as vomiting, diarrhea, appetite changes, lethargy, urinary problems, skin or ear concerns, pain, or another change from normal.",
  },
  {
    question: "Can my sick pet be examined at home?",
    answer:
      "Many stable dogs and cats can be evaluated at home. Whether home care is appropriate depends on the symptoms, severity, and overall condition of the patient.",
  },
  {
    question: "Does my pet need testing during every sick visit?",
    answer:
      "No. Testing is recommended when it is likely to provide useful information for understanding or managing the problem.",
  },
  {
    question: "Can blood work be collected during a sick pet visit?",
    answer:
      "Yes. Appropriate blood collection can often be performed at home when diagnostic testing is indicated.",
  },
  {
    question: "Can you treat vomiting or diarrhea at home?",
    answer:
      "Stable pets with gastrointestinal symptoms may be appropriate for an in-home evaluation. The veterinarian can assess the pet and determine whether supportive care, medication, testing, or hospital-level treatment is appropriate.",
  },
  {
    question: "My pet is not eating. Should I schedule a visit?",
    answer:
      "A meaningful or persistent appetite change is worth discussing with a veterinarian, particularly when accompanied by vomiting, lethargy, weight loss, pain, or other symptoms.",
  },
  {
    question: "Can urinary problems be evaluated at home?",
    answer:
      "Selected urinary concerns can be assessed at home, but difficulty passing urine or severe distress can require urgent hospital-level evaluation.",
  },
  {
    question: "Can Vetifaction evaluate skin and ear problems?",
    answer:
      "Yes. Many skin and ear concerns can begin with an in-home examination, with selected sampling or additional diagnostics when appropriate.",
  },
  {
    question: "What happens if my pet needs care that cannot be provided at home?",
    answer:
      "Vetifaction can explain why a clinic, emergency hospital, specialist, or additional diagnostic facility may be the more appropriate next step.",
  },
  {
    question: "Does Vetifaction offer sick pet visits throughout Greater Houston?",
    answer:
      "Vetifaction provides mobile veterinary care within its Greater Houston service area, including Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, Fulshear, and Houston.",
  },
] as const;

function FaqItem({
  index,
  question,
  answer,
  open,
  onToggle,
  reduceMotion,
}: {
  index: number;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.article
      layout={!reduceMotion}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.38, delay: reduceMotion ? 0 : Math.min(index, 5) * 0.035 }}
      className={`overflow-hidden rounded-[18px] border transition-colors duration-300 ${
        open
          ? "border-[#F47A27]/30 bg-[#FFF8EE] shadow-[0_10px_25px_rgba(73,93,92,.07)]"
          : "border-[#174E5B]/10 bg-white/70 shadow-[0_6px_18px_rgba(73,93,92,.04)] hover:border-[#F47A27]/20"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left sm:px-5 sm:py-4 lg:px-5"
      >
        <span
          aria-hidden="true"
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-subheading text-[10px] font-extrabold tabular-nums transition-colors sm:h-9 sm:w-9 sm:text-[11px] ${
            open ? "bg-[#F47A27] text-white" : "bg-[#EAF7F5] text-[#0B7775]"
          }`}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="min-w-0 flex-1 font-display text-[16px] font-semibold leading-[1.08] tracking-[-.012em] text-[#153F58] sm:text-[18px] lg:text-[19px] xl:text-[20px]">
          {question}
        </span>

        <span
          aria-hidden="true"
          className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            open
              ? "rotate-45 border-[#F47A27] bg-[#F47A27] text-white"
              : "border-[#174E5B]/20 bg-[#F4FBFA] text-[#0B7775]"
          }`}
        >
          <span className="absolute h-[2px] w-3.5 rounded-full bg-current" />
          <span className="absolute h-3.5 w-[2px] rounded-full bg-current" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#F47A27]/20 px-4 pb-4 pt-3 sm:px-[4.25rem] sm:pb-5 sm:pt-3.5">
              <p className="max-w-[820px] text-[14.5px] font-medium leading-[1.55] text-[#4C707A] sm:text-[13px] lg:text-[13px]">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function SickPetFaqs() {
  const reduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(5);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const visibleFaqs = faqs.slice(0, visibleCount);
  const allVisible = visibleCount === faqs.length;

  return (
    <section
      aria-labelledby="sick-pet-faq-title"
      className="relative isolate overflow-hidden border-b border-[#164E5B]/10 bg-[#FFFCF7] px-3 py-8 sm:px-5 sm:py-9 md:px-7 lg:px-8 lg:py-10 xl:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_8%_8%,rgba(244,122,39,.06),transparent_24%),radial-gradient(circle_at_92%_90%,rgba(81,190,177,.09),transparent_26%),linear-gradient(180deg,#fffdf8_0%,#fffaf3_100%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#F47A27]/20" />

      <div className="relative mx-auto w-full max-w-[1280px]">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[920px] text-center"
        >
          <div className="flex items-center justify-center gap-2.5 text-[#F15F2A]">
            <span className="h-px w-8 bg-current sm:w-10" aria-hidden="true" />
            <p className="font-subheading text-[9px] font-extrabold uppercase tracking-[.14em] sm:text-[10px] lg:text-[11px]">
              Answers When You&apos;re Not Sure What to Do
            </p>
          </div>

          <h2
            id="sick-pet-faq-title"
            className="mx-auto mt-2 font-display text-[clamp(2rem,7vw,3rem)] font-semibold leading-[.98] tracking-[-.026em] text-[#153F58] sm:text-[clamp(2.25rem,5vw,3.35rem)] lg:text-[clamp(2.55rem,3vw,3.55rem)]"
          >
            Common Questions About Sick Pet Visits
          </h2>

          <p className="mx-auto mt-2.5 max-w-[780px] text-[14.5px] font-medium leading-[1.48] text-[#4C727D] sm:text-[13px] lg:text-[13.5px]">
            When something changes, it is normal to have questions. These answers can help you understand when an in-home sick-pet visit may be appropriate and what the next step can look like.
          </p>
        </motion.header>

        <div className="mx-auto mt-6 grid max-w-[1160px] gap-2.5 sm:mt-7 sm:gap-3 xl:grid-cols-2 xl:items-start xl:gap-x-4 xl:gap-y-3">
          {visibleFaqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              index={index}
              question={faq.question}
              answer={faq.answer}
              open={openIndex === index}
              onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        <motion.div
          layout={!reduceMotion}
          className="mt-5 flex justify-center sm:mt-6"
        >
          {!allVisible ? (
            <button
              type="button"
              onClick={() => setVisibleCount(faqs.length)}
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#F47A27]/30 bg-[#FFF4E7] px-5 py-2.5 font-subheading text-[11px] font-extrabold uppercase tracking-[.08em] text-[#D85F1E] shadow-[0_8px_20px_rgba(132,93,57,.08)] transition hover:-translate-y-0.5 hover:border-[#F47A27] hover:bg-[#F47A27] hover:text-white sm:px-6 sm:text-[12px]"
            >
              More Questions
              <span aria-hidden="true" className="text-[16px] leading-none transition-transform group-hover:translate-y-0.5">↓</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setVisibleCount(5);
                if (openIndex !== null && openIndex >= 5) setOpenIndex(null);
              }}
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#164E5B]/20 bg-white/70 px-5 py-2.5 font-subheading text-[11px] font-extrabold uppercase tracking-[.08em] text-[#0B7775] transition hover:-translate-y-0.5 hover:border-[#0B7775]/30 hover:bg-[#EAF8F6] sm:px-6 sm:text-[12px]"
            >
              Show Less
              <span aria-hidden="true" className="text-[16px] leading-none transition-transform group-hover:-translate-y-0.5">↑</span>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
