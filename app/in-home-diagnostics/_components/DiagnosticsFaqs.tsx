"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const diagnosticsFaqs = [
  {
    question: "What are in-home pet diagnostics?",
    answer:
      "In-home pet diagnostics are veterinary tests and sample-collection services performed in the home to help evaluate or monitor a pet’s health. Depending on the patient, this may include blood work, urinalysis, fecal testing, selected skin or ear samples, chronic-disease monitoring, and other appropriate diagnostic services.",
  },
  {
    question: "Can my pet have blood work done at home?",
    answer:
      "Yes. Blood collection can often be performed during an in-home veterinary visit when it is appropriate for the patient and the requested testing.",
  },
  {
    question: "What blood tests may be available?",
    answer:
      "Testing may include CBC, chemistry profiles, kidney and liver values, thyroid testing, heartworm screening, and other veterinarian-directed laboratory tests.",
  },
  {
    question: "Can urine and stool samples be handled at home?",
    answer:
      "Yes. Appropriate urine and fecal samples can often be collected, received, or submitted as part of an in-home diagnostic plan. The collection method depends on the patient and the test required.",
  },
  {
    question: "Are in-home diagnostics only for sick pets?",
    answer:
      "No. Diagnostics may also support wellness screening, medication monitoring, chronic-disease follow-up, preventive care, and senior-pet assessment.",
  },
  {
    question: "Can kidney disease be monitored at home?",
    answer:
      "Many aspects of kidney-disease monitoring, including selected blood and urine testing, can be supported through in-home veterinary care when appropriate.",
  },
  {
    question: "Can diabetes be monitored at home?",
    answer:
      "Selected diabetes-related monitoring may be performed or coordinated at home depending on the patient and the veterinarian’s care plan.",
  },
  {
    question: "Can Vetifaction evaluate a lump or mass at home?",
    answer:
      "Some masses may be appropriate for examination and selected fine-needle sampling in the home. Not every mass, procedure, or patient is suitable for an in-home diagnostic procedure.",
  },
  {
    question: "Is ultrasound available at home?",
    answer:
      "Selected screening ultrasound may be available when appropriate. Advanced imaging or procedures may still require a clinic, specialty center, or hospital.",
  },
  {
    question: "How quickly are results available?",
    answer:
      "Many routine laboratory results may be available within approximately 24–72 hours, depending on the test and laboratory. Specialized testing may take longer.",
  },
  {
    question: "Who reviews the results?",
    answer:
      "The veterinarian interprets the results in the context of the patient’s history, examination, symptoms, medications, and other relevant information. A single abnormal value does not automatically provide a diagnosis.",
  },
  {
    question: "Are in-home diagnostic tests as useful as clinic testing?",
    answer:
      "Many laboratory samples can be appropriately collected at home and processed through veterinary laboratory channels. Some conditions still require advanced imaging, anesthesia, continuous monitoring, emergency resources, or hospital infrastructure.",
  },
  {
    question: "Is in-home testing useful for senior pets?",
    answer:
      "It can be especially helpful for some senior or mobility-limited pets because it reduces travel and allows the veterinary team to observe the pet in their normal environment.",
  },
  {
    question: "What happens if a test shows something serious?",
    answer:
      "Vetifaction can explain the findings and discuss the appropriate next step. Depending on the result, that may include treatment, repeat testing, additional diagnostics, referral, or hospital-level evaluation.",
  },
  {
    question: "Does Vetifaction provide in-home diagnostics across Greater Houston?",
    answer:
      "Vetifaction provides mobile veterinary care within its Greater Houston service area, including Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, Fulshear, and Houston. Availability of a specific diagnostic service depends on the patient, location, and current scheduling.",
  },
] as const;

const INITIAL_COUNT = 5;
const SECOND_COUNT = 10;

export default function DiagnosticsFaqs() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const showMore = () => {
    if (visibleCount < SECOND_COUNT) {
      setVisibleCount(SECOND_COUNT);
      return;
    }
    setVisibleCount(diagnosticsFaqs.length);
  };

  const collapse = () => {
    setVisibleCount(INITIAL_COUNT);
    setOpenIndex(0);
  };

  return (
    <section
      id="diagnostics-faqs"
      aria-labelledby="diagnostics-faq-title"
      className="relative overflow-hidden bg-[#FBF8F0] px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-12"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-8 h-48 w-48 rounded-full bg-[#BFEAEC]/20 blur-xl md:blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-[#F47A27]/10 blur-xl md:blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <header className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-[#0C6A73]/10 bg-white/80 px-4 py-2 shadow-sm">
            <HelpCircle className="h-4 w-4 text-[#F47A27]" aria-hidden="true" />
            <span className="text-[11px] font-extrabold uppercase tracking-[.22em] text-[#0C6A73] sm:text-xs">
              In-Home Diagnostics FAQs
            </span>
          </div>

          <h2
            id="diagnostics-faq-title"
            className="font-display text-[clamp(2.15rem,4.2vw,4rem)] font-semibold leading-[.98] tracking-[-.035em] text-[#084E57]"
          >
            Clear Answers for Pet Families
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-6 text-[#4F6E70] sm:text-base sm:leading-7">
            Common questions about in-home testing, sample collection, result timing, monitoring, and when hospital-level care may be more appropriate.
          </p>
        </header>

        <div className="mx-auto mt-7 grid max-w-5xl gap-3 sm:mt-8 sm:gap-3.5">
          {diagnosticsFaqs.map((faq, index) => {
            const isVisible = index < visibleCount;
            const isOpen = openIndex === index;

            return (
              <article
                key={faq.question}
                className={`${isVisible ? "block" : "hidden"} overflow-hidden rounded-[1.35rem] border border-[#0C6A73]/10 bg-white/95 shadow-[0_10px_30px_rgba(8,78,87,.06)] transition duration-300 hover:border-[#0C6A73]/[.18] hover:shadow-[0_14px_34px_rgba(8,78,87,.09)]`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`diagnostics-faq-answer-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="group flex min-h-[70px] w-full items-center gap-3 px-4 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-inset sm:min-h-[76px] sm:px-6"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#E5F5F3] text-xs font-extrabold text-[#0C6A73] sm:h-10 sm:w-10 sm:text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="min-w-0 flex-1 font-display text-[1.06rem] font-semibold leading-[1.2] text-[#084E57] sm:text-xl lg:text-[1.35rem]">
                    {faq.question}
                  </span>

                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition duration-300 sm:h-10 sm:w-10 ${
                      isOpen ? "bg-[#F47A27] text-white" : "bg-[#F9F4E8] text-[#0C6A73] group-hover:bg-[#E5F5F3]"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <div
                  id={`diagnostics-faq-answer-${index}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-[#0C6A73]/[.08] px-5 pb-5 pt-4 text-[15.5px] leading-6 text-[#49676A] sm:px-6 sm:pb-6 sm:text-base sm:leading-7">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row">
          {visibleCount < diagnosticsFaqs.length ? (
            <button
              type="button"
              onClick={showMore}
              className="min-h-12 w-full rounded-full bg-[#084E57] px-7 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(8,78,87,.16)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#0C6A73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-offset-2 sm:w-auto"
            >
              {visibleCount < SECOND_COUNT ? "More Questions" : "View All Questions"}
            </button>
          ) : null}

          {visibleCount > INITIAL_COUNT ? (
            <button
              type="button"
              onClick={collapse}
              className="min-h-12 w-full rounded-full border border-[#0C6A73]/20 bg-white px-7 text-sm font-extrabold text-[#084E57] transition duration-300 hover:bg-[#EAF6F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47A27] focus-visible:ring-offset-2 sm:w-auto"
            >
              Show Less
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
