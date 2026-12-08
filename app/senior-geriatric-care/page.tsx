import type { Metadata } from "next";
import SeniorCareHero from "./_components/SeniorCareHero";
import SeniorCareIntro from "./_components/SeniorCareIntro";
import SeniorCareBenefits from "./_components/SeniorCareBenefits";
import SeniorHealthMonitoringMap from "./_components/SeniorHealthMonitoringMap";
import SeniorCareJourneySteps from "./_components/SeniorCareJourneySteps";
import SeniorCareFaqs from "./_components/SeniorCareFaqs";

export const metadata: Metadata = {
  alternates: { canonical: "/senior-geriatric-care" },
  title: "In-Home Senior Pet Care in Greater Houston",
  description:
    "Personalized in-home senior veterinary care for aging dogs and cats across Greater Houston, with diagnostic screening, chronic disease monitoring, mobility assessment, comfort support, and quality-of-life guidance.",
};

export default function SeniorGeriatricCarePage() {
  return (
    <div className="overflow-x-clip">
      <SeniorCareHero />
      <SeniorCareIntro />
      <SeniorCareBenefits />
      <SeniorHealthMonitoringMap />
      <SeniorCareJourneySteps />
      <SeniorCareFaqs />
    </div>
  );
}
