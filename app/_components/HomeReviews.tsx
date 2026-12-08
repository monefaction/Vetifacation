import { Star } from "lucide-react";
import DeferredHomeReviewsSlider from "@/app/_components/DeferredHomeReviewsSlider";
import HomeReviewsStaticPreview from "@/app/_components/HomeReviewsStaticPreview";
import { homeReviews } from "@/data/home-reviews";
import { HomeScreenReveal } from "@/components/effects/HomePageMotion";

export default function HomeReviews() {
  const verifiedReviews = homeReviews.filter((review) => !review.placeholder);
  if (!verifiedReviews.length) return null;
  return (
    <section
      className="relative hidden overflow-hidden bg-vet-cream py-12 md:block md:py-14 lg:py-16"
      aria-labelledby="home-reviews-title"
    >
      <div className="pointer-events-none absolute left-0 top-10 h-56 w-56 rounded-full bg-vet-aqua/10 blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-8 h-60 w-60 rounded-full bg-vet-gold/10 blur-xl md:blur-3xl" />

      <div className="relative mx-auto max-w-content px-4 md:px-6 xl:px-8">
        <HomeScreenReveal preset="soft" className="mx-auto max-w-4xl text-center" amount={0.25}>
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-vet-richTeal/15 bg-white px-4 py-2 font-subheading text-[12px] uppercase tracking-[.16em] text-vet-richTeal shadow-sm">
            <Star className="h-4 w-4 fill-vet-gold text-vet-gold" />
            Client Reviews
          </p>
          <h2
            id="home-reviews-title"
            className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.45rem,3.7vw,4.15rem)] leading-[.98] text-vet-deepTeal"
          >
            Loved by pets, trusted by owners with every visit
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-6 text-vet-body/75 md:text-[15px] md:leading-7">
            A cleaner, more focused review experience that keeps each client story easy to read without oversized statistics or heavy cards.
          </p>
        </HomeScreenReveal>

        <HomeScreenReveal preset="scale" amount={0.12} delay={0.05}>
          <DeferredHomeReviewsSlider reviews={verifiedReviews}>
            <HomeReviewsStaticPreview reviews={verifiedReviews} />
          </DeferredHomeReviewsSlider>
        </HomeScreenReveal>
      </div>
    </section>
  );
}
