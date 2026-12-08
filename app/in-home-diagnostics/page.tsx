import type { Metadata } from "next";
import DiagnosticsHero from "./_components/DiagnosticsHero";
import DiagnosticsIntro from "./_components/DiagnosticsIntro";
import WhyDiagnosticsHome from "./_components/WhyDiagnosticsHome";
import DiagnosticPathways from "./_components/DiagnosticPathways";
import DiagnosticServices from "./_components/DiagnosticServices";
import HomeVsHospital from "./_components/HomeVsHospital";
import WhatToExpect from "./_components/WhatToExpect";
import EarlyDetection from "./_components/EarlyDetection";
import ChronicDiseaseMonitoring from "./_components/ChronicDiseaseMonitoring";
import CommonConditions from "./_components/CommonConditions";
import ComprehensiveInHomeCare from "./_components/ComprehensiveInHomeCare";
import DiagnosticsFaqs from "./_components/DiagnosticsFaqs";
import DiagnosticsFinalCTA from "./_components/DiagnosticsFinalCTA";

export const metadata: Metadata = {
  title: "In-Home Pet Diagnostics in Greater Houston",
  description:
    "Professional in-home veterinary diagnostics for dogs and cats across Greater Houston, including blood work, urinalysis, fecal testing, chronic disease monitoring, selected diagnostic procedures, and veterinary review from Vetifaction.",
  alternates: { canonical: "/in-home-diagnostics" },
};

export default function InHomeDiagnosticsPage() {
  return (
    <div className="diagnostics-page-root min-w-0 w-full overflow-x-clip">
      <DiagnosticsHero />
      <DiagnosticsIntro />
      <WhyDiagnosticsHome />
      <DiagnosticPathways />
      <DiagnosticServices />
      <HomeVsHospital />
      <WhatToExpect />
      <EarlyDetection />
      <ChronicDiseaseMonitoring />
      <CommonConditions />
      <ComprehensiveInHomeCare />
      <DiagnosticsFaqs />
      <DiagnosticsFinalCTA />
    </div>
  );
}
