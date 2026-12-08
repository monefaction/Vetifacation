import type { Metadata } from "next";
import SickPetHero from "./_components/SickPetHero";
import SickPetIntro from "./_components/SickPetIntro";
import SickPetAssessment from "./_components/SickPetAssessment";
import SickPetCarePathway from "./_components/SickPetCarePathway";
import DiagnosticsTeaser from "./_components/DiagnosticsTeaser";
import SickPetFaqs from "./_components/SickPetFaqs";
import SickPetFinalCTA from "./_components/SickPetFinalCTA";

export const metadata: Metadata = {
  alternates: { canonical: "/sick-pet-medical-care" },
  title: "In-Home Sick Pet Veterinary Care in Greater Houston",
  description:
    "In-home veterinary care for sick dogs and cats across Greater Houston. Vetifaction evaluates changes in appetite, vomiting, diarrhea, lethargy, urinary concerns, skin and ear problems, pain, and other medical concerns in the comfort of home.",
};

export default function SickPetMedicalCarePage() {
  return (
    <div className="overflow-x-clip bg-[#FFFCF7]">
      <SickPetHero />
      <SickPetIntro />
      <SickPetAssessment />
      <SickPetCarePathway />
      <DiagnosticsTeaser />
      <SickPetFaqs />
      <SickPetFinalCTA />
    </div>
  );
}
