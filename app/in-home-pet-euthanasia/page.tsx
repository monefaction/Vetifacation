import type { Metadata } from "next";
import EuthanasiaHero from "./_components/EuthanasiaHero";
import IsItTimeSection from "./_components/IsItTimeSection";
import QualityOfLifeConsultation from "./_components/QualityOfLifeConsultation";
import EuthanasiaProcess from "./_components/EuthanasiaProcess";
import EuthanasiaFaqs from "./_components/EuthanasiaFaqs";
import EuthanasiaFinalCta from "./_components/EuthanasiaFinalCta";

export const metadata: Metadata = {
  title: { absolute: "In-Home Pet Euthanasia in Greater Houston | Vetifaction" },
  description:
    "Compassionate in-home euthanasia for dogs and cats across Greater Houston, with quality-of-life guidance, family-centered care, aftercare coordination, and support from Vetifaction.",
  alternates: { canonical: "/in-home-pet-euthanasia" },
};

export default function InHomePetEuthanasiaPage() {
  return (
    <div className="overflow-x-clip bg-[#FFF9F0]">
      <EuthanasiaHero />
      <IsItTimeSection />
      <QualityOfLifeConsultation />
      <EuthanasiaProcess />
      <EuthanasiaFaqs />
      <EuthanasiaFinalCta />
    </div>
  );
}
