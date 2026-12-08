/** Article-page-only content contract; a CMS is not selected or connected. */
export type ArticlePerson = {
  name: string;
  type?: "Person" | "Organization";
  credentials?: string;
  profileUrl?: string;
};

export type ArticleBlock =
  | { type: "image"; src: string; alt: string; width: number; height: number }
  | { type: "paragraph"; text: string }
  | { type: "subheading"; id: string; title: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] };

export type ArticleSection = {
  id: string;
  title: string;
  blocks: ArticleBlock[];
};

export type RelatedArticle = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
};

export type VeterinaryArticle = {
  slug: string;
  status: "draft" | "published";
  title: string;
  summary: string;
  category: { title: string; href: string };
  author?: ArticlePerson;
  reviewer?: ArticlePerson;
  publishedAt?: string;
  updatedAt?: string;
  medicallyReviewedAt?: string;
  image: { src: string; alt: string; width: number; height: number; preserveAspect?: boolean };
  quickAnswer: string;
  sections: ArticleSection[];
  faqs: { question: string; answer: string }[];
  references: { title: string; url: string; publisher?: string }[];
  related: RelatedArticle[];
  service: { title: string; href: string };
  seoDescription?: string;
  seoTitle?: string;
  /** Pricing education can publish without claiming clinical review. */
  editorialKind?: "pricing-guide";
};
