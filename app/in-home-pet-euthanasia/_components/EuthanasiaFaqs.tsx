"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const euthanasiaFaqs = [
  {
    question: "How do I know if it is time?",
    answer:
      "There is no single sign or score that determines the answer for every pet. Comfort, breathing, appetite, hydration, mobility, hygiene, engagement, disease progression, good and difficult days, and the available care options can all be part of the discussion. A quality-of-life consultation can help when you are uncertain.",
  },
  {
    question: "Does being old mean my pet should be euthanized?",
    answer:
      "No. Age alone does not determine whether euthanasia is appropriate.",
  },
  {
    question: "Does a terminal diagnosis automatically mean it is time?",
    answer:
      "No. Some pets with serious or life-limiting illness may continue to have meaningful, comfortable time with appropriate treatment, palliative care, or hospice support.",
  },
  {
    question: "Do you provide euthanasia inside my home?",
    answer:
      "Yes. Vetifaction provides in-home euthanasia for appropriate patients within its service area.",
  },
  {
    question: "Will my pet be sedated first?",
    answer:
      "Sedation or calming medication may be used as part of the comfort-focused protocol when appropriate for the individual patient. Your veterinarian can explain the specific plan before beginning.",
  },
  {
    question: "Will euthanasia hurt?",
    answer:
      "The procedure is designed to minimize discomfort and distress. Because protocols and individual patient needs vary, your veterinarian will explain what is planned to support your pet’s comfort.",
  },
  {
    question: "Can I hold my pet?",
    answer:
      "Often, families can remain close to their pet and may be able to touch, hold, or sit beside them when it is safe and comfortable to do so.",
  },
  {
    question: "Can children be present?",
    answer:
      "That is a family decision. Age, emotional readiness, the child’s wishes, and an honest explanation of what will happen should all be considered.",
  },
  {
    question: "Can my other pets be present?",
    answer:
      "Other household pets may sometimes remain nearby or be allowed to see or investigate their companion afterward when appropriate.",
  },
  {
    question: "Can we have the appointment outside?",
    answer:
      "A favorite backyard or outdoor area may sometimes be possible when weather, safety, privacy, lighting, and medical logistics allow. Discuss your preferred location in advance.",
  },
  {
    question: "How long does an appointment take?",
    answer:
      "The appointment is not intended to feel rushed. The exact length varies based on your pet, questions, family needs, and aftercare arrangements.",
  },
  {
    question: "What happens immediately after my pet passes?",
    answer:
      "Your veterinarian can confirm that your pet has passed, explain any normal physical changes, and give your family private time before aftercare begins.",
  },
  {
    question: "What cremation options are available?",
    answer:
      "Private and communal cremation options may be available, along with selected memorial or keepsake choices. See the dedicated Cremation & Aftercare page for details.",
  },
  {
    question: "Can I arrange aftercare before the appointment?",
    answer:
      "Yes. Planning ahead can reduce the number of decisions your family has to make immediately after your pet’s passing.",
  },
  {
    question: "What if I change my mind?",
    answer:
      "Questions, uncertainty, and changing feelings can be part of end-of-life decision-making. Talk with the veterinarian about your concerns before proceeding.",
  },
  {
    question: "What if I’m not sure euthanasia is appropriate yet?",
    answer:
      "You can request a quality-of-life or hospice/palliative-care consultation rather than scheduling euthanasia immediately.",
  },
  {
    question: "What areas does Vetifaction serve?",
    answer:
      "Vetifaction provides mobile veterinary care throughout its Greater Houston service area, including Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, Fulshear, and Houston.",
  },
  {
    question: "What if my pet is having an emergency?",
    answer:
      "If your pet is experiencing a life-threatening emergency, hospital-level care may be more appropriate than waiting for a scheduled home appointment.",
  },
] as const;

const INITIAL_COUNT = 5;
const SECOND_COUNT = 10;

export default function EuthanasiaFaqs() {
  const reduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const visibleFaqs = euthanasiaFaqs.slice(0, visibleCount);
  const allVisible = visibleCount === euthanasiaFaqs.length;

  const revealMore = () => {
    setVisibleCount((current) =>
      current < SECOND_COUNT ? SECOND_COUNT : euthanasiaFaqs.length,
    );
  };

  const showLess = () => {
    setVisibleCount(INITIAL_COUNT);
    setOpenIndex((current) =>
      current !== null && current >= INITIAL_COUNT ? null : current,
    );
  };

  return (
    <section
      id="euthanasia-faqs"
      aria-labelledby="euthanasia-faq-title"
      className="relative isolate overflow-hidden border-y border-[#0F6D72]/10 bg-[#FFF9F0] px-4 py-8 sm:px-6 sm:py-9 lg:px-8 lg:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_9%_16%,rgba(244,122,39,.07),transparent_25%),radial-gradient(circle_at_88%_82%,rgba(74,184,177,.08),transparent_24%),linear-gradient(180deg,#fffaf2_0%,#fffdf9_100%)]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute -right-8 bottom-2 -z-10 hidden h-40 w-28 lg:block">
        <span className="absolute bottom-0 right-3 h-20 w-8 rotate-[18deg] rounded-[90%_10%_90%_10%] bg-[#F47A27]/75" />
        <span className="absolute bottom-16 right-10 h-12 w-5 rotate-[-22deg] rounded-[90%_10%_90%_10%] bg-[#F6A258]/60" />
        <span className="absolute bottom-8 right-20 h-9 w-4 rotate-[35deg] rounded-[90%_10%_90%_10%] bg-[#F7BD83]/[0.55]" />
      </div>

      <div className="relative mx-auto max-w-[1180px]">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <header className="min-w-0">
            <div className="flex items-center gap-2 text-[0.61rem] font-extrabold uppercase tracking-[0.11em] text-[#F47A27] sm:text-[0.68rem]">
              <span className="h-px w-7 bg-current" aria-hidden="true" />
              Answers Before a Difficult Day
              <span className="h-px w-7 bg-current" aria-hidden="true" />
            </div>

            <h2
              id="euthanasia-faq-title"
              className="mt-1.5 font-display text-[1.95rem] font-semibold leading-[0.98] tracking-[-0.025em] text-[#0F4C79] sm:text-[2.35rem] lg:text-[2.7rem]"
            >
              In-Home Pet Euthanasia FAQs
            </h2>
          </header>

          <div className="shrink-0 sm:pb-0.5">
            {!allVisible ? (
              <button
                type="button"
                onClick={revealMore}
                className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#0B6F78] px-4 py-2 text-[0.69rem] font-extrabold text-white shadow-[0_8px_18px_rgba(11,111,120,.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#085E66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-offset-2 motion-reduce:transform-none"
              >
                More Questions
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/[0.12]">
                  <Plus className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={showLess}
                className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#0B6F78]/20 bg-white/90 px-4 py-2 text-[0.69rem] font-extrabold text-[#0B6F78] shadow-[0_7px_16px_rgba(11,111,120,.06)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#EAF7F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-offset-2 motion-reduce:transform-none"
              >
                Show Less
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#EAF7F5]">
                  <Minus className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
        </motion.div>

        <motion.div
          layout={!reduceMotion}
          className="mt-4 grid gap-2 md:grid-cols-2 md:gap-x-3 md:gap-y-2.5 lg:mt-5"
        >
          <AnimatePresence initial={false}>
            {visibleFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const answerId = `euthanasia-faq-answer-${index}`;

              return (
                <motion.article
                  key={faq.question}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reduceMotion ? 0 : 0.25 }}
                  className={`self-start overflow-hidden rounded-[16px] border bg-white/[0.88] transition duration-300 ${
                    isOpen
                      ? "border-[#F47A27]/30 shadow-[0_10px_24px_rgba(75,100,101,.08)]"
                      : "border-[#E8D8C9] shadow-[0_4px_13px_rgba(75,100,101,.035)] hover:border-[#F47A27]/25"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="group flex min-h-[46px] w-full items-center gap-3 px-4 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-inset sm:min-h-[48px]"
                  >
                    <span className="min-w-0 flex-1 text-[0.72rem] font-bold leading-[1.25] text-[#164F78] sm:text-[0.78rem] lg:text-[0.81rem]">
                      {faq.question}
                    </span>

                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full transition duration-300 ${
                        isOpen
                          ? "bg-[#F47A27] text-white"
                          : "bg-[#EFF8F7] text-[#0B6F78] group-hover:bg-[#E4F4F2]"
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
                        <div className="border-t border-[#F47A27]/[0.15] px-4 pb-3.5 pt-3">
                          <p className="text-[14.5px] font-medium leading-[1.55] text-[#55717A] sm:text-[12.5px] lg:text-[13px]">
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
