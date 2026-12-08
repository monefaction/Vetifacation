import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Mail, Phone } from "lucide-react";
import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";
import SectionReveal from "@/components/effects/SectionReveal";

const quickActions = [
  { Icon: Phone, label: "Call", type: "phone" },
  { Icon: Mail, label: "Email", type: "email" },
  { Icon: CalendarDays, label: "Book", type: "book" },
] as const;

export default function ContactHero() {
  const phoneHref = `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`;
  const hrefFor = (type: (typeof quickActions)[number]["type"]) => {
    if (type === "phone") return phoneHref;
    if (type === "email") return `mailto:${contactConfig.email}`;
    return bookingConfig.url;
  };

  return (
    <section className="relative isolate overflow-hidden bg-vet-deepTeal text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-28 -top-24 h-72 w-72 rounded-full bg-vet-aqua/20 sm:h-80 sm:w-80" />
        <div className="absolute left-[47%] top-10 h-36 w-36 rounded-full bg-vet-orange/90 sm:h-48 sm:w-48 lg:left-[51%] lg:top-8" />
        <div className="absolute -bottom-32 right-[8%] h-64 w-64 rounded-full border border-vet-aqua/30 sm:h-80 sm:w-80" />
        <div className="absolute inset-y-0 right-0 w-[48%] bg-[radial-gradient(circle_at_center,rgba(88,200,196,.20),transparent_69%)]" />
      </div>

      <div className="relative mx-auto grid max-w-content gap-5 px-4 pb-0 pt-9 sm:px-6 sm:pt-12 md:grid-cols-[.88fr_1.12fr] md:items-center md:gap-6 md:py-12 lg:min-h-[530px] lg:py-14 xl:px-8">
        <SectionReveal className="relative z-20 mx-auto max-w-xl text-center md:mx-0 md:text-left">
          <p className="font-display text-[11px] font-bold uppercase tracking-[.32em] text-vet-gold sm:text-xs">Contact us</p>
          <h1 className="mt-3 font-display text-[clamp(3.6rem,15vw,5.5rem)] font-semibold leading-[.78] tracking-[-.055em] text-vet-warmCream md:text-[clamp(5.4rem,7.2vw,8rem)]">
            Contact <span className="text-vet-orange">us</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-[16px] font-medium leading-6 text-white/90 sm:text-base sm:leading-7 md:mx-0 md:mt-7 md:text-lg md:leading-8">
            We&apos;re here to help you find the right next step for your pet.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
            <a href={phoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-vet-warmCream px-5 text-sm font-extrabold text-vet-deepTeal shadow-[0_12px_30px_rgba(0,0,0,.14)] transition hover:-translate-y-0.5">
              <Phone className="h-4 w-4" /> Call Vetifaction
            </a>
            <Link href={bookingConfig.url} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/20">
              <CalendarDays className="h-4 w-4" /> Book a Visit
            </Link>
          </div>
        </SectionReveal>

        <SectionReveal className="relative mx-auto h-[285px] w-full max-w-[650px] self-end sm:h-[365px] md:h-[430px] lg:h-[485px]">
          <div className="absolute bottom-0 left-1/2 h-[74%] w-[84%] -translate-x-1/2 rounded-[48%_52%_40%_60%/58%_45%_55%_42%] bg-vet-aqua/30" />
          <Image
            src="/images/contact/pets.webp"
            alt="Dog and cat together"
            fill
            priority
            sizes="(min-width:1024px) 48vw, (min-width:768px) 54vw, 96vw"
            className="z-10 object-contain object-bottom drop-shadow-[0_24px_32px_rgba(0,0,0,.18)]"
          />

          <div className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 gap-2 md:bottom-auto md:left-auto md:right-0 md:top-14 md:grid md:translate-x-0 md:gap-2.5 lg:right-3">
            {quickActions.map(({ Icon, label, type }, i) => (
              <a
                key={label}
                href={hrefFor(type)}
                aria-label={label}
                className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/95 text-vet-deepTeal shadow-[0_10px_28px_rgba(0,0,0,.14)] transition hover:-translate-y-1 md:h-auto md:w-auto md:min-w-[116px] md:justify-start md:gap-2.5 md:rounded-2xl md:px-3 md:py-2.5"
              >
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${i === 3 ? "bg-vet-orange text-white" : "bg-vet-aqua/20 text-vet-richTeal"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="hidden text-xs font-extrabold md:inline">{label}</span>
              </a>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
