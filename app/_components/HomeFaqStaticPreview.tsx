import type { HomeFaq } from "@/data/home-faqs";

const INITIAL_FAQ_COUNT = 5;

const categoryStyles: Record<HomeFaq["category"], string> = {
  General: "border-vet-aqua/30 bg-vet-sky text-vet-richTeal",
  Services: "border-vet-orange/30 bg-vet-orange/10 text-vet-orange",
  Pricing: "border-vet-gold/40 bg-vet-warmCream text-vet-deepTeal",
  "Senior & Comfort": "border-vet-freshSage/40 bg-vet-sage/100 text-vet-deepTeal",
  Appointments: "border-vet-blue/30 bg-vet-sky/70 text-vet-deepTeal",
};

/**
 * Server-rendered, no-JS preview used while the below-the-fold accordion bundle
 * is deferred. Native <details> keeps the questions usable before hydration.
 */
export default function HomeFaqStaticPreview({ faqs }: { faqs: HomeFaq[] }) {
  const visibleFaqs = faqs.slice(0, INITIAL_FAQ_COUNT);

  return (
    <div>
      <div className="space-y-3">
        {visibleFaqs.map((faq, index) => (
          <details
            key={faq.id}
            open={index === 0}
            className="group overflow-hidden rounded-[1.6rem] border border-vet-deepTeal/10 bg-white/75 shadow-[0_8px_24px_rgba(18,63,67,.04)] open:border-vet-orange/30 open:bg-white open:shadow-[0_20px_48px_rgba(18,63,67,.10)]"
          >
            <summary className="focus-ring flex cursor-pointer list-none items-start gap-3 px-4 py-5 sm:gap-4 sm:px-5 text-left md:px-6 md:py-6 [&::-webkit-details-marker]:hidden">
              <span className="mt-0.5 hidden h-9 min-w-9 items-center justify-center rounded-full bg-vet-deepTeal text-xs font-extrabold text-white group-open:bg-vet-orange sm:inline-flex">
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

              <span className="mt-2 inline-flex h-9 w-9 shrink-0 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-vet-cream text-xl font-semibold leading-none text-vet-deepTeal group-open:border-vet-orange group-open:bg-vet-orange group-open:text-white">
                <span className="group-open:hidden" aria-hidden="true">+</span>
                <span className="hidden group-open:inline" aria-hidden="true">−</span>
              </span>
            </summary>

            <div className="border-t border-vet-deepTeal/10 px-4 pb-6 sm:px-5 pt-4 sm:pl-[5.3rem] md:pr-16">
              <p className="max-w-3xl text-[15.5px] leading-7 text-vet-body/100 md:text-[15px] md:leading-7">
                {faq.answer}
              </p>
            </div>
          </details>
        ))}
      </div>

      {faqs.length > INITIAL_FAQ_COUNT ? (
        <div className="mt-6 flex flex-col items-center gap-3" aria-hidden="true">
          <p className="text-xs font-bold tracking-[.04em] text-vet-muted">
            Showing {visibleFaqs.length} of {faqs.length} answers
          </p>
          <span className="inline-flex min-h-12 items-center gap-2 rounded-full border border-vet-richTeal/20 bg-vet-deepTeal px-6 text-sm font-extrabold text-white shadow-[0_16px_34px_rgba(18,63,67,.16)]">
            More FAQs <span aria-hidden="true">⌄</span>
          </span>
        </div>
      ) : null}
    </div>
  );
}
