import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import HomeHero from "@/app/_components/HomeHero";
import HomeHeroHighlights from "@/app/_components/HomeHeroHighlights";
import QuickServices from "@/app/_components/QuickServices";
import HomeDoctorSection from "@/app/_components/HomeDoctorSection";
import HomeBenefits from "@/app/_components/HomeBenefits";
import HomeHowItWorks from "@/app/_components/HomeHowItWorks";
import HomePharmacy from "@/app/_components/HomePharmacy";
import HomeServiceArea from "@/app/_components/HomeServiceArea";
import HomeReviews from "@/app/_components/HomeReviews";
import HomeBlogPreview from "@/app/_components/HomeBlogPreview";
import HomeFaq from "@/app/_components/HomeFaq";
import HomeFinalCTA from "@/app/_components/HomeFinalCTA";
import { HomeScreenReveal } from "@/components/effects/HomePageMotion";

// The homepage is the canonical regional brand landing page. Individual city
// pages retain their own location-specific metadata and canonical URLs.
const homeTitle = `Mobile In-Home Vet in Greater Houston | ${siteConfig.name}`;
const homeDescription =
  "Vetifaction provides Mobile In-Home veterinary care for dogs and cats in Greater Houston, TX, from wellness and sick pet visits to hospice and pet euthanasia.";
const homeUrl = new URL("/", siteConfig.url).toString();
const brandImage = new URL("/logo/vetifaction-logo-original.png", siteConfig.url).toString();

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: homeUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    url: homeUrl,
    title: homeTitle,
    description: homeDescription,
    images: [{ url: brandImage, width: 1254, height: 1254, alt: "Vetifaction logo" }],
  },
  twitter: {
    card: "summary",
    title: homeTitle,
    description: homeDescription,
    images: [{ url: brandImage, alt: "Vetifaction logo" }],
  },
};

export default function HomePage() {
  return (
    <>
      <HomeScreenReveal preset="hero" onMount duration={0.9}>
        <HomeHero />
      </HomeScreenReveal>
      <HomeScreenReveal preset="soft" onMount delay={0.12} duration={0.65}>
        <HomeHeroHighlights />
      </HomeScreenReveal>
      <HomeScreenReveal preset="rise">
        <QuickServices />
      </HomeScreenReveal>
      <HomeScreenReveal preset="left" amount={0.1}>
        <HomeDoctorSection />
      </HomeScreenReveal>
      <HomeScreenReveal preset="scale">
        <HomeBenefits />
      </HomeScreenReveal>
      <HomeScreenReveal preset="right" amount={0.08}>
        <HomeHowItWorks />
      </HomeScreenReveal>

      <HomeScreenReveal preset="depth" amount={0.06} duration={0.8}>
        <HomePharmacy />
      </HomeScreenReveal>

      <HomeScreenReveal preset="left">
        <HomeServiceArea />
      </HomeScreenReveal>
      <HomeScreenReveal preset="scale">
        <HomeReviews />
      </HomeScreenReveal>
      <HomeScreenReveal preset="reveal" amount={0.06} duration={0.9}>
        <HomeFaq />
      </HomeScreenReveal>
      <HomeScreenReveal preset="rise">
        <HomeBlogPreview />
      </HomeScreenReveal>
      <HomeScreenReveal preset="depth">
        <HomeFinalCTA />
      </HomeScreenReveal>
    </>
  );
}
