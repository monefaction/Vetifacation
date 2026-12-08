import { whatToExpectArticle } from "./what-to-expect-article";
import { houstonCostArticle } from "./houston-cost-article";
import type { VeterinaryArticle } from "./article-types";

/**
 * Public article data must contain ONLY material approved for publication and
 * medically reviewed when medical advice is involved. A CMS is not configured.
 * No example data is automatically published or added to the sitemap.
 */
export const publishedArticles: VeterinaryArticle[] = [houstonCostArticle];

/**
 * LOCAL DEV ONLY: editorial UI proof-of-concept, not medical advice and not an
 * approved public article. Production requests never access this fixture.
 * Dates, clinical claims, authors and reference URLs are intentionally omitted.
 */
const localArticlePreview: VeterinaryArticle = {
  slug: "when-to-euthanize-a-dog",
  status: "draft",
  title: "How Do You Know When It's Time to Euthanize Your Dog?",
  summary:
    "A thoughtful guide to preparing questions about your dog's comfort and quality of life for a conversation with a veterinarian.",
  category: {
    title: "In-Home Pet Euthanasia",
    href: "/blog/category/in-home-pet-euthanasia",
  },
  image: {
    src: "/images/hospice/hero-v2/senior-dog-home.webp",
    alt: "Senior dog resting peacefully in a comfortable home setting",
    width: 1448,
    height: 1086,
  },
  quickAnswer:
    "There is no single symptom or checklist score that can make this decision for your family. A veterinarian can discuss your dog's comfort, day-to-day changes, and available care options with you. This preview text requires veterinary review before publication.",
  sections: [
    {
      id: "understanding-quality-of-life",
      title: "Understanding Your Dog's Quality of Life",
      blocks: [
        {
          type: "paragraph",
          text: "When you have questions about your pet's daily comfort, it can help to note changes you have observed and discuss them with the veterinarian who knows their medical history.",
        },
      ],
    },
    {
      id: "changes-to-discuss",
      title: "Changes to Discuss With Your Veterinarian",
      blocks: [
        { type: "subheading", id: "comfort-and-pain", title: "Comfort and pain control" },
        {
          type: "paragraph",
          text: "Write down any new behaviors or comfort concerns, including when they began and what you have already discussed with your care team.",
        },
        { type: "subheading", id: "appetite-and-activities", title: "Appetite, hydration and daily activities" },
        {
          type: "paragraph",
          text: "A short record of everyday routines can help you explain changes clearly at a veterinary appointment.",
        },
        { type: "subheading", id: "mobility-and-enjoyment", title: "Mobility, breathing and enjoyment of life" },
        {
          type: "paragraph",
          text: "Discuss observations rather than relying on any single sign as a decision rule. If your pet is in immediate distress, seek urgent veterinary care.",
        },
      ],
    },
    {
      id: "questions-for-vet",
      title: "Questions to Ask Your Veterinarian",
      blocks: [
        {
          type: "list",
          items: [
            "What could explain the changes I've noticed?",
            "What options are available to support my pet's comfort?",
            "Which symptoms would need urgent veterinary assessment?",
            "How can our family prepare for a quality-of-life conversation?",
          ],
        },
      ],
    },
    {
      id: "responsible-checklist",
      title: "Using a Quality-of-Life Checklist Responsibly",
      blocks: [
        {
          type: "paragraph",
          text: "A checklist can organize observations and questions for your veterinarian; it cannot determine a medical decision by itself.",
        },
        {
          type: "table",
          caption: "Sample conversation planner — not a medical scoring tool",
          headers: ["Topic", "What to note for your veterinarian"],
          rows: [
            ["Daily routine", "Changes in activities and interactions you have observed"],
            ["Comfort", "Specific concerns and the time or context in which they occur"],
            ["Follow-up", "Questions about evaluation, options, and next steps"],
          ],
        },
      ],
    },
    {
      id: "in-home-consultation",
      title: "What to Expect From an In-Home Consultation",
      blocks: [
        {
          type: "paragraph",
          text: "Ask the veterinary team about visit availability, what information to prepare, and whether a consultation is appropriate for your pet's situation.",
        },
      ],
    },
    {
      id: "if-unsure",
      title: "What If You're Still Unsure?",
      blocks: [
        {
          type: "paragraph",
          text: "You can ask your veterinarian to explain the available options and what information might help you decide on next steps. Questions and uncertainty deserve a compassionate conversation.",
        },
      ],
    },
  ],
  faqs: [
    {
      question: "Can a quality-of-life checklist decide when it's time?",
      answer:
        "No. Checklists are conversation aids, not substitutes for individualized veterinary evaluation.",
    },
    {
      question: "Who should I speak with about my dog's comfort?",
      answer:
        "A qualified veterinarian can evaluate your pet's situation and discuss appropriate care options with you.",
    },
  ],
  references: [],
  related: [],
  service: {
    title: "Learn about in-home pet euthanasia care",
    href: "/in-home-pet-euthanasia",
  },
};

/** Local review inventory; never used by public listings or the sitemap. */
export const draftArticles: VeterinaryArticle[] = [localArticlePreview, whatToExpectArticle];

/** A safeguard for medical blog publishing until the CMS approval workflow exists. */
export function isPublishableArticle(article: VeterinaryArticle): boolean {
  return Boolean(
    article.status === "published" &&
    article.title.trim() &&
    article.summary.trim() &&
    article.quickAnswer.trim() &&
    article.author?.name.trim() &&
    article.publishedAt &&
    (article.editorialKind === "pricing-guide" ||
      (article.reviewer?.name.trim() && article.medicallyReviewedAt)) &&
    article.references.length > 0 &&
    article.sections.length > 0 &&
    article.image.alt.trim()
  );
}

export function getPublishedArticle(slug: string): VeterinaryArticle | undefined {
  return publishedArticles.find((article) => article.slug === slug && isPublishableArticle(article));
}

export function getArticleForPage(slug: string): VeterinaryArticle | undefined {
  const published = getPublishedArticle(slug);
  if (published) return published;
  // Editorial previews are local-development only, never public production URLs.
  if (process.env.NODE_ENV !== "development") return undefined;
  return draftArticles.find((article) => article.slug === slug);
}
