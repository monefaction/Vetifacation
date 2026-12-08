import { siteConfig } from "@/config/site";
export const canonicalUrl = (path = "/") => new URL(path, siteConfig.url).toString();
