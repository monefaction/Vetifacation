import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-stafford-tx");
const content = editorialCityPages.stafford;

// Use an absolute title so the root layout's title template does not repeat the brand.
export const metadata = {
  ...editorialCityMetadata(
    city,
    "Mobile Vet Stafford TX | Home Visits",
    "Need a mobile vet in Stafford, TX? Vetifaction brings personalized care for dogs and cats to your home. Wellness, vaccinations and more. Book a visit.",
  ),
  title: { absolute: "Mobile Vet Stafford TX | Home Visits | Vetifaction" },
};

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
