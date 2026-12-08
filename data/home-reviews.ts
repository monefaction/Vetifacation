/**
 * DEMO / PLACEHOLDER REVIEWS ONLY.
 * Replace these entries with verified client reviews before production launch.
 */
export type HomeReview = {
  id: string;
  quote: string;
  name: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  image: string;
  placeholder: boolean;
  service: string;
  petLabel: string;
  accent: "aqua" | "gold" | "sage";
};

export const homeReviews: HomeReview[] = [
  {
    id: "sample-jessica",
    quote: "The visit felt calm, personal, and beautifully paced. Our dog stayed relaxed at home, and we never felt rushed while discussing next steps.",
    name: "Jessica R.",
    location: "Sugar Land",
    rating: 5,
    image: "/images/home/care-stage/wellness-dog.webp",
    placeholder: true,
    service: "In-home wellness visit",
    petLabel: "Dog parent",
    accent: "aqua",
  },
  {
    id: "sample-michael",
    quote: "Our cat usually hides before appointments, but an at-home visit changed everything. The care felt gentle, clear, and much easier for the whole family.",
    name: "Michael T.",
    location: "Katy",
    rating: 5,
    image: "/images/home/care-stage/sick-pet-cat.webp",
    placeholder: true,
    service: "Sick pet medical care",
    petLabel: "Cat parent",
    accent: "gold",
  },
  {
    id: "sample-amanda",
    quote: "Compassionate, professional, and focused on comfort from start to finish. Having care at home gave us meaningful time to ask questions and plan confidently.",
    name: "Amanda L.",
    location: "Richmond",
    rating: 5,
    image: "/images/home/care-stage/senior-dog.webp",
    placeholder: true,
    service: "Senior & geriatric support",
    petLabel: "Senior pet parent",
    accent: "sage",
  },
];
