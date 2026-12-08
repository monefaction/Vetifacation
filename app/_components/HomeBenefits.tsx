import ViewportImage from "@/components/media/ViewportImage";
import { homeBenefits } from "@/data/benefits";
import { HomeScreenReveal, HomeStagger, HomeStaggerItem } from "@/components/effects/HomePageMotion";

const numberThemes = [
  "bg-vet-richTeal text-white",
  "bg-vet-blue text-white",
  "bg-vet-gold text-vet-deepTeal",
  "bg-vet-orange text-white",
] as const;

const rowThemes = [
  "from-vet-aqua/[.13] to-white",
  "from-vet-sky/75 to-white",
  "from-vet-gold/[.14] to-white",
  "from-vet-orange/[.09] to-white",
] as const;

export default function HomeBenefits() {
  return (
    <section className="relative overflow-hidden bg-vet-ivory py-12 sm:py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-24 top-14 h-72 w-72 rounded-full bg-vet-aqua/10 blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-vet-gold/10 blur-xl md:blur-3xl" />

      <div className="relative mx-auto w-full max-w-content px-4 md:px-6 xl:px-8">
        <div className="overflow-hidden rounded-[1.6rem] border border-vet-deepTeal/10 bg-white shadow-[0_28px_80px_rgba(18,63,67,0.12)] sm:rounded-[2rem] lg:grid lg:grid-cols-[minmax(0,0.39fr)_minmax(0,0.61fr)]">
          <HomeScreenReveal preset="left" className="relative flex min-h-0 min-w-0 flex-col items-center justify-center overflow-hidden bg-vet-deepTeal px-5 py-9 text-center sm:min-h-[390px] sm:px-7 sm:py-12 md:px-12 lg:min-h-[560px] lg:px-11" amount={0.18}>
            <div className="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full border border-vet-aqua/20" />
            <div className="pointer-events-none absolute -left-5 -top-5 h-28 w-28 rounded-full border border-vet-aqua/15" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-vet-richTeal/60 blur-lg md:blur-2xl" />

            <div className="relative max-w-[430px]">
              <p className="font-display text-[0.82rem] font-semibold uppercase tracking-[.18em] text-vet-gold">
                Why Choose Vetifaction
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.45rem,12vw,3.15rem)] leading-[.92] tracking-[-.035em] text-white sm:mt-5 sm:text-[clamp(3rem,5vw,5.4rem)] sm:leading-[.88]">
                Care designed around comfort, clarity, and your pet.
              </h2>
              <div className="mx-auto mt-5 h-px w-14 bg-vet-gold sm:mt-7 sm:w-16" />
              <div className="mx-auto mt-5 max-w-[35rem] rounded-[1.2rem] border border-white/15 bg-white/[.09] px-4 py-3.5 shadow-[0_14px_36px_rgba(0,0,0,0.10)] backdrop-blur-sm sm:mt-7 sm:rounded-[1.35rem] sm:px-5 sm:py-4 md:px-6 md:py-5">
                <p className="text-[16px] font-medium leading-6 text-white sm:text-[1rem] sm:leading-7 md:text-[1.08rem] md:leading-8">
                  In-home veterinary care can create a calmer experience while giving families thoughtful time to discuss their pet&apos;s health, comfort, and quality of life.
                </p>
              </div>
              <p className="mx-auto mt-6 max-w-xs font-display text-lg leading-snug text-vet-aqua sm:mt-8 sm:text-xl">
                Thoughtful care. In the place your pet knows best.
              </p>
            </div>
          </HomeScreenReveal>

          <div className="relative min-w-0 px-4 py-5 sm:px-8 sm:py-8 md:py-10 lg:px-12 lg:py-12 xl:px-16">
            <HomeStagger className="space-y-3 sm:hidden" delay={0.04} stagger={0.06} amount={0.08}>
              {homeBenefits.map((item, index) => (
                <HomeStaggerItem key={`mobile-${item.title}`} direction="up" hover={false}>
                  <article
                    className={`relative overflow-hidden rounded-[1.35rem] border border-vet-deepTeal/10 bg-gradient-to-br ${rowThemes[index]} px-4 py-4 shadow-[0_12px_32px_rgba(18,63,67,0.07)]`}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-white font-display text-[1rem] font-semibold shadow-[0_8px_20px_rgba(18,63,67,0.14)] ${numberThemes[index]}`}
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </div>

                      <div className="min-w-0 flex-1 pt-0.5">
                        <h3 className="break-words font-display text-[clamp(1.15rem,5.4vw,1.38rem)] font-semibold leading-[1.08] tracking-[-.02em] text-vet-deepTeal">
                          {item.title}
                        </h3>
                      </div>

                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-vet-deepTeal/10 bg-white/90 shadow-sm">
                        <ViewportImage media="(max-width: 639px)" src={item.icon} alt="" width={25} height={25} sizes="24px" className="h-6 w-6 object-contain" />
                      </span>
                    </div>

                    <p className="mt-3 text-[16px] leading-[1.55rem] text-vet-muted">
                      {item.description}
                    </p>

                    <div className={`absolute inset-x-0 bottom-0 h-[3px] ${index === 0 ? "bg-vet-richTeal" : index === 1 ? "bg-vet-blue" : index === 2 ? "bg-vet-gold" : "bg-vet-orange"}`} />
                  </article>
                </HomeStaggerItem>
              ))}
            </HomeStagger>

            <div className="pointer-events-none absolute left-[3.25rem] top-12 hidden h-[calc(100%-6rem)] w-px bg-vet-deepTeal/10 sm:block lg:left-[3.75rem]" />

            <HomeStagger className="hidden space-y-4 sm:block md:space-y-5" delay={0.08} stagger={0.1} amount={0.12}>
              {homeBenefits.map((item, index) => (
                <HomeStaggerItem key={item.title} direction="right" hover={false}>
                <article
                  className={`group relative overflow-hidden rounded-[1.55rem] border border-vet-deepTeal/10 bg-gradient-to-r ${rowThemes[index]} px-5 py-6 pl-20 shadow-[0_14px_40px_rgba(18,63,67,0.07)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(18,63,67,0.11)] sm:pl-24 md:px-7 md:py-7 md:pl-28`}
                >
                  <div
                    className={`absolute left-4 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-white font-display text-2xl font-semibold shadow-[0_10px_28px_rgba(18,63,67,0.18)] sm:left-5 sm:h-16 sm:w-16 md:left-6 md:h-[4.6rem] md:w-[4.6rem] md:text-[1.85rem] ${numberThemes[index]}`}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="flex items-start gap-4 md:gap-5">
                    <div className="min-w-0 flex-1 text-center sm:text-left">
                      <h3 className="font-display text-[1.65rem] font-semibold leading-[1.02] tracking-[-.02em] text-vet-deepTeal md:text-[1.9rem]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[15.5px] leading-6 text-vet-muted md:text-[0.95rem] md:leading-6">
                        {item.description}
                      </p>
                    </div>

                    <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-vet-deepTeal/10 bg-white/85 shadow-sm md:flex">
                      <ViewportImage media="(min-width: 768px)" src={item.icon} alt="" width={27} height={27} sizes="27px" className="h-7 w-7 object-contain" />
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-20 right-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-vet-richTeal via-vet-aqua to-transparent transition-transform duration-300 group-hover:scale-x-100 sm:left-24 md:left-28" />
                </article>
                </HomeStaggerItem>
              ))}
            </HomeStagger>
          </div>
        </div>
      </div>
    </section>
  );
}
