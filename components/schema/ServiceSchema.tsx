export default function ServiceSchema({ name, description, url, areaServed }: { name: string; description: string; url: string; areaServed?: string[] }) {
  const schema = { "@context": "https://schema.org", "@type": "Service", name, description, url, provider: { "@type": "Organization", name: "Vetifaction PLLC", url: "https://vetifaction.com" }, ...(areaServed?.length ? { areaServed: areaServed.map((name) => ({ "@type": "City", name })) } : {}) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
