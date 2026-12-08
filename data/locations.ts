import { cityPages } from "@/data/city-pages";

export const serviceAreas = cityPages.map((area) => area.city);
export type ServiceArea = (typeof serviceAreas)[number];
