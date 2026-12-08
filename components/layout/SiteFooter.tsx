import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import { business } from "@/data/business";
import { cityPages } from "@/data/city-pages";
import { services } from "@/data/services";
import FooterNavigation from "./FooterNavigation";
import NewsletterSignup from "./NewsletterSignup";
import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";
import { socialLinks } from "@/config/social";

const socialIcons = { Facebook, Instagram, YouTube: Youtube } as const;

export default function SiteFooter() {
  return (
    <footer data-footer-design="home-locked" className="site-footer-home-locked relative overflow-hidden border-t border-vet-deepTeal/10 bg-[linear-gradient(135deg,#EEF7F4_0%,#FFF9F0_42%,#E3F3F5_100%)] text-vet-deepTeal">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-vet-aqua/[.16] blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-16 h-80 w-80 rounded-full bg-vet-gold/[.16] blur-xl md:blur-3xl" />

      <div className="mx-auto max-w-content px-4 pb-6 pt-9 md:px-6 md:pb-7 md:pt-12 lg:pb-9 lg:pt-16 xl:px-8">
        <div className="grid items-start gap-7 md:gap-9 lg:grid-cols-[1.2fr_.72fr_.9fr_1.18fr] lg:gap-8 xl:gap-10">
          <div className="max-w-[31rem] max-md:text-center">
            <p className="font-display text-sm font-semibold uppercase tracking-[.2em] text-vet-orange">Care at home</p>
            <h2 className="mx-auto mt-3 max-w-[22rem] font-display text-[2.55rem] font-semibold leading-[.98] tracking-[-.035em] text-vet-deepTeal sm:text-[2.8rem] md:mx-0 md:max-w-[29rem] md:text-5xl md:leading-[.96]">
              Calm care. Clear guidance. Right at home.
            </h2>
            <p className="mx-auto mt-4 max-w-[28rem] text-[15.5px] leading-6 text-vet-muted md:mx-0 md:mt-5 md:leading-7">
              Mobile in-home veterinary care across Greater Houston, designed around your pet&apos;s comfort, dignity, and quality of life.
            </p>

            <div className="mx-auto mt-5 grid w-full max-w-[24rem] grid-cols-1 gap-2.5 sm:grid-cols-2 md:mx-0 md:mt-6 md:max-w-[30rem] lg:max-w-sm lg:grid-cols-1 xl:max-w-[30rem] xl:grid-cols-2">
              {contactConfig.phone ? (
                <a
                  href={`tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`}
                  aria-label={`Call Vetifaction at ${contactConfig.phone}`}
                  className="group inline-flex min-h-[3.15rem] w-full items-center justify-center gap-2.5 rounded-full border border-vet-deepTeal/15 bg-white px-4 py-2.5 text-center text-[13px] font-extrabold leading-tight text-vet-deepTeal shadow-[0_12px_30px_rgba(18,63,61,.08)] transition hover:-translate-y-0.5 hover:border-vet-richTeal/35 hover:bg-vet-sky focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vet-richTeal/35 focus-visible:ring-offset-2 sm:text-sm"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-vet-aqua/15 text-vet-richTeal transition group-hover:bg-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">Call Vetifaction</span>
                </a>
              ) : null}

              <Link
                href={bookingConfig.url}
                className="group inline-flex min-h-[3.15rem] w-full items-center justify-center gap-2.5 rounded-full bg-vet-orange px-4 py-2.5 text-center text-[13px] font-extrabold leading-tight text-white shadow-[0_14px_34px_rgba(244,122,39,.22)] transition hover:-translate-y-0.5 hover:bg-vet-tangerine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vet-orange/35 focus-visible:ring-offset-2 sm:text-sm"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/15 text-white transition group-hover:bg-white/20">
                  <CalendarDays className="h-4 w-4" />
                </span>
                <span className="min-w-0">Book an Appointment</span>
              </Link>
            </div>

          </div>

          <div className="lg:pt-1">
            <h3 className="font-display text-2xl font-semibold tracking-[-.02em] text-vet-deepTeal">Explore</h3>
            <div className="mt-4">
              <FooterNavigation />
            </div>
          </div>

          <div className="lg:pt-1">
            <h3 className="font-display text-2xl font-semibold tracking-[-.02em] text-vet-deepTeal">Services</h3>
            <nav className="mt-4 grid gap-2.5" aria-label="Footer services">
              {services.slice(0, 7).map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="group inline-flex items-center gap-2 text-sm font-medium text-vet-muted transition hover:text-vet-deepTeal"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-vet-aqua transition group-hover:bg-vet-orange" />
                  {service.shortTitle}
                </Link>
              ))}
            </nav>
          </div>

          <div className="rounded-[1.6rem] border border-vet-deepTeal/10 bg-white/[.82] p-4 shadow-[0_24px_70px_rgba(18,63,61,.11)] backdrop-blur md:rounded-[2rem] md:p-6">
            <NewsletterSignup />

            <div className="mt-5 grid gap-4 border-t border-vet-deepTeal/10 pt-5 text-sm text-vet-muted md:mt-6 md:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-vet-gold/25 text-vet-deepTeal">
                  <Clock3 className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[.12em] text-vet-muted">Hours</span>
                  <span className="mt-0.5 block font-semibold text-vet-deepTeal">{business.hours.label}</span>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-vet-aqua/20 text-vet-richTeal">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[.12em] text-vet-muted">Practice</span>
                  <span className="mt-0.5 block font-semibold leading-5 text-vet-deepTeal">Service-area veterinary care</span>
                </div>
              </div>
              {contactConfig.email ? (
                <div className="flex items-start gap-3 md:col-span-2 lg:col-span-1">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-vet-aqua/20 text-vet-richTeal">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-[.12em] text-vet-muted">Email</span>
                    <a
                      href={`mailto:${contactConfig.email}`}
                      className="mt-0.5 block break-all font-semibold leading-5 text-vet-deepTeal transition hover:text-vet-richTeal sm:break-normal"
                    >
                      {contactConfig.email}
                    </a>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-vet-deepTeal/10 pt-6 md:mt-10 md:pt-8 lg:mt-12 lg:pt-9">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-vet-deepTeal/10 bg-white/[.48] px-4 py-5 shadow-[0_18px_55px_rgba(18,63,61,.07)] backdrop-blur md:rounded-[2rem] md:px-7 md:py-6 lg:px-8 lg:py-7">
            <div className="pointer-events-none absolute -left-12 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-vet-aqua/[.12] blur-xl md:blur-3xl" />
            <div className="pointer-events-none absolute right-6 top-0 h-28 w-36 rounded-full bg-vet-gold/10 blur-xl md:blur-3xl" />

            <div className="relative grid items-center gap-5 md:gap-7 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,.9fr)] lg:gap-10">
              <Link href="/" prefetch={false} aria-label="Vetifaction home" className="group grid min-w-0 grid-cols-1 justify-items-center gap-2 text-center md:grid-cols-[auto_1fr] md:items-center md:justify-items-stretch md:gap-6">
                <span className="relative h-[5.25rem] w-[6.4rem] shrink-0 md:h-28 md:w-32 lg:h-32 lg:w-36">
                  <Image
                    src="/logo/vetifaction-final-mark-header.webp"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 144px, (min-width: 768px) 128px, 102px"
                    className="object-contain drop-shadow-[0_14px_26px_rgba(18,63,61,.15)] transition-transform duration-300 group-hover:-translate-y-1"
                  />
                </span>
                <span className="w-fit min-w-0 text-center">
                  <span className="block font-display text-[clamp(2.85rem,13vw,3.5rem)] font-semibold leading-[.82] tracking-[-.055em] text-vet-deepTeal md:text-[clamp(4rem,7.6vw,7.6rem)] md:leading-[.76] md:tracking-[-.06em]">
                    Vetifaction
                  </span>
                  <span className="mx-auto mt-2 block w-fit text-center text-[9px] font-extrabold uppercase tracking-[.24em] text-vet-orange sm:text-[10px] sm:tracking-[.30em] md:mt-4 md:text-xs md:tracking-[.48em] lg:text-sm">
                    Veterinary Services
                  </span>
                </span>
              </Link>

              <div className="flex flex-col items-center gap-4 text-center md:items-start md:gap-5 md:text-left lg:items-end lg:text-right">
                <nav
                  className="flex flex-wrap justify-center gap-x-3 gap-y-3 text-xs font-semibold text-vet-deepTeal md:justify-start md:gap-x-4 md:gap-y-3 md:text-sm lg:justify-end"
                  aria-label="Vetifaction city service areas"
                >
                  {cityPages.map((area) => (
                    <Link key={area.slug} href={`/${area.slug}`} className="whitespace-nowrap rounded-full border border-vet-deepTeal/10 bg-white/70 px-3 py-2 shadow-[0_8px_20px_rgba(18,63,61,.05)] transition hover:text-vet-orange focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vet-richTeal md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-0 md:shadow-none">
                      {area.city}, TX
                    </Link>
                  ))}
                </nav>

                <div className="flex items-center gap-2" aria-label="Vetifaction social media">
                  <span className="mr-1 text-xs font-extrabold uppercase tracking-[.16em] text-vet-muted">Follow</span>
                  {socialLinks.map(({ label, href }) => {
                    const Icon = socialIcons[label];
                    return (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Vetifaction on ${label}`}
                        title={`Vetifaction on ${label}`}
                        className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-vet-deepTeal/[.12] bg-white/[.80] text-vet-deepTeal transition hover:-translate-y-0.5 hover:border-vet-orange/[.30] hover:bg-white hover:text-vet-orange"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-vet-deepTeal/10 bg-white/[.42]">
        <div className="mx-auto flex max-w-content flex-col items-center gap-3 px-4 py-5 text-center text-xs font-medium text-vet-muted md:flex-row md:items-center md:px-6 md:text-left xl:px-8">
          <div className="flex min-w-0 flex-col items-center gap-1 text-center md:items-start md:text-left">
            <span>© {new Date().getFullYear()} {business.legalName}. All rights reserved.</span>
            <a
              href="https://monefaction.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Powered by Monefaction (opens in a new tab)"
              className="inline-flex items-center gap-1 rounded-sm text-vet-muted transition hover:text-vet-deepTeal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vet-richTeal"
            >
              <span>Powered by</span>
              <span className="font-bold text-vet-richTeal underline decoration-vet-richTeal/30 underline-offset-2 transition hover:text-vet-orange">Monefaction</span>
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:ml-auto md:justify-start md:gap-5">
            {/* Policy pages are unfinished and noindex; restore their links only after approved content is published. */}
            <Link className="transition hover:text-vet-deepTeal" href="/contact">Policy &amp; accessibility inquiries</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
