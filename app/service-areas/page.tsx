import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { cityPages } from "@/data/city-pages";
import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Mobile Veterinary Service Areas in Greater Houston, TX",
  description:
    "Explore Vetifaction's mobile veterinary service-area pages for Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Fulshear, Stafford, Cypress and Houston. Check address coverage.",
  alternates: { canonical: "/service-areas" },
  openGraph: {
    title: "Vetifaction Mobile Vet Service Areas",
    description:
      "Explore nine Greater Houston-area mobile veterinary locations and confirm your address before requesting an appointment.",
    url: new URL("/service-areas", siteConfig.url).toString(),
    type: "website",
  },
};

export default function ServiceAreasPage() {
  return (
    <div className="bg-vet-cream">
      <section className="bg-[linear-gradient(120deg,#E8F5F0,#FFF9F0_55%,#E8F4F7)] px-4 py-16 md:px-6 md:py-24 xl:px-8">
        <div className="mx-auto max-w-content">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-vet-orange">
            Where we visit
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.8rem,5vw,5rem)] leading-[1.02] text-vet-deepTeal">
            Mobile veterinary service areas across Greater Houston
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-vet-body">
            Vetifaction brings scheduled, in-home veterinary care to eligible
            addresses in the communities below. These pages describe the areas
            we consider for visits, not physical clinic locations or guaranteed
            coverage at every address.
          </p>
          <p className="mt-4 text-sm leading-7 text-vet-muted">
            Please confirm the precise address, type of care and current
            appointment availability before making plans. Emergency veterinary
            care must be obtained from an appropriate emergency facility.
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-vet-muted">
            Looking for the regional guide? Visit our{" "}
            <Link href="/mobile-vet-houston-tx" className="font-bold text-vet-richTeal hover:underline">
              Houston mobile veterinary care page
            </Link>{" "}
            to explore care options and connected city guides across Greater Houston.
          </p>
          <a
            href={bookingConfig.url}
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-vet-orange px-7 py-3 font-bold text-white shadow-card transition hover:bg-vet-tangerine"
          >
            Request an Appointment{" "}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </section>
      <section
        aria-labelledby="city-grid-title"
        className="mx-auto max-w-content px-4 py-16 md:px-6 xl:px-8"
      >
        <h2
          id="city-grid-title"
          className="font-display text-4xl text-vet-deepTeal"
        >
          Explore your city
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cityPages.map((city) => (
            <Link
              key={city.slug}
              href={`/${city.slug}`}
              className="group flex flex-col rounded-[1.5rem] border border-vet-deepTeal/10 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-vet-richTeal/35"
            >
              <MapPin
                className="h-7 w-7 text-vet-richTeal"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-[2rem] text-vet-deepTeal">
                {city.city}, TX
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-vet-muted">
                {city.tagline}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-vet-richTeal">
                View local care information{" "}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="bg-vet-ivory px-4 py-14 md:px-6 xl:px-8">
        <div className="mx-auto max-w-content">
          <h2 className="font-display text-3xl text-vet-deepTeal">
            What does a home visit include?
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-8 text-vet-muted">
            Your veterinarian will discuss your pet&apos;s concerns and
            determine which services are suitable in a home setting. Learn about{" "}
            <Link
              href="/wellness-preventive-care"
              className="font-bold text-vet-richTeal hover:underline"
            >
              wellness care
            </Link>
            ,{" "}
            <Link
              href="/sick-pet-medical-care"
              className="font-bold text-vet-richTeal hover:underline"
            >
              sick-pet assessments
            </Link>{" "}
            and{" "}
            <Link
              href="/senior-geriatric-care"
              className="font-bold text-vet-richTeal hover:underline"
            >
              senior care
            </Link>
            . Other services include{" "}
            {services
              .filter(
                (s) =>
                  ![
                    "wellness-preventive-care",
                    "sick-pet-medical-care",
                    "senior-geriatric-care",
                  ].includes(s.slug),
              )
              .map((s, i, arr) => (
                <span key={s.slug}>
                  <Link
                    href={s.href}
                    className="font-bold text-vet-richTeal hover:underline"
                  >
                    {s.shortTitle.toLowerCase()}
                  </Link>
                  {i < arr.length - 1 ? ", " : "."}
                </span>
              ))}
          </p>
          <p className="mt-5 text-sm text-vet-muted">
            Questions about coverage? Call{" "}
            <a
              className="font-bold text-vet-richTeal"
              href={contactConfig.phoneHref}
            >
              {contactConfig.phone}
            </a>{" "}
            or email{" "}
            <a
              className="font-bold text-vet-richTeal"
              href={`mailto:${contactConfig.email}`}
            >
              {contactConfig.email}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
