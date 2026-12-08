export const services = [
  {
    slug: "wellness-preventive-care",
    title: "Wellness & Preventive Care",
    shortTitle: "Wellness Care",
    href: "/wellness-preventive-care",
    theme: "aqua",
    description: "Routine wellness and preventive veterinary care delivered at home.",
    homeImage: "/images/home/care-stage/wellness-dog.webp",
    icon: "/icons/vetifaction/wellness-heart-pulse.png",
  },
  {
    slug: "sick-pet-medical-care",
    title: "Sick Pet & Medical Care",
    shortTitle: "Sick Pet Care",
    href: "/sick-pet-medical-care",
    theme: "teal",
    description: "Thoughtful evaluation and medical care when your pet is not feeling well.",
    homeImage: "/images/home/care-stage/sick-pet-cat.webp",
    icon: "/icons/vetifaction/medical-bag.png",
  },
  {
    slug: "in-home-diagnostics",
    title: "In-Home Diagnostics",
    shortTitle: "In-Home Diagnostics",
    href: "/in-home-diagnostics",
    theme: "sky",
    description: "Diagnostic services and sample collection coordinated around your pet's needs.",
    homeImage: "/images/home/care-stage/diagnostics-cat.webp",
    icon: "/icons/vetifaction/diagnostics-microscope.png",
  },
  {
    slug: "senior-geriatric-care",
    title: "Senior & Geriatric Care",
    shortTitle: "Senior Care",
    href: "/senior-geriatric-care",
    theme: "sage",
    description: "Personalized support for aging pets and chronic conditions in a familiar environment.",
    homeImage: "/images/home/care-stage/senior-dog.webp",
    icon: "/icons/vetifaction/senior-care.png",
  },
  {
    slug: "hospice-palliative-care",
    title: "Hospice & Palliative Care",
    shortTitle: "Hospice & Palliative Care",
    href: "/hospice-palliative-care",
    theme: "gold",
    description: "Comfort-focused veterinary guidance for pets living with advanced or life-limiting illness.",
    homeImage: "/images/home/care-stage/hospice-cat.webp",
    icon: "/icons/vetifaction/hospice-hands-heart.png",
  },
  {
    slug: "in-home-pet-euthanasia",
    title: "In-Home Euthanasia",
    shortTitle: "In-Home Euthanasia",
    href: "/in-home-pet-euthanasia",
    theme: "deep",
    description: "Compassionate end-of-life care provided in familiar surroundings when appropriate.",
    homeImage: "/images/home/care-stage/euthanasia-comfort-dog.webp",
    icon: "/icons/vetifaction/euthanasia-leaf.png",
  },
  {
    slug: "cremation-aftercare",
    title: "Cremation & Aftercare",
    shortTitle: "Cremation & Aftercare",
    href: "/cremation-aftercare",
    theme: "tangerine",
    description: "Thoughtful coordination of cremation and aftercare options following a pet's passing.",
    homeImage: "/images/home/care-stage/aftercare-urn-lily.webp",
    icon: "/icons/vetifaction/cremation-paw.png",
  },
] as const;

/**
 * Home-page service card order only (desktop grid and mobile slider).
 * Keep the four requested priorities first; current and future other services
 * follow in their existing catalog order. Other service listings are unchanged.
 */
const homepagePrioritySlugs: ReadonlyArray<(typeof services)[number]["slug"]> = [
  "in-home-pet-euthanasia",
  "cremation-aftercare",
  "hospice-palliative-care",
  "senior-geriatric-care",
];

export const homepageServices = [
  ...homepagePrioritySlugs.map((slug) => {
    const service = services.find((item) => item.slug === slug);
    if (!service) throw new Error(`Missing prioritized homepage service: ${slug}`);
    return service;
  }),
  ...services.filter((service) => !homepagePrioritySlugs.includes(service.slug)),
];
