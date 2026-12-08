import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-rosenberg-tx");
const content = editorialCityPages.rosenberg;

export const metadata = editorialCityMetadata(city, "Mobile Vet Rosenberg TX | Home Care", "Mobile vet Rosenberg TX providing personalized home visits for dogs and cats. Wellness, medical care, diagnostics and senior support. Book today.");

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
