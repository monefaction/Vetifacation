import type { Metadata } from "next";
import AboutContent from "./_components/AboutContent";

export const metadata: Metadata = {
  title: {
    absolute:
      "About Vetifaction | Mobile In-Home Veterinary Care in Greater Houston",
  },
  description:
    "Meet Vetifaction and Dr. Obaid Ullah. Explore our approach to Mobile In-Home veterinary care, eight service categories, and support for Greater Houston families.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutContent />;
}
