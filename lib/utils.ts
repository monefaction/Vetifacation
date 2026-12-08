import { siteConfig } from "@/config/site";
export { cn } from "@/lib/cn";
export function absoluteUrl(path = "") {
  return new URL(path, siteConfig.url).toString();
}
