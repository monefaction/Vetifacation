import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-richmond-tx");
const content = editorialCityPages.richmond;

export const metadata = {
  ...editorialCityMetadata(
    city,
    "Mobile Vet Richmond TX | In-Home Care",
    "Mobile vet Richmond TX offering personalized veterinary care for dogs and cats at home. Wellness, senior care, hospice and more. Book with Vetifaction.",
  ),
  title: { absolute: "Mobile Vet Richmond TX | In-Home Care | Vetifaction" },
};

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
