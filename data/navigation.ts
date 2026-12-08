import { pharmacyLink } from "@/config/external-links";
import { services } from "@/data/services";
import { cityPages } from "@/data/city-pages";

export const primaryNavigation = [
  { label: "Home", href: "/" },
  { label: "Concierge", href: "/concierge" },
  { label: "Payment Options", href: "/payment-options" },
  { label: "About", href: "/about" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
export const headerNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/wellness-preventive-care" },
  { label: "Concierge", href: "/concierge" },
  { label: "Payment Options", href: "/payment-options" },
  { label: "PHARMACY", href: pharmacyLink.url },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;


export const aboutNavigation = [
  {
    label: "About Vetifaction",
    href: "/about",
    description: "Our approach to calm, personalized in-home veterinary care.",
  },
  {
    label: "Pet Care Blog",
    href: "/blog",
    description: "Helpful education and guidance for pet families.",
  },
  {
    label: "Contact Vetifaction",
    href: "/contact",
    description: "Questions about services, availability, or your pet's needs.",
  },
] as const;

export const servicesNavigation = services.map((service) => ({
  label: service.shortTitle,
  href: service.href,
  description: service.description,
  theme: service.theme,
  icon: service.icon,
}));

export const serviceAreaNavigation = cityPages.map((city) => ({
  label: city.city,
  href: `/${city.slug}`,
}));
