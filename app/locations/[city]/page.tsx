import { permanentRedirect, notFound } from "next/navigation";
import { cityPages } from "@/data/city-pages";

/** Legacy /locations/name URLs must not render empty pages or compete with canonical city pages. */
export async function generateStaticParams() {
  return cityPages.map((page) => ({
    city: page.city.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export default async function LegacyCityRedirect({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const entry = cityPages.find(
    (item) => item.city.toLowerCase().replace(/\s+/g, "-") === city,
  );
  if (!entry) notFound();
  permanentRedirect(`/${entry.slug}`);
}
