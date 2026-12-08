import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";
import SectionReveal from "@/components/effects/SectionReveal";

const channels = [
  { title: "Call Vetifaction", copy: "For questions about your pet, availability, or an upcoming visit.", cta: "Call Vetifaction", href: `tel:${contactConfig.phone.replace(/[^+\d]/g, "")}`, image: "/images/contact/phone.webp", tone: "bg-vet-warmCream" },
  { title: "Email Us", copy: "For general questions or information you would prefer to send in writing.", detail: contactConfig.email, cta: "Email Vetifaction", href: `mailto:${contactConfig.email}`, image: "/images/contact/email.webp", tone: "bg-vet-sky" },
  { title: "Book Online", copy: "If you already know the visit type you need.", cta: "Book an Appointment", href: bookingConfig.url, image: "/images/contact/calendar-check.webp", tone: "bg-vet-sage" },
];

export default function ContactChannels() {
  return (
    <section className="bg-vet-warmCream py-12 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-content px-4 sm:px-6 xl:px-8">
        <SectionReveal className="mx-auto max-w-4xl text-center">
          <p className="font-display text-[11px] font-bold uppercase tracking-[.32em] text-vet-orange sm:text-xs">How can we help?</p>
          <h2 className="mx-auto mt-3 max-w-4xl font-display text-[clamp(2.45rem,8vw,3.3rem)] font-semibold leading-[.98] text-vet-deepTeal lg:text-[3.65rem]">Choose the Way You&apos;d Like to Reach Us</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-6 text-vet-muted sm:text-base sm:leading-7">Different pets, different needs. Get in touch in the way that works best for you.</p>
        </SectionReveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-5">
          {channels.map((c, i) => (
            <SectionReveal
              key={c.title}
              className={`${c.tone} group relative flex min-h-[300px] flex-col overflow-hidden rounded-[1.65rem] border border-vet-deepTeal/10 p-5 text-center shadow-[0_18px_45px_rgba(18,63,61,.075)] transition duration-300 hover:-translate-y-1.5 sm:min-h-[320px] lg:min-h-[338px] lg:p-6 ${i % 2 ? "lg:translate-y-3" : ""}`}
            >
              <div className="relative mx-auto h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28">
                <Image src={c.image} alt="" fill sizes="112px" className="object-contain transition duration-300 group-hover:scale-[1.04]" />
              </div>
              <h3 className="mt-3 font-display text-[1.8rem] font-semibold leading-none text-vet-deepTeal sm:text-[2rem]">{c.title}</h3>
              <p className="mx-auto mt-3 max-w-[17rem] text-[15.5px] leading-6 text-vet-muted">{c.copy}</p>
              {c.detail ? <a href={c.href} className="mx-auto mt-1 block max-w-full break-words text-[15px] font-bold leading-5 text-vet-richTeal">{c.detail}</a> : null}
              <Link href={c.href} className={`mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-[13px] font-extrabold transition hover:-translate-y-0.5 sm:min-h-12 sm:text-sm ${i === 0 || i === 2 ? "bg-vet-orange text-white" : "bg-vet-deepTeal text-white"}`}>
                {c.cta}<ArrowRight className="h-4 w-4" />
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
