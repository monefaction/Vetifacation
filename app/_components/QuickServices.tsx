import QuickServiceCard from "./QuickServiceCard";
import QuickServicesMobileSlider from "./QuickServicesMobileSlider";
import { homepageServices } from "@/data/services";
import { HomeScreenReveal, HomeStagger, HomeStaggerItem } from "@/components/effects/HomePageMotion";

export default function QuickServices() {
  return (
    <section className="relative overflow-hidden bg-vet-cream py-14 md:py-16 lg:py-20">
      <div className="pointer-events-none absolute -left-24 top-28 h-64 w-64 rounded-full bg-vet-aqua/10 blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-vet-gold/[.12] blur-xl md:blur-3xl" />

      <div className="relative mx-auto max-w-content px-4 md:px-6 xl:px-8">
        <HomeScreenReveal preset="soft" className="vet-section-header" amount={0.25}>
          <p className="font-display text-sm font-semibold uppercase tracking-[.18em] text-vet-orange">
            Care for Every Stage
          </p>
          <h2 className="mx-auto mt-3 max-w-4xl font-display text-[clamp(2.7rem,4.5vw,4.9rem)] font-semibold leading-[.94] tracking-[-.025em] text-vet-deepTeal">
            Veterinary Care, Right Where Your Pet Feels at Home
          </h2>
          <p className="vet-section-copy mx-auto mt-4 max-w-3xl text-base leading-7 text-vet-muted md:text-[1.05rem]">
            Explore Vetifaction&apos;s in-home veterinary services, thoughtfully designed around comfort, convenience, and personalized care.
          </p>
        </HomeScreenReveal>

        <div className="relative z-10 mt-9 lg:mt-11">
          <QuickServicesMobileSlider />

          <HomeStagger
            className="hidden sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 xl:grid-cols-4 xl:gap-x-5 xl:gap-y-8"
            stagger={0.08}
            amount={0.12}
          >
            {homepageServices.map((service) => (
              <HomeStaggerItem key={service.slug} className="h-full" direction="scale">
                <QuickServiceCard
                  title={service.shortTitle}
                  description={service.description}
                  href={service.href}
                  theme={service.theme}
                  image={service.homeImage}
                  imageAlt={service.title}
                  icon={service.icon}
                  media="(min-width: 640px)"
                />
              </HomeStaggerItem>
            ))}
          </HomeStagger>
        </div>
      </div>
    </section>
  );
}
