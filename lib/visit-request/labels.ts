import { visitRequestPetTypes, visitRequestServices } from "@/data/visit-request-options";

export function visitServiceLabel(value: string) {
  return visitRequestServices.find((item) => item.value === value)?.label || value;
}

export function petTypeLabel(value: string) {
  return visitRequestPetTypes.find((item) => item.value === value)?.label || value;
}
