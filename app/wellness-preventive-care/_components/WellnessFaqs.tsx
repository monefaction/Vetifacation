"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const wellnessFaqs = [
  {
    question: "Does my pet need a wellness exam if they seem healthy?",
    answer:
      "Yes. Wellness examinations are designed for pets who may appear healthy and provide an opportunity to assess overall health, establish useful baselines, and discuss preventive care.",
  },
  {
    question: "Can vaccinations be given during an in-home visit?",
    answer:
      "Yes, when appropriate. Vaccination recommendations are based on your pet’s history, life stage, lifestyle, exposure risk, and individual needs.",
  },
  {
    question: "Can blood work be collected during a wellness visit?",
    answer:
      "When appropriate, blood or other samples may be collected during the home visit and submitted for veterinary laboratory testing.",
  },
  {
    question: "Do senior pets need more frequent wellness care?",
    answer:
      "Many senior pets benefit from closer monitoring, although the appropriate examination and testing schedule depends on the individual pet.",
  },
  {
    question: "Can you provide parasite prevention?",
    answer:
      "Vetifaction can discuss appropriate flea, tick, heartworm, and intestinal-parasite prevention based on your pet’s lifestyle and risk.",
  },
  {
    question: "Can you help with my pet’s weight?",
    answer:
      "Yes. We can evaluate body condition and discuss nutrition, portions, feeding habits, activity, and practical weight-management goals when appropriate.",
  },
  {
    question: "Can you examine multiple pets during one home visit?",
    answer:
      "Multiple pets may be accommodated when scheduling and appointment availability allow. Let Vetifaction know in advance so appropriate time can be planned.",
  },
  {
    question: "What if you find a problem during the wellness exam?",
    answer:
      "We will explain the findings and discuss the appropriate next step, which may include monitoring, diagnostic testing, treatment, follow-up, or referral.",
  },
  {
    question: "Is a wellness visit the same as a sick pet visit?",
    answer:
      "No. A wellness visit focuses primarily on preventive care in pets who are generally stable. A sick-pet visit is more appropriate when there is an active medical concern or meaningful new symptom.",
  },
  {
    question: "Does Vetifaction provide wellness care throughout Greater Houston?",
    answer:
      "Vetifaction provides mobile veterinary care within its Greater Houston service area, including Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, Fulshear, and Houston.",
  },
] as const;

const INITIAL_COUNT = 5;

export default function WellnessFaqs() {
  const reduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visibleFaqs = wellnessFaqs.slice(0, visibleCount);
  const allVisible = visibleCount === wellnessFaqs.length;

  const showMore = () => setVisibleCount(wellnessFaqs.length);
  const showLess = () => {
    setVisibleCount(INITIAL_COUNT);
    setOpenIndex((current) =>
      current !== null && current >= INITIAL_COUNT ? null : current,
    );
  };

  return (
    <section
      id="wellness-faqs"
      aria-labelledby="wellness-faq-title"
      className="relative isolate overflow-hidden border-y border-[#0E6F74]/10 bg-[#FFFBF4] px-4 py-9 sm:px-6 sm:py-10 lg:px-8 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_7%_10%,rgba(244,122,39,.07),transparent_24%),radial-gradient(circle_at_92%_88%,rgba(95,193,181,.12),transparent_28%),linear-gradient(180deg,#fffdf8_0%,#f7fcfa_52%,#fffaf2_100%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-4 -z-10 hidden h-36 w-28 opacity-70 lg:block"
      >
        <span className="absolute bottom-1 left-7 h-20 w-7 rotate-[-31deg] rounded-[90%_10%_90%_10%] bg-[#8CAF77]/45" />
        <span className="absolute bottom-11 left-12 h-14 w-6 rotate-[23deg] rounded-[90%_10%_90%_10%] bg-[#BCD0A3]/55" />
        <span className="absolute bottom-0 left-16 h-11 w-5 rotate-[54deg] rounded-[90%_10%_90%_10%] bg-[#F5A365]/45" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-7 top-5 -z-10 hidden h-36 w-28 opacity-70 lg:block"
      >
        <span className="absolute right-7 top-1 h-20 w-7 rotate-[31deg] rounded-[90%_10%_90%_10%] bg-[#8CAF77]/45" />
        <span className="absolute right-12 top-11 h-14 w-6 rotate-[-23deg] rounded-[90%_10%_90%_10%] bg-[#BCD0A3]/55" />
        <span className="absolute right-16 top-0 h-11 w-5 rotate-[-54deg] rounded-[90%_10%_90%_10%] bg-[#F5A365]/45" />
      </div>

      <div className="relative mx-auto w-full max-w-[1180px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <header className="min-w-0">
            <div className="flex items-center gap-2 text-[0.61rem] font-extrabold uppercase tracking-[0.11em] text-[#F15F2A] sm:text-[0.68rem]">
              <span className="h-px w-7 bg-current" aria-hidden="true" />
              Answers for Pet Families
              <span className="h-px w-7 bg-current" aria-hidden="true" />
            </div>

            <h2
              id="wellness-faq-title"
              className="mt-1.5 max-w-[760px] font-display text-[2rem] font-semibold leading-[0.98] tracking-[-0.025em] text-[#0F4C79] sm:text-[2.4rem] lg:text-[2.8rem]"
            >
              In-Home Wellness Care FAQs
            </h2>
          </header>

          <div className="shrink-0 sm:pb-0.5">
            {!allVisible ? (
              <button
                type="button"
                onClick={showMore}
                className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#0B7077] px-4 py-2 text-[0.7rem] font-extrabold text-white shadow-[0_8px_18px_rgba(11,112,119,.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#075F66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-offset-2 motion-reduce:transform-none"
              >
                More Questions
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/[0.12]">
                  <Plus className="h-3 w-3" strokeWidth={2.3} aria-hidden="true" />
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={showLess}
                className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#0B7077]/20 bg-white/90 px-4 py-2 text-[0.7rem] font-extrabold text-[#0B7077] shadow-[0_7px_16px_rgba(11,112,119,.06)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#EAF7F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-offset-2 motion-reduce:transform-none"
              >
                Show Less
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#EAF7F5]">
                  <Minus className="h-3 w-3" strokeWidth={2.3} aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
        </motion.div>

        <motion.div
          layout={!reduceMotion}
          className="mt-5 grid gap-2.5 md:grid-cols-2 md:items-start md:gap-x-3 md:gap-y-2.5 lg:mt-6"
        >
          <AnimatePresence initial={false}>
            {visibleFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const answerId = `wellness-faq-answer-${index}`;

              return (
                <motion.article
                  key={faq.question}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduceMotion ? 0 : 0.24 }}
                  className={`self-start overflow-hidden rounded-[17px] border bg-white/[0.9] transition duration-300 ${
                    isOpen
                      ? "border-[#F47A27]/35 shadow-[0_11px_25px_rgba(58,100,101,.08)]"
                      : "border-[#DDE8E3] shadow-[0_5px_16px_rgba(58,100,101,.04)] hover:border-[#F47A27]/25"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="group flex min-h-[50px] w-full items-center gap-3 px-4 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-inset sm:px-4.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full font-subheading text-[0.58rem] font-extrabold tabular-nums transition duration-300 ${
                        isOpen
                          ? "bg-[#F47A27] text-white"
                          : "bg-[#EAF7F5] text-[#0B7077]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1 text-[0.76rem] font-bold leading-[1.28] text-[#164F78] sm:text-[0.8rem] lg:text-[0.83rem]">
                      {faq.question}
                    </span>

                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full transition duration-300 ${
                        isOpen
                          ? "bg-[#F47A27] text-white"
                          : "bg-[#EFF8F7] text-[#0B7077] group-hover:bg-[#E3F3F1]"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" strokeWidth={2.2} />
                      ) : (
                        <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={answerId}
                        key="answer"
                        initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#F47A27]/[0.15] px-4 pb-4 pt-3 sm:pl-[3.7rem] sm:pr-5">
                          <p className="text-[14.5px] font-medium leading-[1.56] text-[#55717A] sm:text-[12.5px] lg:text-[13px]">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
