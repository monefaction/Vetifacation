import { services } from "@/data/services";
import { serviceAreas } from "@/data/locations";
import { preferredTimeWindows } from "@/types/form";

export const visitRequestServices = [
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: "additional-services", label: "Additional Services" },
  { value: "not-sure", label: "Not sure / help me choose" },
] as const;

export const visitRequestCities = serviceAreas.map((city) => ({ value: city, label: city }));

export const visitRequestPetTypes = [
  { value: "dog", label: "Dog" },
  { value: "cat", label: "Cat" },
  { value: "other", label: "Other" },
] as const;

export const visitRequestTimeWindows = preferredTimeWindows.map((time) => ({ value: time, label: time }));
