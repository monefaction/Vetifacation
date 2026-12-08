import { doctor } from "./doctor";

export type SiteImage = { src: string; alt: string; width?: number; height?: number };

export const siteImages = {
  logo: { src: "/logo/vetifaction-final-mark.webp", alt: "Vetifaction Veterinary Services" },
  hero: { src: "/images/home/hero-veterinarian-golden-retriever.webp", alt: "Veterinarian caring for a golden retriever in a comfortable home setting" },
  doctor: { src: doctor.image, alt: "Dr. Obaid Ullah holding a tabby cat" },
  serviceAreaMap: { src: "/images/locations/service-area-map.webp", alt: "Vetifaction Greater Houston service-area map" },
} satisfies Record<string, SiteImage>;
