import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-cypress-tx");
const content = editorialCityPages.cypress;

const seoTitle = "Mobile Vet Cypress TX | In-Home Care | Vetifaction";
export const metadata = {
  ...editorialCityMetadata(
    city,
    "Mobile Vet Cypress TX | In-Home Care",
    "Looking for a mobile vet in Cypress, TX? Vetifaction offers in-home wellness, medical, diagnostic, and senior pet care. Request a visit.",
  ),
  // Avoid doubling the brand name via the root layout title template.
  title: { absolute: seoTitle },
};

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
