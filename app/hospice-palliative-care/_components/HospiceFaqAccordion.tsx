"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  Home,
  MapPin,
  Minus,
  PawPrint,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  hospiceFaqCategories,
  hospiceFaqs,
  type HospiceFaq,
  type HospiceFaqCategory,
} from "./hospiceFaqData";

type Filter = "All" | HospiceFaqCategory;

const INITIAL_COUNT = 5;
const SECOND_COUNT = 10;
const THIRD_COUNT = 20;

const categoryClasses: Record<HospiceFaqCategory, string> = {
  Hospice: "border-vet-orange/25 bg-vet-orange/10 text-vet-orange",
  "Palliative Care": "border-vet-freshSage/35 bg-vet-sage/80 text-vet-deepTeal",
  "Quality of Life": "border-vet-aqua/35 bg-vet-sky/80 text-vet-richTeal",
  HHHHHMM: "border-vet-gold/45 bg-vet-warmCream text-vet-deepTeal",
  Comfort: "border-vet-aqua/35 bg-vet-aqua/10 text-vet-richTeal",
  "End-of-Life": "border-vet-orange/25 bg-vet-warmCream text-vet-orange",
  "Greater Houston": "border-vet-blue/30 bg-vet-sky/65 text-vet-deepTeal",
};

function CategoryIcon({ category }: { category: HospiceFaqCategory }) {
  const className = "h-3.5 w-3.5";

  if (category === "Greater Houston") return <MapPin className={className} aria-hidden="true" />;
  if (category === "Palliative Care") return <Sparkles className={className} aria-hidden="true" />;
  if (category === "End-of-Life") return <HeartHandshake className={className} aria-hidden="true" />;
  if (category === "Comfort") return <Home className={className} aria-hidden="true" />;
  if (category === "HHHHHMM") return <ShieldCheck className={className} aria-hidden="true" />;
  return <PawPrint className={className} aria-hidden="true" />;
}

function AnswerContent({ faq }: { faq: HospiceFaq }) {
  return (
    <div className="space-y-3.5 text-[0.95rem] leading-7 text-vet-body md:text-base md:leading-7">
      <p className="font-bold text-vet-deepTeal">{faq.lead}</p>

      {faq.blocks.map((block, blockIndex) => {
        if (block.type === "paragraph") {
          return <p key={`${faq.id}-paragraph-${blockIndex}`}>{block.text}</p>;
        }

        if (block.type === "bullets") {
          return (
            <ul key={`${faq.id}-bullets-${blockIndex}`} className="grid gap-x-5 gap-y-2 sm:grid-cols-2" role="list">
              {block.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-vet-orange" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "quote") {
          return (
            <p
              key={`${faq.id}-quote-${blockIndex}`}
              className="rounded-[1.1rem] border border-vet-aqua/30 bg-vet-sky/55 px-4 py-3 font-display text-xl font-semibold leading-snug text-vet-deepTeal sm:text-2xl"
            >
              “{block.text}”
            </p>
          );
        }

        return (
          <div key={`${faq.id}-ctas-${blockIndex}`} className="flex flex-wrap gap-2 pt-1">
            {block.items.map((cta) =>
              cta.href ? (
                <Link
                  key={cta.label}
                  href={cta.href}
                  className="focus-ring inline-flex min-h-10 items-center justify-center rounded-full border border-vet-richTeal/15 bg-vet-deepTeal px-4 py-2 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-vet-richTeal"
                >
                  {cta.label}
                </Link>
              ) : (
                <span
                  key={cta.label}
                  className="inline-flex min-h-10 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-vet-cream px-4 py-2 text-xs font-bold text-vet-deepTeal"
                >
                  {cta.label}
                </span>
              ),
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function HospiceFaqAccordion() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [openId, setOpenId] = useState<string | null>(hospiceFaqs[0]?.id ?? null);

  const filteredFaqs = useMemo(
    () =>
      activeFilter === "All"
        ? hospiceFaqs
        : hospiceFaqs.filter((faq) => faq.category === activeFilter),
    [activeFilter],
  );

  const effectiveVisibleCount = Math.min(visibleCount, filteredFaqs.length);
  const allVisible = effectiveVisibleCount >= filteredFaqs.length;

  const setFilter = (filter: Filter) => {
    setActiveFilter(filter);
    setVisibleCount(INITIAL_COUNT);

    const nextFirst =
      filter === "All" ? hospiceFaqs[0] : hospiceFaqs.find((faq) => faq.category === filter);
    setOpenId(nextFirst?.id ?? null);
  };

  const showMore = () => {
    if (allVisible) {
      setVisibleCount(INITIAL_COUNT);
      const first = filteredFaqs[0];
      setOpenId(first?.id ?? null);
      if (first) {
        document.getElementById(first.id)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (visibleCount < SECOND_COUNT) {
      setVisibleCount(Math.min(SECOND_COUNT, filteredFaqs.length));
      return;
    }

    if (visibleCount < THIRD_COUNT) {
      setVisibleCount(Math.min(THIRD_COUNT, filteredFaqs.length));
      return;
    }

    setVisibleCount(filteredFaqs.length);
  };

  const moreLabel = (() => {
    if (allVisible) return "Show Fewer Questions";
    if (visibleCount < SECOND_COUNT) return "More Questions · 06–10";
    if (visibleCount < THIRD_COUNT) return "More Questions · 11–20";
    return "View All Questions · 21–30";
  })();

  return (
    <div>
      <div className="-mx-1 mt-2 flex flex-wrap items-center gap-2 px-1 pb-2 pt-1 sm:mt-3 sm:gap-2.5 sm:pt-2" aria-label="Filter hospice FAQs by topic">
        <button
          type="button"
          onClick={() => setFilter("All")}
          aria-pressed={activeFilter === "All"}
          className={`focus-ring inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-extrabold transition sm:px-4 sm:text-sm ${
            activeFilter === "All"
              ? "border-vet-deepTeal bg-vet-deepTeal text-white shadow-[0_10px_24px_rgba(0,75,85,.16)]"
              : "border-vet-deepTeal/10 bg-white/75 text-vet-deepTeal hover:border-vet-aqua/45 hover:bg-white"
          }`}
        >
          <PawPrint className="h-3.5 w-3.5" aria-hidden="true" />
          All Questions
        </button>

        {hospiceFaqCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={activeFilter === category}
            className={`focus-ring inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-extrabold transition sm:px-4 sm:text-sm ${
              activeFilter === category
                ? "border-vet-orange bg-vet-orange text-white shadow-[0_10px_24px_rgba(242,121,39,.18)]"
                : "border-vet-deepTeal/10 bg-white/75 text-vet-deepTeal hover:border-vet-aqua/45 hover:bg-white"
            }`}
          >
            <CategoryIcon category={category} />
            {category}
          </button>
        ))}
      </div>

      <div className="mt-4 grid items-start gap-3.5 sm:mt-5 lg:grid-cols-2 lg:gap-4">
        {filteredFaqs.map((faq, index) => {
          const isOpen = openId === faq.id;
          const isVisible = index < effectiveVisibleCount;

          return (
            <article
              id={faq.id}
              key={faq.id}
              className={`${isVisible ? "block" : "hidden"} scroll-mt-28 overflow-hidden rounded-[1.4rem] border transition duration-300 sm:rounded-[1.65rem] ${
                isOpen
                  ? "border-vet-orange/30 bg-white shadow-[0_20px_50px_rgba(16,73,78,.10)]"
                  : "border-vet-deepTeal/10 bg-white/80 shadow-[0_8px_24px_rgba(16,73,78,.045)] hover:border-vet-aqua/35 hover:bg-white"
              }`}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${faq.id}-answer`}
                  className="focus-ring flex w-full items-start gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5 sm:py-5"
                >
                  <span
                    className={`mt-0.5 inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold sm:h-10 sm:min-w-10 sm:text-xs ${
                      isOpen ? "bg-vet-orange text-white" : "bg-vet-sky text-vet-deepTeal"
                    }`}
                    aria-hidden="true"
                  >
                    {faq.number}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[.1em] sm:text-[10px] ${categoryClasses[faq.category]}`}>
                      <CategoryIcon category={faq.category} />
                      {faq.category}
                    </span>
                    <span className="mt-2 block font-display text-[clamp(1.25rem,1.55vw,1.65rem)] font-semibold leading-[1.12] text-vet-deepTeal">
                      {faq.question}
                    </span>
                  </span>

                  <span
                    className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition sm:h-10 sm:w-10 ${
                      isOpen
                        ? "border-vet-orange bg-vet-orange text-white"
                        : "border-vet-deepTeal/10 bg-vet-cream text-vet-deepTeal"
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
              </h3>

              <div
                id={`${faq.id}-answer`}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-vet-deepTeal/10 px-4 pb-5 pt-4 sm:px-5 sm:pb-6">
                    <AnswerContent faq={faq} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-center gap-3 sm:mt-7">
        <p className="text-xs font-bold tracking-[.03em] text-vet-muted" aria-live="polite">
          Showing {effectiveVisibleCount} of {filteredFaqs.length} {activeFilter === "All" ? "questions" : `${activeFilter} questions`}
        </p>

        {filteredFaqs.length > INITIAL_COUNT ? (
          <button
            type="button"
            onClick={showMore}
            className="focus-ring inline-flex min-h-12 items-center gap-2 rounded-full bg-vet-deepTeal px-6 py-3 text-sm font-extrabold text-white shadow-[0_16px_36px_rgba(0,75,85,.18)] transition hover:-translate-y-0.5 hover:bg-vet-richTeal"
          >
            {moreLabel}
            {allVisible ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        ) : null}
      </div>
    </div>
  );
}
