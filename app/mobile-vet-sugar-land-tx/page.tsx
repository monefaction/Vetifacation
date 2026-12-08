import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-sugar-land-tx");
const content = editorialCityPages.sugarLand;

export const metadata = editorialCityMetadata(city, "Mobile Vet Sugar Land TX | Home Visits", "Mobile vet Sugar Land TX offering personalized care for dogs and cats at home. Wellness, sick pet visits, and senior care. Book with Vetifaction.");

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
