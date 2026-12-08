import { bookingConfig } from "@/config/booking";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Info,
  PawPrint,
  PhoneCall,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import { contactConfig } from "@/config/contact";

const services = [
  {
    title: "Veterinary Diagnostics & Advanced Imaging",
    image: "/images/concierge/services/service-diagnostics-cutout.webp",
    imageAlt: "Golden retriever beside a diagnostic monitor showing an X-ray image.",
    iconImage: "/images/concierge/services/icon-diagnostics.webp",
    iconAlt: "Diagnostics icon",
    description:
      "We help arrange access to X-rays, ultrasound, CT imaging, and laboratory testing through appropriate outside providers when indicated.",
    note:
      "Veterinary assessment or a referral may be required, depending on the service.",
  },
  {
    title: "Grooming & Non-Medical Pet Services",
    image: "/images/concierge/services/service-grooming-cutout.webp",
    imageAlt: "Small dog receiving grooming care.",
    iconImage: "/images/concierge/services/icon-grooming.webp",
    iconAlt: "Grooming services icon",
    description:
      "We help arrange grooming and other everyday pet-care services for both Vetifaction clients and non-clients.",
  },
  {
    title: "In-Home & Outside Services",
    image: "/images/concierge/services/service-inhome-cutout.webp",
    imageAlt: "Veterinary professional examining a golden retriever.",
    iconImage: "/images/concierge/services/icon-inhome.webp",
    iconAlt: "In-home veterinary services icon",
    description:
      "Vetifaction provides veterinary services within its scope of practice and coordinates with external providers when specialized facilities, equipment, or services are required.",
  },
  {
    title: "Personalized Guidance",
    image: "/images/concierge/services/service-guidance-cutout.webp",
    imageAlt: "Veterinary professional reviewing a pet profile on a tablet.",
    iconImage: "/images/concierge/services/icon-guidance.webp",
    iconAlt: "Personalized guidance icon",
    description:
      "For existing veterinary clients, we can draw on their pet's medical history to help guide care. For non-clients, we discuss their needs and help identify suitable service options.",
  },
] as const;

const steps = [
  {
    label: "Tell Us Your Needs",
    body: "Share what service you’re looking for and any important details about your pet.",
    numberImage: "/images/concierge/approach/01-number-1.webp",
    iconImage: "/images/concierge/approach/01-tell-us-your-needs-chat.webp",
  },
  {
    label: "Explore Options",
    body: "We’ll discuss suitable providers and available service options based on your needs.",
    numberImage: "/images/concierge/approach/02-number-2.webp",
    iconImage: "/images/concierge/approach/02-explore-options-search.webp",
  },
  {
    label: "Arrange the Service",
    body: "We help coordinate appointments and, when authorized, share relevant medical history.",
    numberImage: "/images/concierge/approach/03-number-3.webp",
    iconImage: "/images/concierge/approach/03-arrange-service-calendar.webp",
  },
  {
    label: "Ongoing Support",
    body: "We’re here to answer questions and provide guidance throughout the process.",
    numberImage: "/images/concierge/approach/04-number-4.webp",
    iconImage: "/images/concierge/approach/04-ongoing-support-heart.webp",
  },
] as const;

export default function ConciergeSections() {
  return (
    <div className="overflow-hidden bg-[#FFFDF7] text-vet-deepTeal">
      {/* Concierge information strips: independent rounded panels with a crisp original imaging photo. */}
      <div className="mx-auto max-w-content space-y-3 px-4 pt-4 sm:px-6 lg:px-8">
        <section
          aria-label="Specialized diagnostics and outside facilities"
          className="grid min-w-0 gap-3 md:grid-cols-[minmax(0,1fr)_31%] md:items-stretch"
        >
          <div className="flex min-w-0 items-center gap-3 rounded-[20px] bg-[linear-gradient(105deg,#E9F5F4_0%,#F0F8F8_100%)] px-4 py-4 shadow-[0_8px_22px_rgba(18,63,61,.035)] sm:gap-5 sm:px-6 md:min-h-[125px]">
            <Stethoscope className="h-9 w-9 shrink-0 text-[#009EB0] sm:h-11 sm:w-11" strokeWidth={1.8} aria-hidden="true" />
            <p className="min-w-0 max-w-[790px] text-[13px] leading-[1.5] text-vet-body sm:text-[15px]">
              While many veterinary services can be provided at home, certain diagnostics — particularly CT scans and some X-ray and ultrasound examinations — require specialized equipment and outside facilities.
            </p>
          </div>
          <div className="relative h-[145px] min-w-0 overflow-hidden rounded-[20px] shadow-[0_8px_22px_rgba(18,63,61,.055)] sm:h-[160px] md:h-auto md:min-h-[125px]">
            <Image
              src="/images/concierge/diagnostics-ct-photo.webp"
              alt="Veterinary professional reassuring a golden retriever beside a CT scanner at an imaging facility"
              fill
              sizes="(max-width: 767px) 100vw, 31vw"
              className="object-cover object-center"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-[#0C999B]/75 text-white backdrop-blur-sm"
            >
              <PawPrint className="h-6 w-6" strokeWidth={1.8} />
            </span>
          </div>
        </section>

        <section
          aria-label="Available to veterinary clients and non-clients"
          className="relative overflow-hidden rounded-[20px] bg-[linear-gradient(100deg,#EAF6EC_0%,#F6F9F0_72%,#EAF4E6_100%)] px-4 py-4 shadow-[0_8px_22px_rgba(18,63,61,.035)] sm:px-6"
        >
          <div className="relative z-10 flex min-w-0 items-center gap-3 sm:gap-5 md:pr-28">
            <UsersRound className="h-9 w-9 shrink-0 text-[#058A65] sm:h-11 sm:w-11" strokeWidth={2.3} aria-hidden="true" />
            <p className="min-w-0 max-w-[980px] text-[13px] leading-[1.5] text-vet-body sm:text-[15px]">
              You don&apos;t have to be a Vetifaction veterinary client to use our concierge services. We also help other pet owners access grooming, diagnostic appointments, and additional pet-related services, tailored to their needs and service availability.
            </p>
          </div>
          <Image
            src="/images/concierge/botanical-leaves.webp"
            alt=""
            width={160}
            height={160}
            className="pointer-events-none absolute -bottom-12 -right-5 hidden w-36 rotate-12 opacity-40 md:block lg:w-40"
          />
        </section>
      </div>

      <section
        aria-labelledby="concierge-services-heading"
        className="relative mx-auto mt-4 max-w-[1480px] overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#FFFCF5_0%,#F9FBF6_45%,#FFFCF3_100%)] px-4 pb-6 pt-6 shadow-[0_16px_40px_rgba(18,63,61,.04)] sm:mx-4 sm:px-6 sm:pb-7 sm:pt-7 lg:mx-auto lg:px-8"
      >
        <Image
          src="/images/concierge/botanical-leaves.webp"
          alt=""
          width={175}
          height={175}
          className="pointer-events-none absolute -left-16 top-9 w-36 rotate-[26deg] opacity-30"
        />
        <PawPrint
          size={63}
          className="pointer-events-none absolute right-9 top-10 hidden text-[#B8D5A8]/45 md:block"
          aria-hidden="true"
        />
        <div className="relative text-center">
          <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-vet-richTeal">
            Our Concierge Services
          </p>
          <h2
            id="concierge-services-heading"
            className="mt-2 font-display text-[clamp(2.45rem,4vw,4.15rem)] font-semibold leading-[1] tracking-[-.02em]"
          >
            Services Tailored to Your Pet
          </h2>
          <p className="mx-auto mt-3 max-w-[820px] text-[14px] leading-6 text-vet-body sm:text-[16px]">
            We help make it easier to access the services your pet needs, with personalized support and trusted coordination.
          </p>
        </div>

        <div className="relative mt-6 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[18px] border border-vet-deepTeal/5 bg-white shadow-[0_7px_22px_rgba(18,63,61,.055)]"
            >
              <div className="relative flex h-[156px] items-end justify-center overflow-hidden bg-[linear-gradient(180deg,#F8FBF7_0%,#EEF6F0_100%)] px-4 pt-5 sm:h-[164px] lg:h-[156px] xl:h-[172px]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 45vw, 25vw"
                  className="object-contain object-bottom px-4 pb-0 transition duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="relative flex min-w-0 flex-1 flex-col px-4 pb-5 pt-8 sm:px-5">
                <span className="absolute -top-7 left-4 flex h-14 w-14 items-center justify-center rounded-full border-[5px] border-white bg-[#F4FCFA] shadow-[0_8px_16px_rgba(18,63,61,.08)]">
                  <Image
                    src={service.iconImage}
                    alt={service.iconAlt}
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                </span>
                <h3 className="font-display text-[21px] font-semibold leading-[1.12] tracking-[-.015em] text-vet-deepTeal sm:text-[22px]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.5] text-vet-body sm:text-[13.5px]">
                  {service.description}
                </p>
                {"note" in service ? (
                  <p className="mt-2 text-[11.5px] leading-[1.45] text-vet-muted">
                    {service.note}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* A compact, accessible two-column band: decorations stay outside the copy. */}
      <section
        aria-labelledby="concierge-trusted-title"
        className="relative isolate mx-auto mt-4 grid min-w-0 max-w-content overflow-hidden rounded-[24px] bg-[linear-gradient(110deg,#EDF8F1_0%,#F0F8F1_50%,#EAF7F1_100%)] md:min-h-[190px] md:grid-cols-[38%_minmax(0,1fr)] md:items-center"
      >
        <div className="relative z-10 h-[140px] min-w-0 sm:h-[175px] md:h-full md:min-h-[190px]">
          <Image
            src="/images/concierge/trusted-resource-dog-cat.webp"
            alt="Golden retriever and tabby cat resting together on a blanket surrounded by green leaves"
            fill
            sizes="(max-width: 767px) 100vw, 38vw"
            className="object-contain object-left-bottom"
          />
        </div>

        <Image
          src="/images/concierge/trusted-resource-mint-paw.webp"
          alt=""
          width={90}
          height={90}
          className="pointer-events-none absolute right-4 top-3 z-0 hidden w-[70px] opacity-60 md:block"
          aria-hidden="true"
        />
        <Image
          src="/images/concierge/trusted-resource-botanical-sprig.webp"
          alt=""
          width={168}
          height={168}
          className="pointer-events-none absolute -bottom-10 -right-10 z-0 hidden w-[165px] opacity-60 lg:block"
          aria-hidden="true"
        />

        <div className="relative z-10 min-w-0 px-5 pb-6 pt-2 sm:px-7 md:py-5 md:pl-3 md:pr-16 lg:pr-28">
          <p className="text-[11px] font-extrabold uppercase tracking-[.21em] text-vet-richTeal">
            A More Convenient Way to Care
          </p>
          <h2
            id="concierge-trusted-title"
            className="mt-2 font-display text-[clamp(2rem,3vw,3.3rem)] font-semibold leading-[1.05] tracking-[-.018em]"
          >
            One Trusted Resource for Your Pet&apos;s Needs
          </h2>
          <p className="mt-3 max-w-3xl text-[14px] leading-[1.6] text-vet-body sm:text-[16px]">
            Whether you already receive veterinary care from Vetifaction or simply need help accessing a particular pet service, we make the process more convenient through personalized assistance and thoughtful service arrangements.
          </p>
        </div>
      </section>

      <section
        id="how-concierge-works"
        aria-labelledby="concierge-process-heading"
        className="relative mx-auto max-w-content px-4 pb-5 pt-7 sm:px-6 sm:pb-7 sm:pt-8 lg:px-8"
      >
        <Image
          src="/images/concierge/botanical-leaves.webp"
          alt=""
          width={270}
          height={270}
          className="pointer-events-none absolute -left-44 top-1 hidden w-[275px] rotate-[-20deg] opacity-55 md:block"
        />
        <div className="relative text-center">
          <p className="text-[11px] font-extrabold uppercase tracking-[.21em] text-vet-richTeal">
            Our Approach
          </p>
          <h2
            id="concierge-process-heading"
            className="mt-2 font-display text-[clamp(2.25rem,3.8vw,3.8rem)] font-semibold leading-none tracking-[-.02em]"
          >
            Let&apos;s Find the Right Service for Your Pet
          </h2>
          <p className="mx-auto mt-3 max-w-[960px] text-[14px] leading-[1.6] text-vet-body sm:text-[16px]">
            Need help arranging diagnostic imaging, grooming, or another pet service? Our team is ready to discuss your needs and help you explore the available options. You don&apos;t need to be an existing Vetifaction client to get started.
          </p>
        </div>
        <div className="relative mt-7 grid min-w-0 gap-x-4 gap-y-7 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-4 xl:gap-x-8">
          {steps.map((step, i) => (
            <article
              key={step.label}
              className="relative flex min-w-0 flex-col items-center rounded-[20px] bg-white/95 px-4 pb-5 pt-7 text-center shadow-[0_8px_27px_rgba(18,63,61,.055)] sm:px-5"
            >
              {/* The numbered badges and service illustrations use the provided transparent WebP assets. */}
              <Image
                src={step.numberImage}
                alt=""
                width={44}
                height={44}
                sizes="44px"
                className="pointer-events-none absolute -top-4 left-4 h-11 w-11 object-contain"
                aria-hidden="true"
              />
              <Image
                src={step.iconImage}
                alt=""
                width={48}
                height={48}
                sizes="48px"
                className="h-12 w-12 shrink-0 object-contain"
                aria-hidden="true"
              />
              <h3 className="mt-2.5 text-[15px] font-extrabold leading-[1.25] text-vet-deepTeal sm:text-[16px]">
                <span className="sr-only">Step {i + 1}: </span>{step.label}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.55] text-vet-body">{step.body}</p>
              {i < steps.length - 1 ? (
                <ArrowRight
                  size={20}
                  className="pointer-events-none absolute -right-[26px] top-[44%] z-10 hidden text-[#B2B3A8] xl:block"
                  aria-hidden="true"
                />
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {/* The final CTA uses the approved cutouts without covering text or buttons. */}
      <section
        aria-labelledby="concierge-cta-title"
        className="relative isolate mx-auto grid min-w-0 max-w-content overflow-hidden rounded-[24px] bg-[linear-gradient(105deg,#00484C_0%,#005B5D_48%,#004447_100%)] text-white md:grid-cols-[26%_minmax(0,1fr)] xl:grid-cols-[24%_minmax(0,1fr)_22%]"
      >
        {/* The transparent dog graphic stays in its own grid column on all screens. */}
        <div className="relative h-[155px] min-w-0 sm:h-[190px] md:h-full md:min-h-[205px]">
          <Image
            src="/images/concierge/cta-golden-retriever-foliage.webp"
            alt="Happy golden retriever surrounded by green leaves"
            fill
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 26vw, 24vw"
            className="object-contain object-bottom md:object-left-bottom"
          />
        </div>

        <div className="relative z-10 flex min-w-0 flex-col justify-center gap-2 px-5 pb-6 pt-4 sm:px-7 md:py-6 md:pl-2 md:pr-6">
          <p className="text-[10px] font-bold uppercase tracking-[.13em] text-white/90">
            Compassionate Support, Every Step of the Way
          </p>
          <h2
            id="concierge-cta-title"
            className="font-display text-[clamp(1.9rem,3.1vw,3.1rem)] font-semibold leading-[1.05] tracking-[-.015em]"
          >
            Let&apos;s Find the Right Service for Your Pet
          </h2>
          <p className="max-w-2xl text-[13.5px] leading-[1.5] text-white/90 sm:text-[15px]">
            Our team is ready to discuss your needs and help you explore available options.
          </p>
          <div className="mt-2 flex min-w-0 flex-wrap items-center gap-2.5">
            <a
              href={contactConfig.phoneHref}
              className="focus-ring inline-flex min-h-12 min-w-0 w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full bg-white px-4 py-3 text-center text-[12px] font-extrabold text-vet-deepTeal transition hover:bg-vet-sky sm:w-auto sm:text-[13px]"
              aria-label={`Call Vetifaction at ${contactConfig.phone}`}
            >
              <PhoneCall size={17} aria-hidden="true" />
              Call Us Now <span className="whitespace-nowrap">{contactConfig.phone}</span>
            </a>
            <Link
              href={bookingConfig.url}
              className="focus-ring inline-flex min-h-12 min-w-0 w-full items-center justify-center gap-2 rounded-full bg-vet-orange px-4 py-3 text-center text-[12px] font-extrabold text-white transition hover:bg-vet-tangerine sm:w-auto sm:text-[13px]"
            >
              <CalendarDays size={18} aria-hidden="true" />
              Request a Concierge Service <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Decorative artwork and handwriting sit in their own desktop-only column. */}
        <div aria-hidden="true" className="relative hidden min-w-0 items-center justify-center overflow-hidden px-3 py-4 text-center xl:flex">
          <Image
            src="/images/concierge/cta-right-leaves-orange-doodle.webp"
            alt=""
            fill
            sizes="22vw"
            className="pointer-events-none object-contain object-center"
          />
          <p className="relative z-10 -rotate-6 font-[cursive] text-[clamp(1rem,1.5vw,1.35rem)] font-bold italic leading-[1.25] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,.4)]">
            ♡ Vetifaction —<br />
            Personalized Care.<br />
            Conveniently<br />
            Connected.
          </p>
        </div>
      </section>

      <p className="mx-4 my-3 flex max-w-full items-start justify-center gap-2 rounded-[18px] bg-white px-4 py-2.5 text-center text-[12px] leading-5 text-vet-muted shadow-[0_7px_20px_rgba(18,63,61,.06)] sm:mx-auto sm:max-w-max sm:items-center sm:rounded-full sm:text-[13px]">
        <Info size={18} className="shrink-0 text-vet-deepTeal" aria-hidden="true" /> Service availability, provider requirements, and scheduling vary by service.
      </p>
    </div>
  );
}
