import { business } from "@/data/business";
import { serviceAreas } from "@/data/locations";
import { socialProfileUrls } from "@/config/social";
export function organizationSchema() {
  return { "@context": "https://schema.org", "@type": "Organization", name: business.legalName, url: business.website, sameAs: socialProfileUrls };
}
export function veterinaryBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "VeterinaryCare",
    "@id": `${business.website}/#veterinary-care`,
    name: business.legalName,
    url: business.website,
    sameAs: socialProfileUrls,
    areaServed: serviceAreas.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      opens: business.hours.opens,
      closes: business.hours.closes,
    },
    ...(business.phone ? { telephone: business.phone } : {})
  };
}
