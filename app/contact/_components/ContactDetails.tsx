import Image from "next/image";
import { Clock3, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { business } from "@/data/business";
import { serviceAreas } from "@/data/locations";
import { contactConfig } from "@/config/contact";
import { socialLinks } from "@/config/social";

const socialIcons = { Facebook, Instagram, YouTube: Youtube } as const;
import SectionReveal from "@/components/effects/SectionReveal";

export default function ContactDetails() {
  return (
    <section className="bg-[linear-gradient(110deg,#F8F4EA_0%,#DDF2F6_100%)] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-content px-4 sm:px-6 xl:px-8">
        <SectionReveal className="mx-auto max-w-3xl text-center">
          <p className="font-display text-[11px] font-bold uppercase tracking-[.32em] text-vet-orange sm:text-xs">Reach Vetifaction</p>
          <h2 className="mt-3 font-display text-[clamp(2.5rem,8vw,3.35rem)] font-semibold leading-none text-vet-deepTeal lg:text-[3.6rem]">Keep It Simple</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-6 text-vet-muted sm:text-base sm:leading-7">Direct contact details for Vetifaction&apos;s mobile in-home veterinary care.</p>
        </SectionReveal>

        <div className="mt-8 grid items-center gap-6 md:grid-cols-2 lg:mt-10 lg:grid-cols-[1fr_190px_1fr] lg:gap-8">
          <SectionReveal className="grid gap-6 border-b border-vet-deepTeal/10 pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-6 lg:pr-8">
            <Info Icon={Phone} label="Call" value={contactConfig.phone} href={`tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`} />
            <Info Icon={Mail} label="Email" value={contactConfig.email} href={`mailto:${contactConfig.email}`} />
          </SectionReveal>

          <SectionReveal className="relative order-last mx-auto h-36 w-36 md:order-none md:col-span-2 lg:col-span-1 lg:h-44 lg:w-44">
            <div className="absolute inset-3 rounded-full bg-white/60" />
            <Image src="/images/contact/location-paw.webp" alt="Location marker with paw" fill sizes="176px" className="object-contain drop-shadow-[0_16px_26px_rgba(18,63,61,.12)]" />
          </SectionReveal>

          <SectionReveal className="grid gap-6 md:pl-2 lg:border-l lg:border-vet-deepTeal/10 lg:pl-8">
            <Info Icon={Clock3} label="Hours" value={business.hours.label} />
            <div className="grid grid-cols-[42px_1fr] gap-3.5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-vet-aqua/20 text-vet-richTeal"><MapPin className="h-5 w-5" /></span>
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[.26em] text-vet-orange">Practice</p>
                <p className="mt-1.5 font-display text-[1.65rem] font-semibold leading-[1.05] text-vet-deepTeal sm:text-[1.9rem]">Mobile In-Home Veterinary Care</p>
                <p className="mt-2 text-[15.5px] leading-6 text-vet-muted">Greater Houston — {serviceAreas.join(", ")}</p>
              </div>
            </div>
          </SectionReveal>
        </div>
        <div className="mx-auto mt-8 flex flex-wrap items-center justify-center gap-3" aria-label="Vetifaction social media">
          <span className="text-xs font-extrabold uppercase tracking-[.15em] text-vet-muted">Follow Vetifaction</span>
          {socialLinks.map(({ label, href }) => {
            const Icon = socialIcons[label];
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Vetifaction on ${label}`}
                className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-full border border-vet-deepTeal/10 bg-white/80 px-4 text-sm font-bold text-vet-deepTeal shadow-sm transition hover:border-vet-richTeal/30 hover:text-vet-richTeal"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Info({ Icon, label, value, href }: { Icon: typeof Phone; label: string; value: string; href?: string }) {
  const valueClass = "mt-1.5 block break-words font-display text-[1.7rem] font-semibold leading-tight text-vet-deepTeal transition sm:text-[2rem]";
  return (
    <div className="grid grid-cols-[42px_1fr] gap-3.5">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-vet-aqua/20 text-vet-richTeal"><Icon className="h-5 w-5" /></span>
      <div>
        <p className="font-display text-[11px] font-bold uppercase tracking-[.26em] text-vet-orange">{label}</p>
        {href ? <a href={href} className={`${valueClass} hover:text-vet-richTeal`}>{value}</a> : <p className={valueClass}>{value}</p>}
      </div>
    </div>
  );
}
