import Link from "next/link";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { CalendarDays, MapPin, PhoneCall, ArrowRight } from "lucide-react";
import { contactConfig } from "@/config/contact";
import { bookingConfig } from "@/config/booking";
import { siteConfig } from "@/config/site";
import { business } from "@/data/business";
import { cityPages, type CityPage } from "@/data/city-pages";
import { type EditorialBlock, type EditorialCity } from "@/data/editorial-city-pages";

type ContentSection = { title: string; blocks: EditorialBlock[] };

/** Supports the supplied static copy's simple bold text and links without injecting HTML. */
function inlineContent(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:)[^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|\(346\) 558-0379/g;
  let position = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > position) nodes.push(text.slice(position, match.index));
    if (match[1] && match[2]) {
      const href = match[2].startsWith("https://vetifaction.com/")
        ? match[2].slice("https://vetifaction.com".length)
        : match[2];
      const linkText = match[1].replace(/\*\*/g, "");
      nodes.push(
        href.startsWith("/") ? (
          <Link key={match.index} href={href} className="font-semibold text-vet-richTeal underline decoration-vet-richTeal/35 underline-offset-4 hover:text-vet-deepTeal">
            {linkText}
          </Link>
        ) : (
          <a key={match.index} href={href} className="font-semibold text-vet-richTeal underline decoration-vet-richTeal/35 underline-offset-4 hover:text-vet-deepTeal">
            {linkText}
          </a>
        ),
      );
    } else if (match[3]) {
      nodes.push(<strong key={match.index} className="font-bold text-vet-deepTeal">{match[3]}</strong>);
    } else if (match[4]) {
      nodes.push(<em key={match.index}>{match[4]}</em>);
    } else {
      nodes.push(<a key={match.index} href={contactConfig.phoneHref} className="font-semibold text-vet-richTeal underline decoration-vet-richTeal/35 underline-offset-4 hover:text-vet-deepTeal">{contactConfig.phone.replace(/^\+1 /, "")}</a>);
    }
    position = match.index + match[0].length;
  }
  if (position < text.length) nodes.push(text.slice(position));
  return nodes;
}

function isBookingButton(text: string): boolean {
  return /^\[\*\*[^\]]+\*\*\]\(https:\/\/vet\.digitail\.io\/clinics\/vetifaction\)$/.test(text);
}

function ContentBlocks({ blocks }: { blocks: EditorialBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        if (block.type === "h3")
          return <h3 key={index} className="pt-5 font-display text-[clamp(1.65rem,2.5vw,2.25rem)] font-semibold leading-tight text-vet-deepTeal">{block.text.replace(/^\d+\.\s*/, "")}</h3>;
        if (block.type === "list")
          return (
            <ul key={index} className="space-y-2 pl-6 text-base leading-8 text-vet-body marker:text-vet-orange list-disc">
              {block.items.map((item, j) => <li key={j}>{inlineContent(item)}</li>)}
            </ul>
          );
        if (block.type === "paragraph") {
          if (isBookingButton(block.text))
            return <a key={index} href={bookingConfig.url} className="inline-flex min-h-12 items-center justify-center rounded-full bg-vet-orange px-7 py-3 font-bold text-white shadow-card transition hover:bg-vet-tangerine">{block.text.replace(/^\[\*\*(.+?)\*\*\]\(.+\)$/, "$1")}</a>;
          return <p key={index} className="text-base leading-8 text-vet-body md:text-[17px]">{inlineContent(block.text)}</p>;
        }
        return null;
      })}
    </div>
  );
}

function toSections(blocks: EditorialBlock[]): ContentSection[] {
  const sections: ContentSection[] = [];
  for (const block of blocks) {
    if (block.type === "h2") sections.push({ title: block.text, blocks: [] });
    else if (sections.length) sections[sections.length - 1].blocks.push(block);
  }
  return sections;
}

export function editorialCityMetadata(page: CityPage, title: string, description: string): Metadata {
  const canonical = `/${page.slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | Vetifaction`,
      description,
      siteName: siteConfig.name,
      type: "website",
      url: new URL(canonical, siteConfig.url).toString(),
      locale: "en_US",
    },
    twitter: { card: "summary", title: `${title} | Vetifaction`, description },
  };
}

export default function EditorialCityPage({ page, content }: { page: CityPage; content: EditorialCity }) {
  const firstSection = content.blocks.findIndex((block) => block.type === "h2");
  const intro = content.blocks.find((block) => block.type === "paragraph") as Extract<EditorialBlock, { type: "paragraph" }> | undefined;
  const glance = content.blocks.slice(0, firstSection).find((block) => block.type === "list") as Extract<EditorialBlock, { type: "list" }> | undefined;
  const sections = toSections(content.blocks);
  const faqSection = sections.find((section) => section.title.toLowerCase().includes("frequently asked questions"));
  const faqEntries: { question: string; answer: string }[] = [];
  if (faqSection) {
    for (const block of faqSection.blocks) {
      if (block.type === "h3") faqEntries.push({ question: block.text, answer: "" });
      else if (block.type === "paragraph" && faqEntries.length)
        faqEntries[faqEntries.length - 1].answer += (faqEntries[faqEntries.length - 1].answer ? " " : "") + block.text;
    }
  }
  const canonical = new URL(`/${page.slug}`, siteConfig.url).toString();
  // No office address is claimed. These schemas describe a service-area business and its services.
  const serviceSchema = {
    "@context": "https://schema.org", "@type": "Service",
    name: `Mobile veterinary care in ${page.city}, Texas`,
    description: intro?.text,
    url: canonical,
    serviceType: "Scheduled mobile in-home veterinary care",
    provider: { "@type": "VeterinaryCare", "@id": `${siteConfig.url}/#veterinary-care`, name: siteConfig.name, url: siteConfig.url, telephone: contactConfig.phoneE164, email: contactConfig.email },
    areaServed: { "@type": "City", name: page.city, address: { "@type": "PostalAddress", addressRegion: "TX", addressCountry: "US" } },
  };
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqEntries.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
  return (
    <article className="overflow-hidden bg-vet-cream text-vet-body">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceSchema, faqSchema]).replace(/</g, "\\u003c") }} />
      <section className="relative bg-[linear-gradient(120deg,#E8F5F0_0%,#FFF9F0_56%,#E8F4F7_100%)] px-4 py-14 md:px-6 md:py-24 xl:px-8">
        <div className="mx-auto max-w-content">
          <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap items-center gap-2 text-sm font-semibold text-vet-muted">
            <Link href="/" className="hover:text-vet-richTeal">Home</Link><span aria-hidden="true">/</span>
            <Link href="/service-areas" className="hover:text-vet-richTeal">Service Areas</Link><span aria-hidden="true">/</span>
            <span aria-current="page" className="text-vet-deepTeal">{page.city}</span>
          </nav>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,.65fr)] lg:gap-14">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-vet-richTeal"><MapPin size={16} aria-hidden="true" /> {page.city}, Texas · Greater Houston</p>
              <h1 className="max-w-4xl font-display text-[clamp(2.65rem,5vw,5rem)] font-semibold leading-[1.02] tracking-[-.035em] text-vet-deepTeal">{content.title}</h1>
              <p className="mt-7 max-w-3xl text-base leading-8 text-vet-body md:text-lg">{intro?.text}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={bookingConfig.url} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-vet-orange px-6 py-3 text-sm font-bold text-white shadow-card transition hover:bg-vet-tangerine"><CalendarDays size={18} aria-hidden="true" /> Book an In-Home Visit</a>
                <a href={contactConfig.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-vet-richTeal/20 bg-white px-6 py-3 text-sm font-bold text-vet-deepTeal shadow-sm transition hover:bg-vet-sky"><PhoneCall size={18} aria-hidden="true" /> {contactConfig.phone}</a>
              </div>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-vet-muted">Scheduled, non-emergency care. Appointment availability and your exact address must be confirmed.</p>
            </div>
            {glance ? <aside className="rounded-[1.7rem] border border-vet-deepTeal/10 bg-white/90 p-6 shadow-card sm:p-8">
              <h2 className="font-display text-3xl font-semibold text-vet-deepTeal">{page.city} care at a glance</h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-vet-body">
                {glance.items.map((item, index) => <li key={index} className="border-b border-vet-deepTeal/10 pb-2 last:border-0">{inlineContent(item.startsWith("**Listed hours:**") ? `**Listed hours:** ${business.hours.label}` : item)}</li>)}
              </ul>
              <p className="mt-5 text-xs leading-6 text-vet-muted">Business hours shown reflect the current site configuration: {business.hours.label}. Confirm appointment availability when booking.</p>
            </aside> : null}
          </div>
        </div>
      </section>
      {sections.map((section, index) => (
        <section key={section.title} className={`${index % 2 ? "bg-vet-ivory" : "bg-vet-cream"} px-4 py-14 md:px-6 md:py-20 xl:px-8`}>
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-semibold leading-[1.08] tracking-[-.02em] text-vet-deepTeal">{section.title}</h2>
            <ContentBlocks blocks={section.blocks} />
          </div>
        </section>
      ))}
      <section className="bg-vet-deepTeal px-4 py-16 text-white md:px-6 xl:px-8">
        <div className="mx-auto max-w-content text-center">
          <h2 className="font-display text-4xl font-semibold">Explore more Greater Houston service areas</h2>
          <nav aria-label="Other city landing pages" className="mt-8 flex flex-wrap justify-center gap-3">
            {cityPages.filter((city) => city.slug !== page.slug && !(page.slug === "mobile-vet-houston-tx" && city.slug === "mobile-vet-cypress-tx")).map((city) => <Link key={city.slug} href={`/${city.slug}`} className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10">{city.city}, TX</Link>)}
          </nav>
          <Link href="/service-areas" className="mt-7 inline-flex items-center gap-2 font-bold text-vet-gold hover:underline">All service areas <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </article>
  );
}
