import type { Metadata } from "next";
import WellnessHero from "./_components/WellnessHero";
import WellnessIntro from "./_components/WellnessIntro";
import PreventiveCareGrid from "./_components/PreventiveCareGrid";
import WellnessLifeStages from "./_components/WellnessLifeStages";
import WellnessFaqs from "./_components/WellnessFaqs";
import WellnessFinalCTA from "./_components/WellnessFinalCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/wellness-preventive-care" },
  title: "In-Home Wellness & Preventive Vet Care in Houston",
  description:
    "Personalized in-home wellness and preventive veterinary care for dogs and cats across Greater Houston, including physical exams, vaccinations, preventive testing, nutrition guidance, dental assessment, parasite prevention, and senior wellness support.",
};

export default function WellnessPreventiveCarePage() {
  return (
    <div className="overflow-x-clip bg-[#FFFCF7]">
      <WellnessHero />
      <WellnessIntro />
      <PreventiveCareGrid />
      <WellnessLifeStages />
      <WellnessFaqs />
      <WellnessFinalCTA />
    </div>
  );
}
