import type { Metadata } from "next";
import AftercareHero from "./_components/AftercareHero";
import AftercareIntro from "./_components/AftercareIntro";
import AftercareClarityStrip from "./_components/AftercareClarityStrip";
import AftercareOptions from "./_components/AftercareOptions";
import AftercareSupportCards from "./_components/AftercareSupportCards";

export const metadata: Metadata = {
  title: "Pet Cremation & Aftercare in Greater Houston",
  description:
    "Compassionate pet cremation and aftercare coordination through Vetifaction. Understand private and communal cremation, memorial options, pet tracking, grief support, and what happens after your pet passes.",
  alternates: { canonical: "/cremation-aftercare" },
};

export default function CremationAftercarePage() {
  return (
    <div className="cremation-aftercare-page-root overflow-x-clip">
      <AftercareHero />
      <AftercareIntro />
      <AftercareClarityStrip />
      <AftercareOptions />
      <AftercareSupportCards />
    </div>
  );
}
