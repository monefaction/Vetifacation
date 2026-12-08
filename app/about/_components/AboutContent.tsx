import Image from "next/image";
import { doctor } from "@/data/doctor";
import Link from "next/link";
import { ArrowRight, Heart, Home, PawPrint, Stethoscope } from "lucide-react";
import { aboutCopy } from "./about-copy";
import styles from "./about-content.module.css";

type CopySection = (typeof aboutCopy)[number];
function Inline({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link && /^(\/(?!\/)|https:\/\/|tel:)/.test(link[2]))
      return (
        <Link key={i} href={link[2]}>
          {link[1]}
        </Link>
      );
    return part;
  });
}
function Blocks({ blocks }: { blocks: string[] }) {
  return (
    <>
      {blocks.map((text, i) =>
        text.startsWith("### ") ? (
          <h3 key={i}>{text.slice(4)}</h3>
        ) : /^\d+\. /.test(text) ? (
          <ul key={i}>
            {text.split("\n").map((line) => (
              <li key={line}>{line.replace(/^\d+\. /, "")}</li>
            ))}
          </ul>
        ) : (
          <p key={i}>
            <Inline text={text} />
          </p>
        ),
      )}
    </>
  );
}
function Intro({ section }: { section: CopySection }) {
  const heading = section.blocks.find((b) => b.startsWith("### "));
  return (
    <header className={styles.sectionHeader}>
      <span className={styles.eyebrow}>{section.label}</span>
      <h2 id={section.id}>{heading?.slice(4) ?? section.label}</h2>
    </header>
  );
}
function withoutHeading(section: CopySection) {
  const index = section.blocks.findIndex((b) => b.startsWith("### "));
  return section.blocks.filter((_, i) => i !== index);
}
function groups(blocks: string[], marker: string) {
  const result: { title: string; blocks: string[] }[] = [];
  for (const text of blocks) {
    if (text.startsWith(marker))
      result.push({
        title:
          marker === "### " ? text.slice(4) : text.replace(/^\*\*|\*\*$/g, ""),
        blocks: [],
      });
    else if (result.length) result[result.length - 1].blocks.push(text);
  }
  return result;
}
const serviceIcons = [
  Stethoscope,
  Heart,
  Stethoscope,
  PawPrint,
  Heart,
  PawPrint,
  Heart,
  Home,
];
function Section({ section }: { section: CopySection }) {
  const body = withoutHeading(section);
  const cards = [
    "our-beliefs",
    "our-clinical-foundation",
    "our-brand-promise",
  ].includes(section.id);
  if (section.id === "our-veterinary-services") {
    const first = body.findIndex((b) => b.startsWith("### "));
    const services = groups(body.slice(first), "### ");
    // The second Concierge heading is supporting copy within the eighth card.
    if (services.length === 9) {
      const extra = services.pop()!;
      services[7].blocks.push("**" + extra.title + "**", ...extra.blocks);
    }
    return (
      <section className={styles.section} aria-labelledby={section.id}>
        <div className={styles.shell}>
          <Intro section={section} />
          <div className={styles.intro}>
            <Blocks blocks={body.slice(0, first)} />
          </div>
          <div className={styles.services}>
            {services.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <article className={styles.card} key={service.title}>
                  <span className={styles.icon}>
                    <Icon aria-hidden="true" size={24} />
                  </span>
                  <h3>{service.title}</h3>
                  <Blocks blocks={service.blocks} />
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  if (section.id === "frequently-asked-questions-about-vetifaction")
    return (
      <section
        className={`${styles.section} ${styles.soft}`}
        aria-labelledby={section.id}
      >
        <div className={styles.narrow}>
          <header className={styles.sectionHeader}>
            <span className={styles.eyebrow}>HELPFUL ANSWERS</span>
            <h2 id={section.id}>{section.label}</h2>
          </header>
          <div className={styles.faqs}>
            {groups(section.blocks, "### ").map((faq) => (
              <details key={faq.title}>
                <summary>
                  {faq.title}
                  <span aria-hidden="true">+</span>
                </summary>
                <div className={styles.answer}>
                  <Blocks blocks={faq.blocks} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    );
  if (section.id === "ready-to-get-to-know-vetifaction")
    return (
      <section className={styles.section} aria-labelledby={section.id}>
        <div className={`${styles.shell} ${styles.cta}`}>
          <Intro section={section} />
          <Blocks blocks={body.filter((b) => !b.startsWith("["))} />
          <div className={styles.actions}>
            <Link
              className={styles.orangeButton}
              href="https://vet.digitail.io/clinics/vetifaction"
            >
              Request an Appointment <ArrowRight size={18} />
            </Link>
            <a className={styles.whiteButton} href="tel:+13465580379">
              Call Vetifaction: +1 (346) 558-0379
            </a>
          </div>
        </div>
      </section>
    );
  if (section.id === "our-founder")
    return (
      <section
        className={`${styles.section} ${styles.soft}`}
        aria-labelledby={section.id}
      >
        <div className={`${styles.shell} ${styles.founder}`}>
          <div className={styles.portrait}>
            <Image
              src={doctor.image}
              alt="Dr. Obaid Ullah, founder of Vetifaction"
              fill
              sizes="(max-width: 767px) 80vw, 360px"
              className={styles.contain}
            />
          </div>
          <div>
            <Intro section={section} />
            <blockquote>{body[0]}</blockquote>
            <Blocks blocks={body.slice(1)} />
          </div>
        </div>
      </section>
    );
  if (section.id === "the-home-context") {
    const first = body.findIndex((b) => b.startsWith("**MOVE"));
    const items = groups(body.slice(first), "**");
    const note = items.pop()!;
    const icons = [
      "move-home",
      "rest-moon",
      "eat-bowl",
      "connect-heart",
      "live-leaf",
    ];
    return (
      <section
        className={`${styles.section} ${styles.soft}`}
        aria-labelledby={section.id}
      >
        <div className={styles.shell}>
          <Intro section={section} />
          <div className={styles.intro}>
            <Blocks blocks={body.slice(0, first)} />
          </div>
          <div className={styles.context}>
            {items.map((item, i) => (
              <article className={styles.card} key={item.title}>
                <Image
                  src={`/images/about/home-context/${icons[i]}.webp`}
                  alt=""
                  width={56}
                  height={56}
                />
                <h3>{item.title}</h3>
                <Blocks blocks={item.blocks} />
              </article>
            ))}
          </div>
          <p className={styles.note}>{note.title}</p>
        </div>
      </section>
    );
  }
  if (cards)
    return (
      <section
        className={`${styles.section} ${section.id === "our-brand-promise" ? styles.soft : ""}`}
        aria-labelledby={section.id}
      >
        <div className={styles.shell}>
          <Intro section={section} />
          <div className={styles.cards}>
            {groups(body, "**").map((item) => (
              <article className={styles.card} key={item.title}>
                <span className={styles.rule} />
                <h3>{item.title}</h3>
                <Blocks blocks={item.blocks} />
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  const photo =
    section.id === "our-story"
      ? "/images/about/origin-story/story-dog.webp"
      : section.id === "the-human-side-of-veterinary-care"
        ? "/images/about/human-side/about-human-side-beagle.webp"
        : undefined;
  return (
    <section
      className={`${styles.section} ${section.id === "understanding-families-and-their-financial-concerns" ? styles.soft : ""}`}
      aria-labelledby={section.id}
    >
      <div
        className={
          photo ? `${styles.shell} ${styles.editorial}` : styles.narrow
        }
      >
        <div>
          <Intro section={section} />
          <Blocks blocks={body} />
        </div>
        {photo ? (
          <div className={styles.pet}>
            <Image
              src={photo}
              alt={
                section.id === "our-story"
                  ? "Golden retriever resting in a familiar home setting"
                  : "Beagle resting comfortably at home"
              }
              fill
              sizes="(max-width: 767px) 80vw, 360px"
              className={styles.contain}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
export default function AboutContent() {
  const hero = aboutCopy[0];
  const heading = hero.blocks.find((b) => b.startsWith("### "))!;
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-hero-title">
        <div className={`${styles.shell} ${styles.heroGrid}`}>
          <div>
            <span className={styles.heroEyebrow}>
              MOBILE IN-HOME VETERINARY CARE IN GREATER HOUSTON
            </span>
            <h1 id="about-hero-title">About Vetifaction</h1>
            <h2>{heading.slice(4)}</h2>
            <Blocks
              blocks={hero.blocks.filter(
                (b) => b !== heading && !b.startsWith("**MOBILE"),
              )}
            />
            <div className={styles.actions}>
              <Link
                className={styles.orangeButton}
                href="https://vet.digitail.io/clinics/vetifaction"
              >
                Request an Appointment <ArrowRight size={18} />
              </Link>
              <a className={styles.whiteButton} href="tel:+13465580379">
                Call Us Now
              </a>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="/images/about/hero/orbit-frame.webp"
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 48vw"
              className={styles.contain}
            />
            <Image
              src="/images/about/hero/about-vet-dog-cat.webp"
              alt="Veterinarian with a German Shepherd and an orange cat"
              fill
              priority
              sizes="(max-width: 767px) 100vw, 48vw"
              className={styles.contain}
            />
          </div>
        </div>
      </section>
      {aboutCopy.slice(1).map((section) => (
        <div
          key={section.id}
          id={section.id === "our-people" ? "our-team" : undefined}
        >
          <Section section={section} />
        </div>
      ))}
    </div>
  );
}
