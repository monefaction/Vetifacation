import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
export function createMetadata({ title, description, path = "/" }: { title: string; description: string; path?: string }): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  return { title, description, alternates: { canonical: url }, openGraph: { type: "website", siteName: siteConfig.name, title, description, url } };
}
