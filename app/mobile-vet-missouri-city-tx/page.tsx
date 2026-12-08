import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-missouri-city-tx");
const content = editorialCityPages.missouriCity;

export const metadata = editorialCityMetadata(
  city,
  "Mobile Vet Missouri City TX | Home Care",
  "Looking for a mobile vet in Missouri City, TX? Vetifaction offers personalized home visits for dogs and cats, from wellness to senior care. Book today.",
);

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
