import Image from "next/image";
import { CalendarCheck2, HeartHandshake, MapPinCheck, ShieldCheck } from "lucide-react";
import VisitRequestForm from "@/components/forms/VisitRequestForm";
import { HomeScreenReveal, HomeStagger, HomeStaggerItem } from "@/components/effects/HomePageMotion";

const steps = [
  { icon: MapPinCheck, title: "Confirm your area", text: "Choose one of Vetifaction's verified service-area cities." },
  { icon: CalendarCheck2, title: "Share your preference", text: "Request a preferred date and time. Pricing and payment stay separate from this form." },
  { icon: HeartHandshake, title: "Vetifaction reviews it", text: "The practice follows up regarding availability and the appropriate next step." },
];

export default function VisitRequestSection() {
  return (
    <section id="visit-request" className="relative scroll-mt-28 overflow-hidden bg-vet-ivory py-16 md:py-20">
      <div className="pointer-events-none absolute -left-16 top-16 opacity-50"><Image src="/patterns/vetifaction/blob-frame.png" alt="" width={260} height={220} sizes="260px" /></div>
      <div className="mx-auto grid max-w-content gap-8 px-4 md:px-6 xl:grid-cols-[.72fr_1.28fr] xl:items-start xl:px-8">
        <HomeScreenReveal preset="left" className="relative overflow-hidden rounded-[2rem] bg-vet-deepTeal p-7 text-white shadow-lift xl:sticky xl:top-28 md:p-8" amount={0.12}>
          <div className="pointer-events-none absolute -right-10 -top-8 opacity-[.08]"><Image src="/patterns/vetifaction/paw-solid.png" alt="" width={180} height={180} sizes="180px" /></div>
          <p className="relative text-center font-subheading text-xs uppercase tracking-[.16em] text-vet-gold">Request a Visit</p>
          <h2 className="relative mx-auto mt-4 text-center font-display text-[clamp(2.7rem,4vw,4.1rem)] leading-[.98] text-white">We&apos;re Here for You and Your Pet</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-center text-[15.5px] leading-6 text-white/[.76]">Tell us what your pet needs and when you&apos;d prefer a visit. Vetifaction will review the request and follow up about availability.</p>
          <HomeStagger className="relative mt-7 space-y-3" stagger={0.08} amount={0.25}>
            {steps.map(({ icon: Icon, title, text }, index) => (
              <HomeStaggerItem key={title} direction="up" hover={false}>
              <div className="flex gap-4 rounded-[1.2rem] border border-white/[.12] bg-white/[.07] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-vet-aqua text-white"><Icon className="h-5 w-5" /></span>
                <div><p className="text-[10px] font-black uppercase tracking-[.12em] text-vet-gold">Step {index + 1}</p><p className="mt-0.5 text-[15.5px] font-extrabold text-white">{title}</p><p className="mt-1 text-[13px] leading-5 text-white/[.68]">{text}</p></div>
              </div>
              </HomeStaggerItem>
            ))}
          </HomeStagger>
          <div className="relative mt-5 flex gap-3 rounded-[1.2rem] bg-vet-cream p-4 text-vet-deepTeal"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-vet-richTeal" /><p className="text-[13px] leading-5"><strong>Not for life-threatening emergencies.</strong> If your pet needs immediate emergency care, contact an emergency veterinary hospital.</p></div>
        </HomeScreenReveal>
        <HomeScreenReveal preset="right" className="relative rounded-[2rem] border border-vet-deepTeal/10 bg-white p-4 shadow-card md:p-6" delay={0.08} amount={0.1}>
          <div className="mb-5 flex items-center justify-between gap-4 border-b border-vet-deepTeal/10 pb-5">
            <div><p className="font-subheading text-xs uppercase tracking-[.16em] text-vet-orange">Visit Request Form</p><p className="mt-1 text-[15.5px] text-vet-muted">Secure request · no payment is collected here</p></div>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-vet-sky"><Image src="/icons/vetifaction/house-paw.png" alt="" width={27} height={27} sizes="27px" /></span>
          </div>
          <VisitRequestForm />
        </HomeScreenReveal>
      </div>
    </section>
  );
}
