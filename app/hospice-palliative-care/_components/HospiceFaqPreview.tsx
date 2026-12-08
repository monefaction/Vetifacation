import {
  HeartHandshake,
  Home,
  PawPrint,
  ShieldCheck,
} from "lucide-react";
import HospiceFaqAccordion from "./HospiceFaqAccordion";
import { hospiceAeoQuickAnswers } from "./hospiceFaqData";

const quickAnswerIcons = [Home, HeartHandshake, ShieldCheck] as const;

export default function HospiceFaqPreview() {
  return (
    <section
      id="all-faqs"
      aria-labelledby="hospice-faq-title"
      className="relative isolate overflow-hidden border-y border-vet-deepTeal/10 bg-[linear-gradient(145deg,#FFF8EC_0%,#FFFCF6_46%,#E6F6F4_100%)] py-11 sm:py-[3.5rem] lg:py-16 xl:py-[4.5rem]"
    >
      <div className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-vet-aqua/20 blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute -right-28 top-[34%] h-96 w-96 rounded-full bg-vet-gold/20 blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[42%] h-64 w-64 rounded-full bg-vet-sky/55 blur-xl md:blur-3xl" />

      <div className="relative mx-auto max-w-content px-4 sm:px-6 xl:px-8">
        <header className="mx-auto max-w-4xl text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-vet-orange/20 bg-white/80 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.18em] text-vet-orange shadow-sm sm:text-xs">
            <PawPrint className="h-4 w-4" aria-hidden="true" />
            Answers for pet families
          </p>
          <h2
            id="hospice-faq-title"
            className="mx-auto mt-4 max-w-4xl font-display text-[clamp(2.8rem,5.6vw,5.6rem)] font-semibold leading-[.9] text-vet-deepTeal"
          >
            Hospice &amp; Palliative Care FAQs
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-[15.5px] leading-7 text-vet-body sm:text-base sm:leading-8 lg:text-[1.05rem]">
            Clear, compassionate answers about pet hospice, palliative care, quality of life, comfort planning, and in-home veterinary support from Vetifaction.
          </p>
        </header>

        <div id="aeo-quick-answers" className="mt-7 sm:mt-9" aria-label="Quick answers about pet hospice and palliative care">
          <div className="mb-4 flex items-center justify-center gap-2 text-center">
            <span className="h-px w-8 bg-vet-orange/50" aria-hidden="true" />
            <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-vet-richTeal sm:text-xs">Quick answers</p>
            <span className="h-px w-8 bg-vet-orange/50" aria-hidden="true" />
          </div>

          <div className="grid gap-3 md:grid-cols-3 md:gap-4">
            {hospiceAeoQuickAnswers.map((item, index) => {
              const Icon = quickAnswerIcons[index] ?? PawPrint;

              return (
                <article
                  id={item.id}
                  key={item.id}
                  className="rounded-[1.6rem] border border-vet-deepTeal/10 bg-white/80 p-5 shadow-[0_16px_40px_rgba(16,73,78,.07)] backdrop-blur-sm sm:p-6"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-vet-sky text-vet-richTeal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[1.45rem] font-semibold leading-[1.08] text-vet-deepTeal sm:text-[1.6rem]">
                    {item.question}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-6 text-vet-body sm:leading-7">{item.answer}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-vet-deepTeal/10 bg-white/55 p-3 shadow-[0_24px_70px_rgba(16,73,78,.07)] backdrop-blur-sm sm:p-5 lg:mt-10 lg:p-6">
          <div className="mb-5 flex flex-col gap-3 px-1 sm:mb-6 sm:flex-row sm:items-end sm:justify-between sm:px-2">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.17em] text-vet-orange sm:text-xs">30 helpful answers</p>
              <h3 className="mt-2 font-display text-[clamp(2rem,3.1vw,3.2rem)] font-semibold leading-[.98] text-vet-deepTeal">
                Start with the question that matters today.
              </h3>
            </div>
            <p className="max-w-sm text-[13px] leading-5 text-vet-muted sm:text-right sm:text-sm sm:leading-6">
              Choose a topic, open any answer, or reveal more questions as you need them.
            </p>
          </div>

          <HospiceFaqAccordion />
        </div>

      </div>
    </section>
  );
}
