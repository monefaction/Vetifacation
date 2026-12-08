import Link from "next/link";
import BookingButton from "@/components/buttons/BookingButton";
import type { VeterinaryArticle } from "../article-types";

export default function ArticleFinalCTA({ service }: { service: VeterinaryArticle["service"] }) {
  return (
    <section aria-labelledby="article-care-guidance" className="mb-10 rounded-[1.5rem] border border-vet-deepTeal/10 bg-gradient-to-br from-vet-warmCream to-vet-sage/50 px-5 py-7 sm:px-8 sm:py-9">
      <h2 id="article-care-guidance" className="font-display text-[2rem] font-semibold leading-tight text-vet-deepTeal sm:text-[2.4rem]">Personalized care, with compassion</h2>
      <p className="mt-3 max-w-[65ch] text-[16px] leading-[1.75] text-vet-body">
        Your pet&apos;s circumstances are unique. Learn about the in-home services available and talk with a veterinary professional about your questions and options.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <BookingButton />
        <Link className="focus-ring rounded font-semibold text-vet-deepTeal underline underline-offset-4" href={service.href}>{service.title}</Link>
      </div>
    </section>
  );
}
