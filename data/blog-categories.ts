/** Approved educational category taxonomy, shared by the journal and category routes.
 * This is editorial navigation data, NOT medical advice or approved article content.
 */
export type BlogCategory = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  serviceHref: string;
  serviceLabel: string;
  heading: string;
  introduction: string;
  seoTitle: string;
  seoDescription: string;
  /** Questions to discuss or explore; not medical answers, article links or fabricated FAQs. */
  questions: readonly string[];
  relatedCategorySlugs: readonly string[];
};

export const blogCategories: readonly BlogCategory[] = [
  {
    slug: "pet-health-wellness",
    title: "Pet Health & Wellness",
    description: "Everyday guidance on preventive care and keeping pets well.",
    image: "/images/home/care-stage/wellness-dog.webp",
    imageAlt: "Happy golden retriever enjoying a comfortable day",
    serviceHref: "/wellness-preventive-care",
    serviceLabel: "Wellness & Preventive Care",
    heading: "Pet Health & Wellness: Veterinary Advice & Guides",
    introduction: "Discover thoughtful resources about everyday pet wellness, preventive visits, and the questions that come up as dogs and cats grow. Explore the topics you want to discuss with your veterinary team and learn about care available in your home.",
    seoTitle: "Pet Health & Wellness Articles and Guides",
    seoDescription: "Browse Vetifaction resources on preventive pet wellness, veterinary visits, and everyday questions about dogs and cats at home.",
    questions: [
      "What should I prepare for a routine veterinary wellness visit?",
      "Which changes in my pet's daily routine should I mention to the vet?",
      "How do in-home veterinary visits fit into a preventive care plan?",
    ],
    relatedCategorySlugs: ["mobile-veterinary-care", "senior-pet-care", "hospice-palliative-care"],
  },
  {
    slug: "mobile-veterinary-care",
    title: "Mobile Veterinary Care",
    description: "Learn what compassionate veterinary care at home involves.",
    image: "/images/home/care-stage/diagnostics-cat.webp",
    imageAlt: "Cat resting peacefully during attentive at-home care",
    serviceHref: "/in-home-diagnostics",
    serviceLabel: "In-Home Veterinary Diagnostics",
    heading: "Mobile Veterinary Care: At-Home Visit Guides",
    introduction: "Learn how mobile veterinary appointments work, what families can prepare before a visit, and which questions are useful when arranging care at home. These resources are designed to make the practical side of a veterinary visit easier to understand.",
    seoTitle: "Mobile Veterinary Care and Home Visit Guides",
    seoDescription: "Learn about in-home veterinary visits, appointment preparation, and mobile pet-care resources from Vetifaction.",
    questions: [
      "What happens during an in-home veterinary appointment?",
      "How can I prepare a comfortable space for my pet's visit?",
      "What information should I share when scheduling mobile veterinary care?",
    ],
    relatedCategorySlugs: ["pet-health-wellness", "senior-pet-care", "hospice-palliative-care"],
  },
  {
    slug: "senior-pet-care",
    title: "Senior Pet Care",
    description: "Thoughtful resources for pets in their golden years.",
    image: "/images/home/care-stage/senior-dog.webp",
    imageAlt: "Senior dog resting comfortably",
    serviceHref: "/senior-geriatric-care",
    serviceLabel: "Senior & Geriatric Veterinary Care",
    heading: "Senior Pet Care: Comfort, Mobility & Quality of Life",
    introduction: "Explore resources for caring for aging dogs and cats at home, from changing routines to comfort and quality-of-life conversations. Learn how to organize observations and ask informed questions during a veterinary appointment.",
    seoTitle: "Senior Pet Care, Comfort and Quality-of-Life Guides",
    seoDescription: "Explore senior dog and cat care guides, comfort topics, and questions to discuss with your veterinarian as pets age.",
    questions: [
      "Which day-to-day changes should I note as my pet gets older?",
      "What questions can I ask about my senior pet's mobility?",
      "How can my veterinary team help discuss quality of life?",
    ],
    relatedCategorySlugs: ["pet-health-wellness", "hospice-palliative-care", "mobile-veterinary-care"],
  },
  {
    slug: "hospice-palliative-care",
    title: "Hospice & Palliative Care",
    description: "Understand comfort-focused support and quality of life.",
    image: "/images/home/care-stage/hospice-cat.webp",
    imageAlt: "Cat relaxing in a calm home environment",
    serviceHref: "/hospice-palliative-care",
    serviceLabel: "Hospice & Palliative Care Services",
    heading: "Pet Hospice & Palliative Care: Comfort-Focused Guides",
    introduction: "Find compassionate educational resources about comfort-focused veterinary conversations, daily routines, and planning supportive care with your veterinarian. Every pet's situation is individual, and these topics are a starting point for informed discussion.",
    seoTitle: "Pet Hospice & Palliative Care Articles",
    seoDescription: "Thoughtful Vetifaction guides on pet hospice, palliative support, comfort, and questions for your veterinary team.",
    questions: [
      "What is the difference between hospice and palliative care for pets?",
      "What comfort concerns should I discuss with my veterinarian?",
      "How can families plan a conversation about ongoing care options?",
    ],
    relatedCategorySlugs: ["senior-pet-care", "in-home-pet-euthanasia", "pet-aftercare-grief"],
  },
  {
    slug: "in-home-pet-euthanasia",
    title: "In-Home Pet Euthanasia",
    description: "Compassionate information for sensitive decisions.",
    image: "/images/home/care-stage/euthanasia-comfort-dog.webp",
    imageAlt: "Dog resting in a soft, familiar home setting",
    serviceHref: "/in-home-pet-euthanasia",
    serviceLabel: "In-Home Pet Euthanasia Services",
    heading: "In-Home Pet Euthanasia: Guides & Resources",
    introduction: "Compassionate, practical guidance for families exploring sensitive end-of-life questions for a beloved pet. Learn which topics to discuss with a veterinarian, what to ask about an in-home visit, and how families can prepare for conversations about comfort and aftercare.",
    seoTitle: "In-Home Pet Euthanasia Guides and Resources",
    seoDescription: "Compassionate guides about in-home pet euthanasia, preparing questions for your veterinarian, the visit process, and pet aftercare.",
    questions: [
      "How can I talk with a veterinarian about my pet's quality of life?",
      "What should I ask about an in-home end-of-life visit?",
      "Which aftercare questions can I prepare in advance?",
    ],
    relatedCategorySlugs: ["hospice-palliative-care", "senior-pet-care", "pet-aftercare-grief"],
  },
  {
    slug: "pet-aftercare-grief",
    title: "Pet Aftercare & Grief",
    description: "Gentle guidance on remembrance, aftercare, and grief.",
    image: "/images/home/care-stage/aftercare-cat.webp",
    imageAlt: "Cat lying peacefully on a cozy blanket",
    serviceHref: "/cremation-aftercare",
    serviceLabel: "Cremation & Pet Aftercare Services",
    heading: "Pet Aftercare & Grief: Supportive Resources",
    introduction: "Find a gentle starting place for questions about pet aftercare arrangements, remembrance, and coping with loss. These resources focus on practical choices, respectful support, and conversations that matter to each family.",
    seoTitle: "Pet Aftercare, Remembrance and Grief Guides",
    seoDescription: "Explore compassionate guidance on pet aftercare options, remembrance, and support for families experiencing pet loss.",
    questions: [
      "What questions should I ask about pet aftercare options?",
      "How can I plan a remembrance that feels meaningful to my family?",
      "Where can I learn about Vetifaction's available aftercare services?",
    ],
    relatedCategorySlugs: ["in-home-pet-euthanasia", "hospice-palliative-care", "senior-pet-care"],
  },
];

/** Finds an approved category without inventing unknown or city-swapped pages. */
export function getBlogCategory(slug: string): BlogCategory | undefined {
  return blogCategories.find((category) => category.slug === slug);
}
