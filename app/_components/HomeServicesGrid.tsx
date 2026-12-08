import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";

const accents = [
  "#35b8ae",
  "#176c67",
  "#e76628",
  "#5faac7",
  "#7fa987",
  "#e7b94b",
  "#176c67",
  "#f27a32",
] as const;

export default function HomeServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-vet-cream py-16 md:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[46rem] -translate-x-1/2 rounded-full bg-vet-aqua/[.10] blur-xl md:blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-vet-gold/[.12] blur-xl md:blur-3xl"
      />

      <div className="relative mx-auto max-w-content px-4 md:px-6 xl:px-8">
        <header className="mx-auto max-w-4xl text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-vet-orange/[.18] bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-vet-orange" />
            <p className="font-subheading text-[11px] uppercase tracking-[.18em] text-vet-orange md:text-xs">
              Our Services
            </p>
            <span className="h-2 w-2 rounded-full bg-vet-orange" />
          </div>

          <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(2.65rem,5vw,4.9rem)] leading-[.98] tracking-[-.025em] text-vet-deepTeal">
            Thoughtful Veterinary Care for Every Stage of Life
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-vet-muted md:text-lg md:leading-8">
            Whether your pet needs routine care, medical attention, support through aging or chronic illness, or compassionate end-of-life guidance, Vetifaction provides personalized veterinary care in the comfort of home.
          </p>
        </header>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={service.href}
              className="focus-ring group relative flex min-h-[245px] flex-col overflow-hidden text-center rounded-[1.75rem] border border-vet-deepTeal/[.10] bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-vet-richTeal/[.22] hover:shadow-[0_24px_60px_rgba(18,63,61,.14)] md:p-7"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ backgroundColor: accents[index] }}
              />

              <div className="flex items-start justify-between gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-vet-cream shadow-sm ring-1 ring-vet-deepTeal/[.07] transition duration-300 group-hover:scale-[1.04]">
                  <Image src={service.icon} alt="" width={31} height={31} sizes="31px" />
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-vet-deepTeal/[.12] bg-white text-vet-deepTeal transition duration-300 group-hover:border-vet-richTeal group-hover:bg-vet-richTeal group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>

              <div className="mt-7 text-center">
                <h3 className="font-display text-[1.65rem] font-semibold leading-[1.05] text-vet-deepTeal md:text-[1.8rem]">
                  {service.shortTitle}
                </h3>
                <p className="mx-auto mt-3 max-w-xs text-[15.5px] leading-6 text-vet-muted">
                  {service.description}
                </p>
              </div>

              <div className="mt-auto pt-6">
                <span className="inline-flex items-center gap-2 font-subheading text-xs uppercase tracking-[.12em] text-vet-richTeal">
                  Learn more
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: accents[index] }}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
