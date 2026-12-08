"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import type { HomeFaq } from "@/data/home-faqs";

const INITIAL_FAQ_COUNT = 5;
const SECOND_FAQ_COUNT = 10;

const categoryStyles: Record<HomeFaq["category"], string> = {
  General: "border-vet-aqua/30 bg-vet-sky text-vet-richTeal",
  Services: "border-vet-orange/30 bg-vet-orange/10 text-vet-orange",
  Pricing: "border-vet-gold/40 bg-vet-warmCream text-vet-deepTeal",
  "Senior & Comfort": "border-vet-freshSage/40 bg-vet-sage/100 text-vet-deepTeal",
  Appointments: "border-vet-blue/30 bg-vet-sky/70 text-vet-deepTeal",
};

export default function HomeFaqAccordion({ faqs }: { faqs: HomeFaq[] }) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const [visibleCount, setVisibleCount] = useState(Math.min(INITIAL_FAQ_COUNT, faqs.length));

  const visibleFaqs = faqs.slice(0, visibleCount);
  const allVisible = visibleCount >= faqs.length;

  const handleMore = () => {
    if (allVisible) {
      setVisibleCount(Math.min(INITIAL_FAQ_COUNT, faqs.length));

      if (openId && !faqs.slice(0, INITIAL_FAQ_COUNT).some((faq) => faq.id === openId)) {
        setOpenId(faqs[0]?.id ?? null);
      }

      return;
    }

    if (visibleCount < SECOND_FAQ_COUNT) {
      setVisibleCount(Math.min(SECOND_FAQ_COUNT, faqs.length));
      return;
    }

    setVisibleCount(faqs.length);
  };

  return (
    <div>
      <div className="space-y-3">
        {visibleFaqs.map((faq, index) => {
          const isOpen = openId === faq.id;

          return (
            <article
              key={faq.id}
              className={`animate-in fade-in slide-in-from-bottom-2 overflow-hidden rounded-[1.6rem] border duration-300 ${
                isOpen
                  ? "border-vet-orange/30 bg-white shadow-[0_20px_48px_rgba(18,63,67,.10)]"
                  : "border-vet-deepTeal/10 bg-white/75 shadow-[0_8px_24px_rgba(18,63,67,.04)] hover:border-vet-aqua/40 hover:bg-white"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${faq.id}`}
                className="focus-ring flex w-full min-w-0 items-start gap-3 px-4 py-5 sm:gap-4 sm:px-5 text-left md:px-6 md:py-6"
              >
                <span
                  className={`mt-0.5 hidden h-9 min-w-9 items-center justify-center rounded-full text-xs font-extrabold sm:inline-flex ${
                    isOpen ? "bg-vet-orange text-white" : "bg-vet-deepTeal text-white"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[.12em] ${categoryStyles[faq.category]}`}
                  >
                    {faq.category}
                  </span>
                  <span className="mt-2 block font-display text-[clamp(1.35rem,2vw,1.8rem)] font-semibold leading-[1.16] text-vet-deepTeal">
                    {faq.question}
                  </span>
                </span>

                <span
                  className={`mt-2 inline-flex h-9 w-9 shrink-0 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition ${
                    isOpen
                      ? "border-vet-orange bg-vet-orange text-white"
                      : "border-vet-deepTeal/10 bg-vet-cream text-vet-deepTeal"
                  }`}
                >
                  {isOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                </span>
              </button>

              {isOpen ? (
                <div
                  id={`faq-answer-${faq.id}`}
                  className="animate-in fade-in slide-in-from-top-1 border-t border-vet-deepTeal/10 px-4 sm:px-5 pb-6 pt-4 duration-200 sm:pl-[5.3rem] md:pr-16"
                >
                  <p className="max-w-3xl text-[15.5px] leading-7 text-vet-body/100 md:text-[15px] md:leading-7">
                    {faq.answer}
                  </p>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>

      {faqs.length > INITIAL_FAQ_COUNT ? (
        <div className="mt-6 flex flex-col items-center gap-3">
          <p className="text-xs font-bold tracking-[.04em] text-vet-muted" aria-live="polite">
            Showing {visibleFaqs.length} of {faqs.length} answers
          </p>

          <button
            type="button"
            onClick={handleMore}
            className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full border border-vet-richTeal/20 bg-vet-deepTeal px-6 text-sm font-extrabold text-white shadow-[0_16px_34px_rgba(18,63,67,.16)] transition hover:-translate-y-0.5 hover:bg-vet-richTeal"
          >
            {allVisible ? "Show Less" : "More FAQs"}
            {allVisible ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      ) : null}
    </div>
  );
}
