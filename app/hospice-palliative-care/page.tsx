import type { Metadata } from "next";
import "./hospice.css";
import ServiceSchema from "@/components/schema/ServiceSchema";
import BreadcrumbSchema from "@/components/schema/BreadcrumbSchema";
import { siteConfig } from "@/config/site";
import HospiceHero from "./_components/HospiceHero";
import PalliativeVsHospice from "./_components/PalliativeVsHospice";
import JourneySupportBanner from "./_components/JourneySupportBanner";
import WhenToStart from "./_components/WhenToStart";
import ComfortGoals from "./_components/ComfortGoals";
import HomeApproach from "./_components/HomeApproach";
import HospiceTestimonials from "./_components/HospiceTestimonials";
import HospiceFaqPreview from "./_components/HospiceFaqPreview";
import HospiceFinalCTA from "./_components/HospiceFinalCTA";
import HospicePageMotion from "./_components/HospicePageMotion";

export const metadata: Metadata = {
  title: "In-Home Pet Hospice & Palliative Care in Houston",
  description:
    "Compassionate in-home hospice and palliative veterinary care for dogs and cats across Greater Houston, including comfort planning, symptom support, quality-of-life assessment, family guidance, and thoughtful end-of-life planning.",
  alternates: { canonical: "/hospice-palliative-care" },
};

export default function HospicePalliativeCarePage() {
  const pageUrl = `${siteConfig.url}/hospice-palliative-care`;

  return (
    <div className="hospice-page-root">
      <ServiceSchema
        name="In-Home Pet Hospice & Palliative Care"
        description="In-home hospice and palliative veterinary care focused on comfort, symptom support, quality of life, family guidance, and thoughtful end-of-life planning for dogs and cats."
        url={pageUrl}
        areaServed={[
          "Richmond, TX",
          "Sugar Land, TX",
          "Missouri City, TX",
          "Katy, TX",
          "Rosenberg, TX",
          "Stafford, TX",
          "Fulshear, TX",
          "Houston, TX",
        ]}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Hospice & Palliative Care", url: pageUrl },
        ]}
      />
      <HospicePageMotion>
        <HospiceHero />
        <PalliativeVsHospice />
        <JourneySupportBanner />
        <WhenToStart />
        <ComfortGoals />
        <HomeApproach />
        <HospiceTestimonials />
        <HospiceFaqPreview />
        <HospiceFinalCTA />
      </HospicePageMotion>
    </div>
  );
}
