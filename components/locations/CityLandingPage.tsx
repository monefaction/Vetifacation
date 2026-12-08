import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarDays,
  HeartHandshake,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { bookingConfig } from "@/config/booking";
import { contactConfig } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { cityPages, type CityPage } from "@/data/city-pages";

export function getCityPage(slug: string): CityPage {
  const page = cityPages.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`Missing city editorial content for ${slug}`);
  return page;
}

export function cityMetadata(page: CityPage): Metadata {
  const title = `Mobile Veterinarian in ${page.city}, TX | In-Home Pet Care`;
  const description = `Vetifaction offers scheduled in-home veterinary care in eligible ${page.city}, TX neighborhoods. Explore wellness, sick-pet and senior care; confirm coverage and book.`;
  const canonical = `/${page.slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      url: new URL(canonical, siteConfig.url).toString(),
      title: `${title} | Vetifaction`,
      description,
      locale: "en_US",
    },
    twitter: { card: "summary", title: `${title} | Vetifaction`, description },
  };
}

export default function CityLandingPage({ page }: { page: CityPage }) {
  const otherCities = cityPages.filter((item) => item.slug !== page.slug);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Mobile veterinary services in ${page.city}, Texas`,
    description: page.introduction,
    serviceType: "Scheduled in-home veterinary care",
    url: new URL(`/${page.slug}`, siteConfig.url).toString(),
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: {
      "@type": "City",
      name: page.city,
      address: {
        "@type": "PostalAddress",
        addressRegion: "TX",
        addressCountry: "US",
      },
    },
  };
  return (
    <article className="overflow-hidden bg-vet-cream text-vet-body">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([faqSchema, serviceSchema]).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <section
        className="relative overflow-hidden bg-[linear-gradient(120deg,#E8F5F0_0%,#FFF9F0_56%,#E8F4F7_100%)] px-4 pb-16 pt-12 md:px-6 md:pb-24 md:pt-20 xl:px-8"
        aria-labelledby="city-page-title"
      >
        <div className="pointer-events-none absolute -right-20 -top-16 h-72 w-72 rounded-full bg-vet-aqua/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-vet-gold/20 blur-3xl" />
        <div className="relative mx-auto max-w-content">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-sm font-semibold text-vet-muted"
          >
            <Link href="/" className="hover:text-vet-richTeal">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/service-areas" className="hover:text-vet-richTeal">
              Service Areas
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-vet-deepTeal">
              {page.city}
            </span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:gap-16">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-vet-richTeal">
                <MapPin size={16} aria-hidden="true" /> {page.countyContext} ·
                Texas
              </p>
              <h1
                id="city-page-title"
                className="max-w-4xl font-display text-[clamp(2.65rem,5.7vw,5.4rem)] font-semibold leading-[.97] tracking-[-.035em] text-vet-deepTeal"
              >
                Mobile Vet in {page.city}, TX
              </h1>
              <p className="mt-6 max-w-2xl font-display text-[clamp(1.6rem,2.7vw,2.5rem)] leading-[1.1] text-vet-richTeal">
                {page.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-vet-body md:text-lg">
                {page.introduction}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={bookingConfig.url}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-vet-orange px-7 py-3 text-sm font-bold text-white shadow-card transition hover:bg-vet-tangerine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vet-orange"
                >
                  <CalendarDays size={18} aria-hidden="true" /> Request an
                  Appointment
                </a>
                <a
                  href={contactConfig.phoneHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-vet-richTeal/20 bg-white px-7 py-3 text-sm font-bold text-vet-deepTeal shadow-sm transition hover:bg-vet-sky"
                >
                  <PhoneCall size={18} aria-hidden="true" />{" "}
                  {contactConfig.phone}
                </a>
              </div>
              <p className="mt-4 text-sm leading-6 text-vet-muted">
                Scheduled, non-emergency care. Exact address coverage and
                appointment availability must be confirmed.
              </p>
            </div>
            <aside
              className="rounded-[2rem] border border-vet-deepTeal/10 bg-white/90 p-6 shadow-[0_20px_65px_rgba(18,63,67,.10)] sm:p-9"
              aria-label="Plan a home visit"
            >
              <span className="inline-flex rounded-2xl bg-vet-sage p-3 text-vet-deepTeal">
                <HeartHandshake className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-3xl leading-tight text-vet-deepTeal sm:text-4xl">
                Care where your pet feels at home
              </h2>
              <p className="mt-4 text-base leading-7 text-vet-muted">
                We plan around your pet&apos;s needs and discuss whether a home
                appointment is suitable before arranging care in {page.city}.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-vet-sky/60 p-4 text-sm leading-6 text-vet-deepTeal">
                <ShieldCheck
                  size={21}
                  className="mt-0.5 shrink-0 text-vet-richTeal"
                  aria-hidden="true"
                />{" "}
                No walk-in office is implied by this location page; Vetifaction
                is a mobile service-area practice.
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 font-bold text-vet-richTeal hover:text-vet-deepTeal"
              >
                Ask about service coverage{" "}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-20 xl:px-8"
        aria-labelledby="city-care-title"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-vet-orange">
            Care options
          </p>
          <h2
            id="city-care-title"
            className="mt-3 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[1.04] text-vet-deepTeal"
          >
            How we can help pets in {page.city}
          </h2>
          <p className="mt-5 text-base leading-8 text-vet-muted">
            {page.careFocus}
          </p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {page.serviceHighlights.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col rounded-[1.6rem] border border-vet-deepTeal/10 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-vet-richTeal/35 sm:p-7"
            >
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl font-display text-2xl font-bold ${index === 1 ? "bg-vet-warmCream text-vet-orange" : "bg-vet-sky text-vet-richTeal"}`}
              >
                0{index + 1}
              </span>
              <h3 className="mt-6 font-display text-[1.85rem] leading-tight text-vet-deepTeal">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-vet-muted">
                {item.detail}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-vet-richTeal group-hover:text-vet-deepTeal">
                Explore service <ArrowRight size={17} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-7 text-sm leading-7 text-vet-muted">
          See all options, including{" "}
          <Link
            className="font-semibold text-vet-richTeal underline-offset-4 hover:underline"
            href="/hospice-palliative-care"
          >
            hospice and palliative care
          </Link>
          ,{" "}
          <Link
            className="font-semibold text-vet-richTeal underline-offset-4 hover:underline"
            href="/in-home-pet-euthanasia"
          >
            in-home euthanasia
          </Link>{" "}
          and{" "}
          <Link
            className="font-semibold text-vet-richTeal underline-offset-4 hover:underline"
            href="/cremation-aftercare"
          >
            aftercare coordination
          </Link>
          , when appropriate.
        </p>
      </section>

      <section
        className="bg-vet-ivory px-4 py-16 md:px-6 md:py-20 xl:px-8"
        aria-labelledby="local-visit-title"
      >
        <div className="mx-auto grid max-w-content gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-vet-orange">
              Local planning
            </p>
            <h2
              id="local-visit-title"
              className="mt-3 font-display text-[clamp(2.15rem,3.5vw,3.4rem)] leading-[1.06] text-vet-deepTeal"
            >
              Serving the {page.city} area thoughtfully
            </h2>
            <p className="mt-5 text-base leading-8 text-vet-body">
              {page.localContext}
            </p>
            <Link
              href="/service-areas"
              className="mt-5 inline-flex items-center gap-2 font-bold text-vet-richTeal hover:underline"
            >
              Explore all service areas{" "}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="rounded-[1.7rem] border border-vet-deepTeal/10 bg-white p-7 shadow-card sm:p-9">
            <h3 className="font-display text-[2rem] leading-tight text-vet-deepTeal">
              Preparing for your visit
            </h3>
            <p className="mt-4 text-base leading-8 text-vet-muted">
              {page.visitPlanning}
            </p>
            <p className="mt-5 rounded-xl bg-vet-warmCream p-4 text-sm leading-7 text-vet-deepTeal">
              An at-home exam is not a substitute for emergency care. Pets with
              breathing distress, collapse, severe bleeding or other
              life-threatening signs need immediate veterinary emergency
              attention.
            </p>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-content px-4 py-16 md:px-6 md:py-20 xl:px-8"
        aria-labelledby="city-faq-title"
      >
        <div className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-vet-orange">
            Common questions
          </p>
          <h2
            id="city-faq-title"
            className="mt-3 font-display text-[clamp(2.25rem,4vw,3.6rem)] leading-tight text-vet-deepTeal"
          >
            {page.city} mobile vet FAQs
          </h2>
          <div className="mt-8 space-y-4">
            {page.faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-vet-deepTeal/10 bg-white px-5 py-5 shadow-sm sm:px-7"
              >
                <summary className="cursor-pointer list-none pr-3 font-display text-[1.5rem] font-semibold leading-tight text-vet-deepTeal marker:hidden">
                  {faq.question}
                  <span
                    className="ml-2 text-vet-orange group-open:hidden"
                    aria-hidden="true"
                  >
                    +
                  </span>
                  <span
                    className="ml-2 hidden text-vet-orange group-open:inline"
                    aria-hidden="true"
                  >
                    −
                  </span>
                </summary>
                <p className="mt-4 border-t border-vet-deepTeal/10 pt-4 text-sm leading-7 text-vet-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-vet-deepTeal px-4 py-16 text-white md:px-6 md:py-20 xl:px-8">
        <div className="mx-auto max-w-content text-center">
          <p className="text-xs font-bold uppercase tracking-[.17em] text-vet-gold">
            Take the next step
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.5rem,4.6vw,4.5rem)] leading-[1.04]">
            Looking for a mobile vet in {page.city}?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/80">
            Tell us your address and what your pet needs. We&apos;ll help you
            understand coverage, scheduling and whether a home visit is the
            right fit.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href={bookingConfig.url}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-vet-orange px-7 py-3 font-bold text-white transition hover:bg-vet-tangerine"
            >
              Request an Appointment
            </a>
            <a
              href={`mailto:${contactConfig.email}`}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 py-3 font-bold text-white transition hover:bg-white/10"
            >
              {contactConfig.email}
            </a>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-content px-4 py-12 md:px-6 xl:px-8"
        aria-labelledby="nearby-cities-title"
      >
        <h2
          id="nearby-cities-title"
          className="font-display text-3xl text-vet-deepTeal"
        >
          Other Greater Houston service areas
        </h2>
        <nav
          aria-label="Other mobile vet city pages"
          className="mt-5 flex flex-wrap gap-2"
        >
          {otherCities.map((city) => (
            <Link
              key={city.slug}
              className="rounded-full border border-vet-deepTeal/15 bg-white px-4 py-2 text-sm font-semibold text-vet-richTeal transition hover:border-vet-richTeal hover:bg-vet-sky"
              href={`/${city.slug}`}
            >
              {city.city}, TX
            </Link>
          ))}
        </nav>
        <p className="mt-6 text-sm text-vet-muted">
          Explore our{" "}
          <Link
            className="font-bold text-vet-richTeal hover:underline"
            href="/service-areas"
          >
            service areas overview
          </Link>{" "}
          for coverage information.
        </p>
      </section>
    </article>
  );
}
