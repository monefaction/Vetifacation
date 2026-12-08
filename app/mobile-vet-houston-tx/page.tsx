import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-houston-tx");
const content = editorialCityPages.houston;

const seoTitle = "Mobile Vet Houston TX | In-Home Care | Vetifaction";
export const metadata = {
  ...editorialCityMetadata(
    city,
    "Mobile Vet Houston TX | In-Home Care",
    "Mobile vet Houston TX for dogs and cats. Vetifaction offers home wellness, medical, senior, hospice, and end-of-life visits. Book a visit.",
  ),
  // Prevent the root layout's title template from duplicating the brand name.
  title: { absolute: seoTitle },
};

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
