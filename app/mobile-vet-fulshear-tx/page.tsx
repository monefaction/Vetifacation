import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-fulshear-tx");
const content = editorialCityPages.fulshear;

const seoTitle = "Mobile Vet Fulshear TX | Home Care | Vetifaction";

export const metadata = {
  ...editorialCityMetadata(
    city,
    "Mobile Vet Fulshear TX | Home Care",
    "Mobile vet Fulshear TX offering personalized in-home care for dogs and cats. Puppy and kitten wellness, medical visits, senior care and more. Book now.",
  ),
  // Prevent a duplicate brand suffix from the root layout title template.
  title: { absolute: seoTitle },
};

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
