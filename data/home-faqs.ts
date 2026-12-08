export type HomeFaqCategory =
  | "General"
  | "Services"
  | "Pricing"
  | "Senior & Comfort"
  | "Appointments";

export type HomeFaq = {
  id: string;
  question: string;
  answer: string;
  category: HomeFaqCategory;
};

export const homeFaqs: HomeFaq[] = [
  {
    id: "what-is-mobile-vet-care",
    category: "General",
    question: "What is mobile in-home veterinary care?",
    answer:
      "Mobile in-home veterinary care means a veterinarian comes directly to your home instead of requiring you to travel to a traditional clinic. Vetifaction provides personalized veterinary visits in a familiar environment, making care more convenient and comfortable for pets and their families.",
  },
  {
    id: "service-areas",
    category: "General",
    question: "What areas does Vetifaction serve?",
    answer:
      "Vetifaction provides mobile in-home veterinary services in Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, Fulshear, and surrounding areas. If you are unsure whether your location is within our service area, contact Vetifaction to confirm availability.",
  },
  {
    id: "services-at-home",
    category: "Services",
    question: "What veterinary services can be provided at home?",
    answer:
      "Vetifaction offers in-home wellness exams, sick and medical visits, senior pet care, quality-of-life support, hospice care, and compassionate end-of-life care. Available services may depend on your pet’s condition and the type of appointment needed.",
  },
  {
    id: "visit-cost",
    category: "Pricing",
    question: "How much does an in-home veterinary visit cost?",
    answer:
      "Pricing depends on the visit and any selected services. Contact Vetifaction to confirm current charges and options before booking your appointment.",
  },
  {
    id: "dogs-and-cats",
    category: "General",
    question: "Does Vetifaction provide mobile veterinary care for both dogs and cats?",
    answer:
      "Yes. Vetifaction provides in-home veterinary care for dogs and cats. Each visit is tailored to your pet’s health needs, age, temperament, medical history, and home environment.",
  },
  {
    id: "multiple-pets",
    category: "Appointments",
    question: "Can more than one pet be seen during the same home visit?",
    answer:
      "Yes. Additional pets in the same household can often be examined during the same appointment. Let Vetifaction know how many pets need care when booking so appropriate time can be reserved for the visit.",
  },
  {
    id: "anxious-pets",
    category: "General",
    question: "Is in-home veterinary care helpful for anxious pets?",
    answer:
      "Home veterinary visits can be especially helpful for pets that become stressed by car rides, unfamiliar environments, waiting rooms, or traditional veterinary clinics. Being examined in familiar surroundings may create a calmer and more comfortable experience.",
  },
  {
    id: "senior-pets",
    category: "Senior & Comfort",
    question: "Is mobile veterinary care suitable for senior pets?",
    answer:
      "Yes. In-home veterinary care can be particularly convenient for senior pets, pets with mobility challenges, and families who want to reduce unnecessary travel. Vetifaction can evaluate your senior pet in the comfort of home and discuss ongoing care needs.",
  },
  {
    id: "quality-of-life",
    category: "Senior & Comfort",
    question: "Does Vetifaction provide senior pet and quality-of-life care at home?",
    answer:
      "Yes. Vetifaction provides compassionate support for senior pets, including health assessments, comfort-focused care, quality-of-life discussions, hospice support, and guidance for families navigating changes in their pet’s health.",
  },
  {
    id: "end-of-life",
    category: "Senior & Comfort",
    question: "Do you provide in-home end-of-life care?",
    answer:
      "Vetifaction provides compassionate end-of-life and quality-of-life support in the privacy and familiarity of your home. The veterinarian can discuss your pet’s condition, comfort, available options, and what to expect so your family can make an informed decision.",
  },
  {
    id: "payment-methods",
    category: "Pricing",
    question: "What payment methods does Vetifaction accept?",
    answer:
      "Eligible appointments may be paid using credit and debit cards, HSA/FSA cards where applicable, Apple Pay, Google Pay, cash, CareCredit, and Scratchpay. Availability may vary depending on the service or payment provider.",
  },
  {
    id: "how-to-book",
    category: "Appointments",
    question: "How do I book an in-home veterinary appointment with Vetifaction?",
    answer:
      "You can request an appointment through the Book an Appointment button or complete the inquiry form on the website. Provide your location, preferred appointment time, pet information, and reason for the visit so the appropriate appointment can be arranged.",
  },
  {
    id: "prepare-for-visit",
    category: "Appointments",
    question: "What should I prepare before an in-home veterinary appointment?",
    answer:
      "Have your pet’s current medications, recent medical records, vaccination history, and relevant health information available when possible. It is also helpful to have your pet in a quiet and comfortable area where the veterinarian can safely perform the examination.",
  },
  {
    id: "unsure-service",
    category: "Appointments",
    question: "Can I contact Vetifaction before booking if I am unsure which service my pet needs?",
    answer:
      "Yes. If you are unsure which appointment type is appropriate, contact Vetifaction and briefly describe your pet’s symptoms or care needs. The team can help determine the most appropriate next step.",
  },
  {
    id: "why-vetifaction",
    category: "General",
    question: "Why choose Vetifaction for mobile veterinary care?",
    answer:
      "Vetifaction brings professional veterinary care directly to your home, combining convenience with personalized attention for pets and their families. The goal is to provide thoughtful veterinary care in a familiar environment while reducing unnecessary travel and clinic-related stress.",
  },
  {
    id: "home-vs-clinic",
    category: "General",
    question: "How is an in-home veterinary visit different from a traditional clinic visit?",
    answer:
      "With an in-home visit, the veterinarian comes to your pet’s familiar environment. This can reduce transportation-related stress and allows the veterinarian to spend focused time discussing your pet’s health, lifestyle, medications, and care needs with you.",
  },
  {
    id: "appointment-length",
    category: "Appointments",
    question: "How long does an in-home veterinary appointment take?",
    answer:
      "Appointment length depends on the type of visit, your pet’s condition, and whether multiple pets are being seen. Vetifaction schedules visits with enough time to evaluate your pet and discuss recommendations without the rushed feeling that can occur in busy clinical settings.",
  },
  {
    id: "richmond-sugar-land",
    category: "General",
    question: "Can Vetifaction visit my home in Richmond or Sugar Land?",
    answer:
      "Yes. Vetifaction provides mobile veterinary care in Richmond and Sugar Land, along with several surrounding communities. Appointment availability may vary by location and schedule.",
  },
  {
    id: "mobile-vet-near-me",
    category: "General",
    question: "How can I find a mobile veterinarian near me?",
    answer:
      "If you live in Vetifaction’s service area, you can request an in-home veterinary visit directly through the website. Vetifaction serves communities including Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, and Fulshear.",
  },
];
