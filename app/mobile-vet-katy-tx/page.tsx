import EditorialCityPage, { editorialCityMetadata } from "@/components/locations/EditorialCityPage";
import { getCityPage } from "@/components/locations/CityLandingPage";
import { editorialCityPages } from "@/data/editorial-city-pages";

const city = getCityPage("mobile-vet-katy-tx");
const content = editorialCityPages.katy;

const seoTitle = "Mobile Vet Katy TX | In-Home Care | Vetifaction";
export const metadata = {
  ...editorialCityMetadata(
    city,
    "Mobile Vet Katy TX | In-Home Care",
    "Mobile vet Katy TX providing personalized care for dogs and cats at home. Wellness, medical visits, senior care and more. Schedule with Vetifaction.",
  ),
  // The root layout uses a title template; absolute avoids a doubled suffix.
  title: { absolute: seoTitle },
};

export default function Page() {
  return <EditorialCityPage page={city} content={content} />;
}
