import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import ConciergeHero from "./_components/ConciergeHero";
import ConciergeSections from "./_components/ConciergeSections";

export const metadata: Metadata = {
  title: { absolute: "Concierge Services | Personalized Pet Care | Vetifaction" },
  description: "Vetifaction concierge services help pet owners arrange diagnostic imaging, grooming, outside services, and personalized pet-care support in Greater Houston.",
  alternates: { canonical: "/concierge" },
  openGraph: {
    title: "Concierge Services | Vetifaction",
    description: "Personalized pet-care support, specialized service access, and thoughtful coordination for clients and non-clients.",
    url: new URL("/concierge", siteConfig.url).toString(),
    type: "website",
  },
};

export default function ConciergePage() {
  return (
    <>
      <ConciergeHero />
      <ConciergeSections />
    </>
  );
}
