/** Editorial content for Vetifaction's published Greater Houston city landing pages.
 * City names are geographic service-area references, not business office addresses.
 * Always confirm individual address coverage and appointment options with Vetifaction.
 */
export type CityPage = {
  city: string;
  slug: string;
  countyContext: string;
  tagline: string;
  introduction: string;
  localContext: string;
  visitPlanning: string;
  careFocus: string;
  serviceHighlights: { title: string; detail: string; href: string }[];
  faqs: { question: string; answer: string }[];
};

export const cityPages: CityPage[] = [
  {
    city: "Richmond",
    slug: "mobile-vet-richmond-tx",
    countyContext: "Fort Bend County",
    tagline:
      "Veterinary visits that fit life around Richmond's neighborhoods and the Brazos River corridor.",
    introduction:
      "In Richmond, family routines can involve school pickups, work commutes and caring for pets at different life stages. Vetifaction offers in-home veterinary appointments so dogs and cats can be assessed where their usual routines happen, without a waiting-room trip.",
    localContext:
      "Whether you live near historic downtown Richmond or in a newer residential community in the Richmond area, the first step is sharing your specific address. Richmond mailing addresses can cover a wide area; we confirm travel coverage and appointment options before a visit is arranged.",
    visitPlanning:
      "Before a Richmond appointment, gather medication names, prior records and a short timeline of symptoms. A quiet, well-lit space and a place where your pet feels secure help the veterinarian carry out the examination.",
    careFocus:
      "Richmond households with puppies, kittens, adult companions or older pets can ask about preventive plans, an assessment of new symptoms and changes in mobility or comfort. Some conditions still require a hospital or emergency facility.",
    serviceHighlights: [
      {
        title: "Preventive wellness at home",
        detail:
          "Discuss exams, appropriate vaccinations and parasite prevention without an extra drive.",
        href: "/wellness-preventive-care",
      },
      {
        title: "When a pet seems unwell",
        detail:
          "Get an assessment of appetite, skin, digestive or behavior changes and discuss next steps.",
        href: "/sick-pet-medical-care",
      },
      {
        title: "Comfort for aging pets",
        detail:
          "Review mobility, chronic disease concerns and quality-of-life changes in a familiar setting.",
        href: "/senior-geriatric-care",
      },
    ],
    faqs: [
      {
        question: "Do you visit every Richmond ZIP code?",
        answer:
          "Not automatically. Share your full Richmond-area address when you contact us so travel coverage and appointment availability can be confirmed.",
      },
      {
        question: "Can you review my pet's existing treatment plan?",
        answer:
          "Bring previous veterinary records and a medication list. The veterinarian can discuss appropriate ongoing care and whether follow-up diagnostics or a clinic visit may be necessary.",
      },
      {
        question: "What if my pet needs emergency care in Richmond?",
        answer:
          "Vetifaction is not an emergency hospital. For breathing difficulty, collapse, severe bleeding or another immediate emergency, contact a nearby emergency veterinary hospital right away.",
      },
    ],
  },
  {
    city: "Sugar Land",
    slug: "mobile-vet-sugar-land-tx",
    countyContext: "Fort Bend County",
    tagline: "A calmer care option for busy Sugar Land pet households.",
    introduction:
      "Between school, work and errands around Sugar Land, fitting in a veterinary clinic visit can be difficult. Vetifaction brings a range of planned veterinary services into your home, making it easier to discuss everyday health and longer-term concerns without transporting your pet.",
    localContext:
      "From established communities such as First Colony to the Telfair area, Sugar Land has different residential layouts and travel needs. Please confirm coverage using your precise address; a Sugar Land postal designation alone does not guarantee an appointment.",
    visitPlanning:
      "For a Sugar Land visit, keep vaccination records, test results and diet or supplement details nearby. If your cat tends to hide, plan a quiet room ahead of time; if your dog is energetic, have a comfortable way to keep them nearby for the exam.",
    careFocus:
      "A home setting may be especially helpful for cats stressed by carriers and dogs that find clinic environments overwhelming. The veterinarian determines which examination, treatment or testing options are clinically appropriate for the appointment.",
    serviceHighlights: [
      {
        title: "Wellness & routine prevention",
        detail:
          "Build a practical plan for life-stage exams, vaccines and preventive needs.",
        href: "/wellness-preventive-care",
      },
      {
        title: "Diagnostic conversations",
        detail:
          "Discuss whether sampling or additional testing is useful and which tests require a facility.",
        href: "/in-home-diagnostics",
      },
      {
        title: "Supportive chronic-condition care",
        detail:
          "Consider how senior-care check-ins may fit a pet's ongoing needs.",
        href: "/senior-geriatric-care",
      },
    ],
    faqs: [
      {
        question: "Can I request an appointment in First Colony or Telfair?",
        answer:
          "You can submit your address for a coverage check. Specific dates, travel limits and service availability are confirmed when arranging the appointment.",
      },
      {
        question: "Are in-home diagnostic tests available in Sugar Land?",
        answer:
          "Some diagnostic services may be suitable for a home visit, depending on the pet and clinical circumstances. Contact Vetifaction to discuss the concern and appropriate next steps.",
      },
      {
        question: "Can an at-home veterinarian replace emergency treatment?",
        answer:
          "No. Urgent, life-threatening conditions require immediate evaluation at an emergency veterinary facility rather than waiting for a scheduled home visit.",
      },
    ],
  },
  {
    city: "Missouri City",
    slug: "mobile-vet-missouri-city-tx",
    countyContext: "Fort Bend and Harris counties",
    tagline:
      "Thoughtful mobile veterinary care for Missouri City dogs and cats.",
    introduction:
      "Missouri City pet families care for animals of all ages, from new companions to pets needing support with longstanding conditions. Vetifaction offers scheduled visits at home to help make health conversations feel less rushed and keep the pet in a familiar environment.",
    localContext:
      "Missouri City extends across parts of Fort Bend and Harris counties. Neighborhoods near Quail Valley and the broader Sienna area have different access patterns, so confirm your exact location with Vetifaction rather than assuming that city boundaries define travel coverage.",
    visitPlanning:
      "If the visit concerns itching, appetite, energy or mobility, note when symptoms began and whether they are changing. Having photos or videos of intermittent symptoms ready can help explain what you are seeing between visits.",
    careFocus:
      "Home-based appointments can support regular wellness discussions, evaluation of stable medical concerns and compassionate planning for older pets. If an exam indicates a need for imaging, hospitalization or emergency monitoring, referral to a facility may be recommended.",
    serviceHighlights: [
      {
        title: "Sick-pet assessment",
        detail:
          "Talk through changes in energy, digestion, skin or comfort with a veterinarian.",
        href: "/sick-pet-medical-care",
      },
      {
        title: "Preventive visits",
        detail:
          "Discuss health exams and prevention based on your pet's age and history.",
        href: "/wellness-preventive-care",
      },
      {
        title: "Hospice and quality-of-life guidance",
        detail:
          "Explore comfort-focused options and decision-making for advanced illness.",
        href: "/hospice-palliative-care",
      },
    ],
    faqs: [
      {
        question: "Does Vetifaction cover the Sienna area?",
        answer:
          "Coverage can depend on the specific address and scheduling. Send the address through the booking or contact process to confirm eligibility.",
      },
      {
        question:
          "How should I prepare for a home appointment with a nervous pet?",
        answer:
          "Choose a quiet room, limit distractions and have your pet's records available. Let the team know about anxiety or handling challenges in advance.",
      },
      {
        question: "What if my pet suddenly worsens before the scheduled visit?",
        answer:
          "Do not wait if your pet shows emergency signs such as severe breathing trouble, collapse or uncontrolled bleeding. Seek an emergency veterinary facility immediately.",
      },
    ],
  },
  {
    city: "Katy",
    slug: "mobile-vet-katy-tx",
    countyContext: "western Greater Houston",
    tagline:
      "Home veterinary appointments for the Katy area, with care built around your pet's day.",
    introduction:
      "Katy-area households often balance long commutes and full calendars. For pets who dislike car rides or become anxious in unfamiliar places, a scheduled in-home veterinary visit can provide a different way to approach routine care and non-emergency medical concerns.",
    localContext:
      "The greater Katy area includes neighborhoods in and around the city as well as large residential communities such as Cinco Ranch. Because the region crosses municipal and county lines, we ask for the exact address to check whether the visit is within Vetifaction's current travel area.",
    visitPlanning:
      "For a Katy visit, plan where the exam will take place and have recent records and medication information ready. If you have several pets, identify which pet is booked and note any issues that require a separate consultation.",
    careFocus:
      "Pet families can discuss preventive services, symptoms needing a non-emergency assessment and ongoing quality-of-life questions. The need for in-clinic diagnostics or urgent care is decided based on the animal's condition, not just convenience.",
    serviceHighlights: [
      {
        title: "Wellness across life stages",
        detail:
          "Review routine screening, vaccination needs and everyday preventive care.",
        href: "/wellness-preventive-care",
      },
      {
        title: "In-home medical evaluation",
        detail:
          "Discuss non-emergency symptoms and possible treatment or referral options.",
        href: "/sick-pet-medical-care",
      },
      {
        title: "Support for older companions",
        detail:
          "Work through mobility changes, daily comfort and chronic-care priorities.",
        href: "/senior-geriatric-care",
      },
    ],
    faqs: [
      {
        question: "Is Cinco Ranch included in your Katy service area?",
        answer:
          "Please share your street address before booking. Travel and availability must be confirmed for each appointment location.",
      },
      {
        question: "Can multiple pets be seen at one Katy visit?",
        answer:
          "Tell Vetifaction the number of pets and the type of care each needs. The team can confirm whether appointments can be coordinated and what booking is required.",
      },
      {
        question: "Does Vetifaction offer 24-hour emergency visits in Katy?",
        answer:
          "No 24-hour emergency service is offered through these scheduled home appointments. A veterinary emergency hospital is the correct destination for immediate, serious symptoms.",
      },
    ],
  },
  {
    city: "Rosenberg",
    slug: "mobile-vet-rosenberg-tx",
    countyContext: "Fort Bend County",
    tagline:
      "Care at home for Rosenberg companions, from routine checkups to later-life support.",
    introduction:
      "Rosenberg has a mix of long-established neighborhoods and growing residential areas. Vetifaction offers an at-home veterinary option for owners looking for attentive, planned visits without taking a dog or cat to a busy clinic setting.",
    localContext:
      "From the historic downtown Rosenberg area to communities closer to Richmond and the surrounding Fort Bend corridor, appointment travel time varies. Contact us with your address so we can verify current coverage before arranging care.",
    visitPlanning:
      "Have details about your pet's food, activity and recent changes ready before the veterinarian arrives. For ongoing conditions, gather prescriptions and recent laboratory results if available, especially when seeking a second discussion about comfort or treatment goals.",
    careFocus:
      "Rosenberg owners can explore preventive appointments, medical checks for stable symptoms and planning for older pets. When a pet needs emergency stabilization or equipment that cannot be brought to the home, a veterinary hospital is more appropriate.",
    serviceHighlights: [
      {
        title: "At-home preventive exams",
        detail:
          "Review regular health checks, vaccination planning and parasite prevention.",
        href: "/wellness-preventive-care",
      },
      {
        title: "Senior wellness discussions",
        detail:
          "Address movement, appetite and changing care needs in aging pets.",
        href: "/senior-geriatric-care",
      },
      {
        title: "End-of-life care options",
        detail:
          "Learn about compassionate at-home quality-of-life discussions when appropriate.",
        href: "/in-home-pet-euthanasia",
      },
    ],
    faqs: [
      {
        question: "Can I request a visit near downtown Rosenberg?",
        answer:
          "Yes, you can request a coverage check for your location. The team will confirm whether the address and requested services can be accommodated.",
      },
      {
        question:
          "Can a home visit help with an aging pet's changing appetite?",
        answer:
          "A veterinarian can assess changes and discuss whether tests, treatment or an in-clinic evaluation may be needed. Significant or sudden symptoms should be triaged promptly.",
      },
      {
        question: "Can Vetifaction provide hospital-level care at home?",
        answer:
          "No. In-home care has limitations. Hospitalization, advanced imaging, intensive monitoring and emergencies require an appropriate veterinary facility.",
      },
    ],
  },
  {
    city: "Fulshear",
    slug: "mobile-vet-fulshear-tx",
    countyContext: "western Fort Bend County",
    tagline:
      "A home-based veterinary option for Fulshear's growing pet-owning community.",
    introduction:
      "As Fulshear grows, pet households may find themselves a substantial drive from their usual veterinary clinic. Vetifaction provides scheduled mobile appointments for appropriate veterinary concerns, with the visit organized around your pet's familiar surroundings.",
    localContext:
      "Fulshear includes newer residential communities and more spread-out properties, including areas around Cross Creek Ranch. A Fulshear mailing address does not by itself establish travel eligibility. Confirm your address and the type of care needed before booking.",
    visitPlanning:
      "Share your address, gate or entry instructions and any handling needs when scheduling. Having records available is helpful, especially if your family has moved to the area and your pet was previously seen elsewhere.",
    careFocus:
      "Newly relocated families may need to establish wellness routines, while older pets may benefit from reassessing day-to-day comfort. A mobile consultation can guide appropriate care, but not every examination or procedure can safely take place at home.",
    serviceHighlights: [
      {
        title: "Getting established with preventive care",
        detail:
          "Discuss wellness histories and recommended next steps for dogs or cats.",
        href: "/wellness-preventive-care",
      },
      {
        title: "Support for non-emergency illness",
        detail:
          "Review symptoms and whether an at-home assessment is appropriate.",
        href: "/sick-pet-medical-care",
      },
      {
        title: "Comfort-focused consultations",
        detail:
          "Talk through supportive care for pets living with advanced conditions.",
        href: "/hospice-palliative-care",
      },
    ],
    faqs: [
      {
        question: "Do you travel to Cross Creek Ranch?",
        answer:
          "Request a coverage check with your full address; eligibility depends on travel limits and appointment availability.",
      },
      {
        question:
          "We recently moved to Fulshear. What records should we provide?",
        answer:
          "Prior wellness notes, vaccine history, prescriptions and relevant lab results are useful, where available.",
      },
      {
        question: "Will you come for a pet emergency?",
        answer:
          "These are scheduled, non-emergency appointments. Serious or rapidly worsening symptoms require immediate attention at an emergency veterinary hospital.",
      },
    ],
  },
  {
    city: "Stafford",
    slug: "mobile-vet-stafford-tx",
    countyContext: "southwest Greater Houston",
    tagline:
      "Convenient planned veterinary care in Stafford, without the clinic commute.",
    introduction:
      "Stafford is closely connected to Sugar Land and southwest Houston, with homes and businesses near major commuter routes. Vetifaction helps local pet owners explore scheduled in-home veterinary care as an alternative for suitable routine and non-emergency needs.",
    localContext:
      "Stafford's compact footprint and proximity to neighboring municipalities can make city labels confusing. Whether you live near the Southwest Freeway corridor or a residential street closer to Sugar Land, send your specific address to check service-area eligibility.",
    visitPlanning:
      "Choose a comfortable room away from interruptions, bring your pet's medical notes and tell the team if stairs, gates or other access details could affect the visit. Please explain any symptoms that might need urgent triage before booking.",
    careFocus:
      "At-home consultations may be helpful for preventive care, stable symptoms and senior pet follow-up. Vetifaction can help determine whether your pet's needs are appropriate for a mobile visit or better managed at a clinic.",
    serviceHighlights: [
      {
        title: "Everyday wellness planning",
        detail:
          "Discuss exams and preventive care that fit your animal's age and lifestyle.",
        href: "/wellness-preventive-care",
      },
      {
        title: "Diagnostic decision-making",
        detail:
          "Ask about suitable testing, sample collection and referrals where needed.",
        href: "/in-home-diagnostics",
      },
      {
        title: "Geriatric pet support",
        detail: "Talk about activity, chronic conditions and comfort at home.",
        href: "/senior-geriatric-care",
      },
    ],
    faqs: [
      {
        question: "Is my Stafford apartment or house eligible for a visit?",
        answer:
          "Send the full address and any important entry instructions. Coverage and appointment availability need to be confirmed individually.",
      },
      {
        question: "Do I need a clinic's referral to request a visit?",
        answer:
          "You can contact Vetifaction directly about an appointment. Existing veterinary records are helpful when discussing an ongoing condition.",
      },
      {
        question: "Can my pet get surgery or intensive care at home?",
        answer:
          "Home appointments do not replace a veterinary hospital for surgery, intensive monitoring or emergencies. The veterinarian can discuss referral needs.",
      },
    ],
  },
  {
    city: "Cypress",
    slug: "mobile-vet-cypress-tx",
    countyContext: "northwest Harris County",
    tagline:
      "In-home veterinary visits for Cypress-area pets and their people.",
    introduction:
      "Cypress stretches across a large part of northwest Greater Houston, where daily schedules and long drives can complicate routine pet care. Vetifaction offers a home-based option for selected planned services, bringing veterinary conversations into the environment your pet knows best.",
    localContext:
      "The Cypress area includes communities around Cypress Creek and the US-290 corridor. Since the area is geographically broad and some addresses lie far from other service cities, coverage must be confirmed before any appointment is promised.",
    visitPlanning:
      "Let the team know your pet's current concerns and exact location early in the booking process. For anxious animals, prepare a low-stress area; for chronic conditions, keep prescriptions, weights and past test results accessible.",
    careFocus:
      "Cypress pet families may seek wellness consultations, assessment of stable medical concerns or senior care planning. Not all tests, treatments or urgent conditions can be safely handled away from a veterinary facility.",
    serviceHighlights: [
      {
        title: "Dog and cat preventive care",
        detail: "Review routine exams and individual prevention questions.",
        href: "/wellness-preventive-care",
      },
      {
        title: "Sick-pet checkups",
        detail:
          "Talk with the team about non-emergency symptoms before arranging a suitable visit.",
        href: "/sick-pet-medical-care",
      },
      {
        title: "Palliative support",
        detail:
          "Consider at-home guidance for pets with complex comfort needs.",
        href: "/hospice-palliative-care",
      },
    ],
    faqs: [
      {
        question: "Are all Cypress neighborhoods within range?",
        answer:
          "No blanket coverage is guaranteed. Please provide a complete address so Vetifaction can verify travel and scheduling options.",
      },
      {
        question:
          "Can a mobile veterinarian assess a cat that dislikes travel?",
        answer:
          "An at-home visit may reduce transport stress for some cats. The suitability of examination or treatment still depends on the cat's condition and safety needs.",
      },
      {
        question:
          "What if a Cypress pet needs urgent imaging or hospitalization?",
        answer:
          "Advanced imaging, intensive care and emergencies require an appropriately equipped veterinary facility. Seek emergency attention immediately for life-threatening symptoms.",
      },
    ],
  },
  {
    city: "Houston",
    slug: "mobile-vet-houston-tx",
    countyContext: "Greater Houston",
    tagline: "Veterinary care at your door in eligible Houston neighborhoods.",
    introduction:
      "Houston is large, and transporting a pet across busy roads can add stress to an already difficult day. Vetifaction offers planned in-home veterinary appointments for appropriate cases, helping pet owners speak with a veterinarian in the setting where their animals spend their time.",
    localContext:
      "Houston covers a wide range of neighborhoods, from established west-side residential areas to communities farther across the metro. Our mobile service does not imply coverage of every Houston address. Provide your street address to verify travel limits and available services.",
    visitPlanning:
      "When requesting a Houston visit, include the neighborhood or cross-streets alongside the full address, pet information and reason for the appointment. For buildings with controlled access, share entry instructions in advance.",
    careFocus:
      "A home visit may suit wellness discussions, selected non-urgent symptoms and conversations about senior or end-of-life comfort. Emergency and hospital-level services still require an appropriate veterinary facility, regardless of the neighborhood.",
    serviceHighlights: [
      {
        title: "Routine wellness without a waiting room",
        detail: "Discuss preventive exams and care planning for dogs and cats.",
        href: "/wellness-preventive-care",
      },
      {
        title: "Follow-up for older animals",
        detail: "Explore comfort and mobility planning in the home setting.",
        href: "/senior-geriatric-care",
      },
      {
        title: "Compassionate end-of-life guidance",
        detail: "Learn about support and care options for difficult decisions.",
        href: "/in-home-pet-euthanasia",
      },
    ],
    faqs: [
      {
        question: "Do you serve all of Houston?",
        answer:
          "No. Houston covers a very large area, so Vetifaction confirms eligibility by exact address and appointment availability.",
      },
      {
        question: "Can I book for a pet in a Houston apartment building?",
        answer:
          "Contact Vetifaction with the exact location, access instructions and care needs. The team can confirm whether a suitable home appointment is available.",
      },
      {
        question:
          "Does mobile care provide emergency treatment across Houston?",
        answer:
          "No. If your pet needs immediate help for collapse, severe injury, trouble breathing or uncontrolled bleeding, go directly to an emergency veterinary hospital.",
      },
    ],
  },
];

export const cityRoutePaths = cityPages.map((page) => `/${page.slug}`);

export function findCityPage(slug: string) {
  return cityPages.find((page) => page.slug === slug);
}
