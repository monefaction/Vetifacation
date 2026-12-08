"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const seniorCareFaqs = [
  {
    question: "When is my pet considered senior?",
    answer:
      "There is no single age that applies to every dog or cat. Species, breed, body size, expected lifespan, health history, and the individual pet all influence when senior-focused care becomes appropriate.",
  },
  {
    question: "How often should my senior pet be examined?",
    answer:
      "Many senior pets benefit from more frequent veterinary assessment. The appropriate schedule should be individualized according to age, health, chronic conditions, medications, and changing symptoms.",
  },
  {
    question: "Is slowing down simply part of aging?",
    answer:
      "Not always. Reduced activity can be associated with arthritis, pain, weakness, neurologic conditions, heart or respiratory disease, endocrine disorders, or other medical changes.",
  },
  {
    question: "Can senior blood work be performed at home?",
    answer:
      "Yes. Appropriate blood collection can often be performed during an in-home veterinary visit.",
  },
  {
    question: "What testing may be recommended?",
    answer:
      "Depending on the patient, testing may include blood counts, chemistry testing, kidney and liver values, urinalysis, thyroid testing, blood-pressure assessment, or other veterinarian-directed diagnostics.",
  },
  {
    question: "Is weight loss normal in an older pet?",
    answer:
      "Unexplained weight or muscle loss should not automatically be considered normal aging and is worth discussing with a veterinarian.",
  },
  {
    question: "Can arthritis and mobility problems be evaluated at home?",
    answer:
      "Yes. The home provides useful context about how a pet rises, walks, rests, uses stairs, navigates floors, and reaches important resources.",
  },
  {
    question: "Why is my senior pet drinking more water?",
    answer:
      "Increased thirst can have several possible causes and may warrant veterinary examination and diagnostic testing.",
  },
  {
    question: "Does a senior pet automatically need hospice care?",
    answer:
      "No. Senior care and hospice care are different. Many older pets receive preventive or chronic care for years without needing hospice.",
  },
  {
    question: "Does age alone mean euthanasia should be considered?",
    answer:
      "No. Age alone should not determine an end-of-life decision. The individual pet’s medical condition, comfort, function, quality of life, response to care, veterinary assessment, and the family’s informed decision all matter.",
  },
  {
    question: "Does Vetifaction provide senior care across Greater Houston?",
    answer:
      "Yes. Vetifaction provides mobile veterinary care within its Greater Houston service area, including Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, Fulshear, and Houston.",
  },
] as const;

const INITIAL_COUNT = 5;

export default function SeniorCareFaqs() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const expanded = visibleCount === seniorCareFaqs.length;

  return (
    <section
      id="senior-care-faqs"
      aria-labelledby="senior-care-faq-title"
      className="relative overflow-hidden bg-[#FBF8F0] px-3 py-7 sm:px-5 sm:py-8 lg:px-8 lg:py-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-56 w-56 rounded-full bg-[#BFEAEC]/30 blur-xl md:blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-[#F47A27]/10 blur-xl md:blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-[#0C6A73]/10 bg-white/85 px-4 py-2 shadow-sm">
            <HelpCircle className="h-4 w-4 text-[#F47A27]" aria-hidden="true" />
            <span className="text-[11px] font-extrabold uppercase tracking-[.22em] text-[#0C6A73] sm:text-xs">
              Answers for Pet Families
            </span>
          </div>

          <h2
            id="senior-care-faq-title"
            className="font-display text-[clamp(2rem,4.4vw,4.1rem)] font-semibold leading-[.98] tracking-[-.035em] text-[#084E57]"
          >
            Questions That Often Come With a New Stage of Life
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-6 text-[#557174] sm:text-base sm:leading-7">
            Clear guidance on senior exams, age-related changes, diagnostics, mobility, hospice care, and when a change deserves a closer look.
          </p>
        </header>

        <div className="mx-auto mt-6 grid max-w-5xl gap-2.5 sm:mt-7 sm:gap-3">
          {seniorCareFaqs.map((faq, index) => {
            const isVisible = index < visibleCount;
            const isOpen = openIndex === index;

            return (
              <article
                key={faq.question}
                className={`${isVisible ? "block" : "hidden"} overflow-hidden rounded-[1.35rem] border border-[#0C6A73]/10 bg-white/95 shadow-[0_10px_30px_rgba(8,78,87,.06)] transition duration-300 hover:-translate-y-0.5 hover:border-[#0C6A73]/20 hover:shadow-[0_16px_36px_rgba(8,78,87,.09)]`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`senior-faq-answer-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex min-h-[64px] w-full items-center gap-3 px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-inset sm:min-h-[70px] sm:px-6"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#E5F5F3] text-xs font-extrabold text-[#0C6A73] sm:h-10 sm:w-10 sm:text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1 font-display text-[1.03rem] font-semibold leading-[1.18] text-[#084E57] sm:text-xl lg:text-[1.3rem]">
                    {faq.question}
                  </span>

                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 sm:h-10 sm:w-10 ${
                      isOpen
                        ? "bg-[#F47A27] text-white"
                        : "bg-[#F9F4E8] text-[#0C6A73] group-hover:bg-[#E5F5F3]"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <div
                  id={`senior-faq-answer-${index}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-[#0C6A73]/[.08] px-5 pb-5 pt-4 text-[15.5px] leading-6 text-[#4E6B6D] sm:px-6 sm:pb-6 sm:text-base sm:leading-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:mt-6 sm:flex-row">
          {!expanded ? (
            <button
              type="button"
              onClick={() => setVisibleCount(seniorCareFaqs.length)}
              className="min-h-12 w-full rounded-full bg-[#084E57] px-7 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(8,78,87,.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0C6A73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-offset-2 sm:w-auto"
            >
              More Questions
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setVisibleCount(INITIAL_COUNT);
                setOpenIndex(0);
              }}
              className="min-h-12 w-full rounded-full border border-[#0C6A73]/20 bg-white px-7 text-sm font-extrabold text-[#084E57] transition duration-300 hover:bg-[#EAF6F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-offset-2 sm:w-auto"
            >
              Show Less
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
