import { contactConfig } from "@/config/contact";

export type HospiceFaqCategory =
  | "Hospice"
  | "Palliative Care"
  | "Quality of Life"
  | "HHHHHMM"
  | "Comfort"
  | "End-of-Life"
  | "Greater Houston";

export type HospiceFaqBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "ctas"; items: { label: string; href?: string }[] };

export type HospiceFaq = {
  id: string;
  number: string;
  question: string;
  category: HospiceFaqCategory;
  lead: string;
  blocks: HospiceFaqBlock[];
};

export const hospiceFaqCategories: HospiceFaqCategory[] = [
  "Hospice",
  "Palliative Care",
  "Quality of Life",
  "HHHHHMM",
  "Comfort",
  "End-of-Life",
  "Greater Houston",
];

export const hospiceFaqs: HospiceFaq[] =
[
  {
    "id": "hospice-faq-01",
    "number": "01",
    "question": "What is pet hospice and palliative care?",
    "category": "Hospice",
    "lead": "Pet hospice and palliative care focus on comfort, symptom support, quality of life, and family guidance for pets living with serious, progressive, chronic, or life-limiting illness.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Care may include quality-of-life monitoring, comfort planning, home-care guidance, veterinary reassessment, crisis planning, and discussion of end-of-life options when appropriate."
      }
    ]
  },
  {
    "id": "hospice-faq-02",
    "number": "02",
    "question": "Does pet hospice always mean euthanasia?",
    "category": "End-of-Life",
    "lead": "No. Hospice does not automatically mean euthanasia.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "End-of-life decisions should depend on the individual pet's medical condition, comfort, quality of life, veterinary assessment, available options, and the family's informed choice."
      }
    ]
  },
  {
    "id": "hospice-faq-03",
    "number": "03",
    "question": "What is the difference between hospice care and palliative care for pets?",
    "category": "Palliative Care",
    "lead": "Palliative care can begin earlier in a serious or chronic illness, while hospice generally focuses more specifically on the later or end-of-life stage.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Both approaches emphasize comfort and quality of life."
      },
      {
        "type": "paragraph",
        "text": "A pet receiving palliative care may still be undergoing disease-directed treatment, while hospice usually involves a stronger shift toward comfort, daily function, and planning for what may come next."
      }
    ]
  },
  {
    "id": "hospice-faq-04",
    "number": "04",
    "question": "Does hospice mean there is nothing more that can be done for my pet?",
    "category": "Hospice",
    "lead": "No. Hospice means the goals of care may be changing — not that care has stopped.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "There may still be meaningful ways to support:"
      },
      {
        "type": "bullets",
        "items": [
          "Comfort",
          "Pain control",
          "Appetite",
          "Hydration",
          "Mobility",
          "Rest",
          "Hygiene",
          "Anxiety",
          "Daily function",
          "Family understanding"
        ]
      },
      {
        "type": "paragraph",
        "text": "Sometimes the most valuable care is no longer about curing disease."
      },
      {
        "type": "paragraph",
        "text": "It is about helping the pet experience the time ahead as comfortably as possible."
      }
    ]
  },
  {
    "id": "hospice-faq-05",
    "number": "05",
    "question": "When should I consider hospice or palliative care for my pet?",
    "category": "Hospice",
    "lead": "Consider speaking with a veterinarian when your pet has a serious, progressive, chronic, or life-limiting illness and comfort or daily function is becoming a greater concern.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Other reasons to begin the conversation may include:"
      },
      {
        "type": "bullets",
        "items": [
          "Increasing weakness",
          "Reduced mobility",
          "Appetite changes",
          "Repeated medical setbacks",
          "Difficulty resting comfortably",
          "Increasing caregiver needs",
          "More difficult days",
          "A shift away from aggressive treatment goals"
        ]
      },
      {
        "type": "paragraph",
        "text": "You do not have to wait until your pet is actively dying to discuss comfort-focused care."
      }
    ]
  },
  {
    "id": "hospice-faq-06",
    "number": "06",
    "question": "Is hospice only for elderly pets?",
    "category": "Hospice",
    "lead": "No. Hospice and palliative care are based on the pet's medical condition and needs, not age alone.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Senior pets commonly need this type of support, but a younger animal living with a serious progressive or life-limiting disease may also benefit."
      },
      {
        "type": "paragraph",
        "text": "Age by itself does not determine whether hospice is appropriate."
      }
    ]
  },
  {
    "id": "hospice-faq-07",
    "number": "07",
    "question": "What does an in-home hospice consultation include?",
    "category": "Hospice",
    "lead": "An in-home hospice consultation helps evaluate your pet's current condition, comfort, daily function, and changing needs in the environment where they normally live.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Depending on the situation, the conversation may include:"
      },
      {
        "type": "bullets",
        "items": [
          "Current symptoms",
          "Medical history",
          "Pain or discomfort",
          "Appetite and hydration",
          "Mobility",
          "Breathing",
          "Rest",
          "Toileting and hygiene",
          "Quality of life",
          "Family goals",
          "Home-care challenges",
          "Crisis planning",
          "Follow-up needs"
        ]
      },
      {
        "type": "paragraph",
        "text": "Recommendations depend on the individual pet and veterinary assessment."
      }
    ]
  },
  {
    "id": "hospice-faq-08",
    "number": "08",
    "question": "Why can in-home hospice care be helpful?",
    "category": "Hospice",
    "lead": "In-home hospice care allows the veterinarian to see the pet in the environment where daily life actually happens.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The home may provide useful context about:"
      },
      {
        "type": "bullets",
        "items": [
          "How the pet moves",
          "Where they rest",
          "Access to food and water",
          "Stairs or slippery flooring",
          "Toileting access",
          "Interaction with family",
          "Comfortable sleeping areas"
        ]
      },
      {
        "type": "paragraph",
        "text": "It may also reduce unnecessary travel for a frail or medically fragile pet."
      }
    ]
  },
  {
    "id": "hospice-faq-09",
    "number": "09",
    "question": "What is a pet quality-of-life assessment?",
    "category": "Quality of Life",
    "lead": "A quality-of-life assessment is a structured way to evaluate how a pet is experiencing daily life, comfort, and changing medical needs.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "It may consider:"
      },
      {
        "type": "bullets",
        "items": [
          "Pain and comfort",
          "Appetite",
          "Hydration",
          "Hygiene",
          "Happiness or engagement",
          "Mobility",
          "Good days compared with difficult days"
        ]
      },
      {
        "type": "paragraph",
        "text": "It is a conversation tool."
      },
      {
        "type": "paragraph",
        "text": "It is not a stand-alone diagnosis or automatic end-of-life decision."
      }
    ]
  },
  {
    "id": "hospice-faq-10",
    "number": "10",
    "question": "What is the HHHHHMM quality-of-life scale?",
    "category": "HHHHHMM",
    "lead": "HHHHHMM is a framework that looks at seven areas of a pet's quality of life: Hurt, Hunger, Hydration, Hygiene, Happiness, Mobility, and More Good Days Than Bad.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The framework can help families organize what they are noticing and track changes over time."
      },
      {
        "type": "paragraph",
        "text": "Vetifaction may use it as part of a broader quality-of-life discussion."
      },
      {
        "type": "paragraph",
        "text": "A numerical score should always be interpreted alongside veterinary assessment and the pet's individual medical circumstances."
      }
    ]
  },
  {
    "id": "hospice-faq-11",
    "number": "11",
    "question": "What HHHHHMM score means my pet should be euthanized?",
    "category": "HHHHHMM",
    "lead": "No single HHHHHMM score should automatically determine whether euthanasia is appropriate.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "A total score cannot fully represent:"
      },
      {
        "type": "bullets",
        "items": [
          "Disease severity",
          "Breathing difficulty",
          "Uncontrolled pain",
          "Sudden deterioration",
          "Individual symptoms",
          "The pet's personality",
          "Trends over time"
        ]
      },
      {
        "type": "paragraph",
        "text": "The score should support a veterinary conversation, not replace one."
      }
    ]
  },
  {
    "id": "hospice-faq-12",
    "number": "12",
    "question": "What are “good days” and “bad days” in a quality-of-life assessment?",
    "category": "Quality of Life",
    "lead": "Good-day and difficult-day tracking helps families recognize patterns that can be hard to see when living with a pet's illness every day.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "A comfortable day might include meaningful rest, eating, interaction, mobility, or enjoyment."
      },
      {
        "type": "paragraph",
        "text": "A difficult day may involve more distress, weakness, pain, nausea, breathing difficulty, or inability to engage in normal activities."
      },
      {
        "type": "paragraph",
        "text": "One bad day does not automatically determine an end-of-life decision."
      },
      {
        "type": "paragraph",
        "text": "The overall pattern and severity of symptoms matter."
      }
    ]
  },
  {
    "id": "hospice-faq-13",
    "number": "13",
    "question": "Why should I track my pet's quality of life over time?",
    "category": "Quality of Life",
    "lead": "Tracking quality of life over time can make gradual changes easier to recognize and discuss with your veterinarian.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Families often adapt slowly to changes because they see their pet every day."
      },
      {
        "type": "paragraph",
        "text": "A written record of comfort, appetite, mobility, breathing, engagement, and good versus difficult days may reveal trends that are otherwise easy to miss."
      }
    ]
  },
  {
    "id": "hospice-faq-14",
    "number": "14",
    "question": "What can happen if hospice or comfort planning starts too late?",
    "category": "Comfort",
    "lead": "Starting comfort planning late may reduce the amount of time available to adjust care, understand options, and prepare for possible changes.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "In a progressive illness, delayed reassessment can sometimes mean:"
      },
      {
        "type": "bullets",
        "items": [
          "Pain or distress becomes harder to control",
          "Breathing becomes more difficult",
          "Eating or drinking declines",
          "Mobility becomes severely limited",
          "Hygiene becomes harder to maintain",
          "Sleep becomes disrupted",
          "Medical crises occur",
          "Families have less time to make thoughtful decisions"
        ]
      },
      {
        "type": "paragraph",
        "text": "This does **not** mean continuing care is wrong."
      },
      {
        "type": "paragraph",
        "text": "It means declining comfort deserves reassessment rather than waiting for a predetermined score or date."
      }
    ]
  },
  {
    "id": "hospice-faq-15",
    "number": "15",
    "question": "Should I wait until my pet stops eating before discussing end-of-life care?",
    "category": "End-of-Life",
    "lead": "No. Loss of appetite is only one part of quality of life and should not be used as the universal decision point.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "A veterinarian may also consider:"
      },
      {
        "type": "bullets",
        "items": [
          "Comfort",
          "Hydration",
          "Breathing",
          "Mobility",
          "Sleep",
          "Hygiene",
          "Engagement",
          "Disease progression",
          "Response to treatment",
          "Overall trend"
        ]
      },
      {
        "type": "paragraph",
        "text": "Some pets may have appetite changes while still maintaining meaningful comfort."
      },
      {
        "type": "paragraph",
        "text": "Others may have serious concerns even while continuing to eat."
      }
    ]
  },
  {
    "id": "hospice-faq-16",
    "number": "16",
    "question": "What if my pet still has good days?",
    "category": "Quality of Life",
    "lead": "Having good days can be meaningful, and one difficult day does not automatically mean your pet has poor quality of life.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The important questions are:"
      },
      {
        "type": "paragraph",
        "text": "How severe are the difficult days?"
      },
      {
        "type": "paragraph",
        "text": "Can comfort be restored?"
      },
      {
        "type": "paragraph",
        "text": "Are good days still occurring regularly?"
      },
      {
        "type": "paragraph",
        "text": "Is the overall pattern changing?"
      },
      {
        "type": "paragraph",
        "text": "These questions are best considered alongside veterinary assessment."
      }
    ]
  },
  {
    "id": "hospice-faq-17",
    "number": "17",
    "question": "Can my pet receive hospice care without choosing euthanasia?",
    "category": "End-of-Life",
    "lead": "Yes. Hospice care does not automatically mean euthanasia.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Depending on your pet's needs, the plan may involve continued comfort care, symptom management, quality-of-life monitoring, environmental changes, and repeated veterinary reassessment."
      },
      {
        "type": "paragraph",
        "text": "Euthanasia may become one option in some circumstances, but it should not be treated as the automatic outcome of entering hospice."
      }
    ]
  },
  {
    "id": "hospice-faq-18",
    "number": "18",
    "question": "Is euthanasia automatically recommended for an old, disabled, or terminally ill pet?",
    "category": "End-of-Life",
    "lead": "No. Age, disability, chronic illness, or a terminal diagnosis alone should not automatically determine euthanasia.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The decision should consider the individual pet's:"
      },
      {
        "type": "bullets",
        "items": [
          "Medical condition",
          "Comfort",
          "Quality of life",
          "Daily function",
          "Response to care",
          "Prognosis",
          "Available options"
        ]
      },
      {
        "type": "paragraph",
        "text": "and veterinary assessment."
      },
      {
        "type": "paragraph",
        "text": "Vetifaction's approach is to provide information and guidance without pressure."
      }
    ]
  },
  {
    "id": "hospice-faq-19",
    "number": "19",
    "question": "Can pain and symptoms always be managed at home?",
    "category": "Comfort",
    "lead": "No. Some symptoms may be manageable at home, while others may require additional diagnostics, clinic care, or hospital-level treatment.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Hospice does not mean that every medical problem should remain at home."
      },
      {
        "type": "paragraph",
        "text": "The veterinarian can help determine which concerns are appropriate for home management and which require another level of care."
      }
    ]
  },
  {
    "id": "hospice-faq-20",
    "number": "20",
    "question": "What symptoms should not wait for my next quality-of-life assessment?",
    "category": "Comfort",
    "lead": "Significant distress should receive veterinary attention regardless of the quality-of-life score.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Contact an appropriate veterinary provider promptly for concerns such as:"
      },
      {
        "type": "bullets",
        "items": [
          "Significant breathing difficulty",
          "Severe or uncontrolled pain",
          "Repeated collapse",
          "Severe distress or agitation",
          "Uncontrolled seizures",
          "Major bleeding",
          "Sudden dramatic deterioration",
          "New severe weakness or inability to stand"
        ]
      },
      {
        "type": "paragraph",
        "text": "Do not wait for a numerical score to decline before seeking help for serious symptoms."
      }
    ]
  },
  {
    "id": "hospice-faq-21",
    "number": "21",
    "question": "What is a hospice crisis plan?",
    "category": "Hospice",
    "lead": "A hospice crisis plan explains what the family should do if the pet's condition changes suddenly.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "It may help clarify:"
      },
      {
        "type": "bullets",
        "items": [
          "Which symptoms require a call",
          "Which symptoms need urgent care",
          "When emergency hospitalization may be necessary",
          "Who to contact",
          "What the family's goals are",
          "What end-of-life preferences should be considered"
        ]
      },
      {
        "type": "paragraph",
        "text": "Planning before a crisis can reduce uncertainty during an already stressful situation."
      }
    ]
  },
  {
    "id": "hospice-faq-22",
    "number": "22",
    "question": "How often should my pet's hospice plan be reassessed?",
    "category": "Hospice",
    "lead": "The hospice plan should be reassessed whenever your pet's condition, comfort, symptoms, or ability to function meaningfully changes.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "There is no single schedule that fits every pet."
      },
      {
        "type": "paragraph",
        "text": "Progressive illnesses may require increasingly frequent reassessment as needs change."
      }
    ]
  },
  {
    "id": "hospice-faq-23",
    "number": "23",
    "question": "Does caregiver stress matter in veterinary hospice care?",
    "category": "Hospice",
    "lead": "Yes. The family's ability to safely and realistically provide care is an important part of hospice planning.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Home care may involve medications, mobility assistance, toileting support, nighttime monitoring, feeding, cleaning, or frequent observation."
      },
      {
        "type": "paragraph",
        "text": "Discussing caregiver limitations is not a failure."
      },
      {
        "type": "paragraph",
        "text": "It helps the veterinary team create a plan that is more realistic for both the pet and family."
      }
    ]
  },
  {
    "id": "hospice-faq-24",
    "number": "24",
    "question": "Can I prepare for euthanasia even if I am not ready to choose it?",
    "category": "End-of-Life",
    "lead": "Yes. Learning about end-of-life options does not commit you to euthanasia.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Families may find it helpful to understand:"
      },
      {
        "type": "bullets",
        "items": [
          "What the process involves",
          "What signs may indicate worsening quality of life",
          "What an in-home visit may look like",
          "Who they would want present",
          "What aftercare options may exist"
        ]
      },
      {
        "type": "paragraph",
        "text": "Advance information can make future decisions less unfamiliar."
      },
      {
        "type": "ctas",
        "items": [
          {
            "label": "Learn About In-Home Pet Euthanasia",
            "href": "/in-home-pet-euthanasia"
          }
        ]
      }
    ]
  },
  {
    "id": "hospice-faq-25",
    "number": "25",
    "question": "What if my family disagrees about my pet's quality of life?",
    "category": "Quality of Life",
    "lead": "Disagreement is common because different family members may observe different behaviors or process anticipatory grief differently.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "A veterinary consultation can help shift the discussion toward shared observations:"
      },
      {
        "type": "bullets",
        "items": [
          "What has objectively changed?",
          "Which symptoms can still be controlled?",
          "What activities can the pet still enjoy?",
          "How is daily function changing?",
          "What is the overall trend?"
        ]
      },
      {
        "type": "paragraph",
        "text": "A structured assessment can support conversation without replacing veterinary judgment."
      }
    ]
  },
  {
    "id": "hospice-faq-26",
    "number": "26",
    "question": "Can Vetifaction provide hospice and palliative care at my home in Greater Houston?",
    "category": "Greater Houston",
    "lead": "Vetifaction provides mobile in-home veterinary care throughout its Greater Houston service area.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Current listed service communities include:"
      },
      {
        "type": "paragraph",
        "text": "Richmond, Sugar Land, Missouri City, Katy, Rosenberg, Stafford, Fulshear, and Houston."
      },
      {
        "type": "paragraph",
        "text": "Service availability and the appropriate type of visit depend on the individual situation and current scheduling."
      }
    ]
  },
  {
    "id": "hospice-faq-27",
    "number": "27",
    "question": "Does Vetifaction offer in-home pet hospice care in Richmond, TX?",
    "category": "Greater Houston",
    "lead": "Richmond is one of Vetifaction's primary service areas for mobile in-home veterinary care.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "If your pet is living with a serious or progressive illness, contact Vetifaction to discuss the situation, current service availability, and whether an in-home hospice or palliative-care consultation is appropriate."
      }
    ]
  },
  {
    "id": "hospice-faq-28",
    "number": "28",
    "question": "Does Vetifaction serve Sugar Land, Katy, and Missouri City for comfort-focused veterinary care?",
    "category": "Greater Houston",
    "lead": "Sugar Land, Katy, and Missouri City are included within Vetifaction's listed mobile veterinary service area.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Because Vetifaction is a service-area practice rather than a walk-in clinic, care is provided in clients' homes when the requested service and scheduling are appropriate."
      }
    ]
  },
  {
    "id": "hospice-faq-29",
    "number": "29",
    "question": "Is Vetifaction a 24-hour hospice or emergency veterinary service?",
    "category": "Greater Houston",
    "lead": "No. Vetifaction should not be presented as a 24-hour emergency hospital.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "If your pet has a potentially life-threatening emergency or needs hospital-level treatment, seek an appropriate emergency veterinary facility rather than waiting for a routine mobile appointment."
      }
    ]
  },
  {
    "id": "hospice-faq-30",
    "number": "30",
    "question": "How do I start hospice or palliative care with Vetifaction?",
    "category": "Hospice",
    "lead": "Start by contacting Vetifaction and describing your pet's diagnosis, current symptoms, recent changes, and your main concerns.",
    "blocks": [
      {
        "type": "paragraph",
        "text": "You do not need to decide in advance whether your pet needs hospice, palliative care, or euthanasia."
      },
      {
        "type": "paragraph",
        "text": "The first step can simply be:"
      },
      {
        "type": "quote",
        "text": "I need help understanding how my pet is doing."
      },
      {
        "type": "ctas",
        "items": [
          {
            "label": "Request a Hospice & Palliative Care Consultation",
            "href": "/contact"
          },
          {
            "label": "Complete the Quality-of-Life Assessment"
          },
          {
            "label": "Call Vetifaction",
            "href": contactConfig.phoneHref
          }
        ]
      }
    ]
  }
];

export const hospiceAeoQuickAnswers = [
  {
    "id": "what-is-pet-hospice-palliative-care",
    "question": "What is pet hospice and palliative care?",
    "answer": "Pet hospice and palliative care focus on comfort, symptom support, quality of life, and family guidance for pets living with serious, progressive, chronic, or life-limiting illness."
  },
  {
    "id": "does-hospice-mean-euthanasia",
    "question": "Does pet hospice always mean euthanasia?",
    "answer": "No. Hospice does not automatically mean euthanasia. End-of-life decisions should depend on the individual pet’s medical condition, comfort, quality of life, veterinary assessment, available options, and the family’s informed choice."
  },
  {
    "id": "quality-of-life-assessment-answer",
    "question": "What is a pet quality-of-life assessment?",
    "answer": "A pet quality-of-life assessment helps organize observations about comfort, eating, hydration, hygiene, happiness, mobility, and the balance of good and difficult days. It supports discussion with a veterinarian but should not independently determine euthanasia."
  }
] as const;
