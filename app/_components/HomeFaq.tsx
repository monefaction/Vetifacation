import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, Mail, MapPin, PawPrint, Phone, ShieldCheck } from "lucide-react";
import DeferredHomeFaqAccordion from "@/app/_components/DeferredHomeFaqAccordion";
import HomeFaqStaticPreview from "@/app/_components/HomeFaqStaticPreview";
import FaqSchema from "@/components/schema/FaqSchema";
import { business } from "@/data/business";
import { homeFaqs } from "@/data/home-faqs";
import { contactConfig } from "@/config/contact";
import { HomeScreenReveal } from "@/components/effects/HomePageMotion";

export default function HomeFaq() {
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;

  return (
    <section
      className="relative overflow-hidden border-y border-vet-deepTeal/10 bg-gradient-to-br from-white via-vet-cream to-vet-sky/30 py-16 md:py-20 lg:py-24"
      aria-labelledby="home-faq-title"
    >
      <FaqSchema items={homeFaqs} />

      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-vet-aqua/20 blur-xl md:blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-16 h-80 w-80 rounded-full bg-vet-gold/20 blur-xl md:blur-3xl" />

      <div className="relative mx-auto w-full max-w-content min-w-0 px-4 md:px-6 xl:px-8">
        <HomeScreenReveal preset="soft" className="mx-auto max-w-4xl text-center" amount={0.22}>
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-vet-richTeal/20 bg-white px-4 py-2 font-subheading text-xs uppercase tracking-[.16em] text-vet-richTeal shadow-sm">
            <PawPrint className="h-4 w-4 text-vet-orange" />
            Frequently Asked Questions
          </p>
          <h2
            id="home-faq-title"
            className="mx-auto mt-5 max-w-4xl break-words font-display text-[clamp(2.4rem,10vw,3rem)] font-semibold leading-[1] sm:text-[clamp(3rem,5vw,5.25rem)] sm:leading-[.94] text-vet-deepTeal"
          >
            Frequently Asked Questions About In-Home Veterinary Care
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-[15.5px] leading-7 text-vet-body md:text-base md:leading-8">
            Get answers about Vetifaction mobile veterinary services, pricing, service areas, appointments, senior pet care, and in-home veterinary visits for dogs and cats.
          </p>
        </HomeScreenReveal>

        <div className="mt-12 grid min-w-0 items-start gap-7 lg:grid-cols-[minmax(0,.38fr)_minmax(0,.62fr)] xl:gap-10">
          <HomeScreenReveal preset="left" className="lg:sticky lg:top-28" amount={0.1}>
            <div className="relative overflow-hidden rounded-[2.2rem] border border-vet-deepTeal/10 bg-gradient-to-b from-vet-warmCream/75 via-white/45 to-vet-sky/35 px-4 pt-5 shadow-[0_28px_70px_rgba(18,63,67,.10)] sm:px-6 sm:pt-6">
              <div className="pointer-events-none absolute left-8 top-10 h-32 w-32 rounded-full bg-vet-gold/25 blur-lg md:blur-2xl" />
              <div className="pointer-events-none absolute bottom-20 right-4 h-36 w-36 rounded-full bg-vet-aqua/20 blur-lg md:blur-2xl" />

              <div className="relative flex min-h-[360px] items-end justify-center sm:min-h-[420px] lg:min-h-[455px]">
                <Image
                  src="/images/home/faq-dog-cutout.webp"
                  alt="Happy dog looking toward the Vetifaction frequently asked questions"
                  width={1448}
                  height={1086}
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="relative z-10 h-auto w-full max-w-full translate-y-3 object-contain object-bottom lg:w-[118%] lg:max-w-none lg:-translate-x-5 lg:translate-y-5"
                />
              </div>

              <div className="relative z-20 -mt-2 grid gap-2 pb-5 sm:grid-cols-3 lg:grid-cols-1 lg:pb-6">
                <div className="flex items-center gap-3 rounded-[1.2rem] border border-vet-deepTeal/10 bg-white/90 p-3.5 text-vet-deepTeal shadow-sm backdrop-blur-sm">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vet-sky">
                    <Clock3 className="h-[18px] w-[18px] text-vet-richTeal" />
                  </span>
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[.14em] text-vet-muted">Hours</p>
                    <p className="mt-0.5 font-display text-lg font-semibold">{business.hours.label}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-[1.2rem] border border-vet-deepTeal/10 bg-white/90 p-3.5 text-vet-deepTeal shadow-sm backdrop-blur-sm">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vet-sage">
                    <MapPin className="h-[18px] w-[18px] text-vet-richTeal" />
                  </span>
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[.14em] text-vet-muted">Service area</p>
                    <p className="mt-0.5 font-display text-lg font-semibold">Greater Houston</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-[1.2rem] border border-vet-deepTeal/10 bg-white/90 p-3.5 text-vet-deepTeal shadow-sm backdrop-blur-sm">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vet-warmCream">
                    <ShieldCheck className="h-[18px] w-[18px] text-vet-orange" />
                  </span>
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[.14em] text-vet-muted">Care</p>
                    <p className="mt-0.5 font-display text-lg font-semibold">Dogs &amp; cats at home</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-[1.75rem] bg-vet-orange p-5 text-white shadow-[0_20px_50px_rgba(244,122,39,.22)]">
              <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-white/75">Still have a question?</p>
              <p className="mt-2 font-display text-3xl font-semibold leading-none">Talk with Vetifaction.</p>
              <div className="mt-5 grid gap-2">
                <Link
                  href={phoneHref}
                  className="focus-ring flex min-w-0 items-center justify-between gap-2 rounded-full bg-white px-3 py-3 sm:px-4 text-sm font-extrabold text-vet-deepTeal transition hover:-translate-y-0.5"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Phone className="h-4 w-4" />
                    {contactConfig.phone}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`mailto:${contactConfig.email}`}
                  className="focus-ring flex min-w-0 items-center justify-between gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-3 sm:px-4 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {contactConfig.email}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </HomeScreenReveal>

          <HomeScreenReveal
            preset="right"
            className="rounded-[2.2rem] border border-vet-deepTeal/10 bg-white/50 p-3 shadow-[0_24px_70px_rgba(18,63,67,.08)] backdrop-blur-sm sm:p-5 md:p-6"
            delay={0.08}
            amount={0.08}
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4 px-2">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-vet-orange">Answers for pet families</p>
                <h3 className="mt-2 font-display text-[clamp(2rem,3vw,3rem)] font-semibold leading-none text-vet-deepTeal">
                  Start with the questions we hear most.
                </h3>
              </div>
              <span className="rounded-full bg-vet-deepTeal px-4 py-2 text-xs font-extrabold text-white">20 helpful answers</span>
            </div>

            <DeferredHomeFaqAccordion faqs={homeFaqs}>
              <HomeFaqStaticPreview faqs={homeFaqs} />
            </DeferredHomeFaqAccordion>
          </HomeScreenReveal>
        </div>
      </div>
    </section>
  );
}
