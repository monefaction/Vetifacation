import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";

export const business = {
  legalName: "Vetifaction PLLC",
  brandName: "Vetifaction",
  doctor: "Dr. Obaid Ullah",
  category: "Veterinarian",
  businessType: "Service-area business",
  publicAddress: null,
  website: "https://vetifaction.com",
  hours: { opens: "08:00", closes: "17:00", label: "8:00 AM – 5:00 PM" },
  slogan: "Care. Comfort. Compassion. Unleashed.",
  phone: contactConfig.phone,
  bookingUrl: bookingConfig.url,
} as const;
