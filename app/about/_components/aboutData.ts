import { doctor } from "@/data/doctor";

export type AboutTeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  focus?: string[];
  verified: boolean;
  image?: string;
  theme: string;
};

export const aboutTeamMembers: AboutTeamMember[] = [
  {
    id: "obaid",
    name: "Dr. Obaid Ullah",
    role: "Veterinarian",
    bio: "Dr. Obaid Ullah brings more than a decade of experience in emergency and critical care medicine. His background includes extensive experience with advanced and medically complex patients as well as senior and chronically ill pets. That clinical experience shapes Vetifaction's approach to careful assessment, clear communication, individualized recommendations, and thoughtful veterinary guidance.",
    focus: ["Complex Patients", "Senior Care", "Chronic Illness", "Comfort-Focused Care"],
    verified: true,
    image: doctor.image,
    theme: "bg-vet-deepTeal text-white",
  },
  {
    id: "sarah",
    name: "Sarah Ahmed",
    role: "Team profile — details coming soon",
    bio: "This team profile is a visual placeholder. Verified role and biography can be added when the final team information is supplied.",
    verified: false,
    image: "/images/about/team-founder/team-sarah.webp",
    theme: "bg-vet-sky text-vet-deepTeal",
  },
  {
    id: "michael",
    name: "Michael Tan",
    role: "Team profile — details coming soon",
    bio: "This team profile is a visual placeholder. Verified role and biography can be added when the final team information is supplied.",
    verified: false,
    image: "/images/about/team-founder/team-michael.webp",
    theme: "bg-vet-sage text-vet-deepTeal",
  },
  {
    id: "emily",
    name: "Emily Carter",
    role: "Team profile — details coming soon",
    bio: "This team profile is a visual placeholder. Verified role and biography can be added when the final team information is supplied.",
    verified: false,
    image: "/images/about/team-founder/team-emily.webp",
    theme: "bg-vet-gold text-vet-deepTeal",
  },
  {
    id: "james",
    name: "James Wilson",
    role: "Team profile — details coming soon",
    bio: "This team profile is a visual placeholder. Verified role and biography can be added when the final team information is supplied.",
    verified: false,
    image: "/images/about/team-founder/team-james.webp",
    theme: "bg-vet-aqua text-vet-deepTeal",
  },
];

export const principles = [
  { number: "01", title: "Listen Before You Decide.", copy: "Families live with their pets every day. What they notice matters." },
  { number: "02", title: "Look Beyond the Symptom.", copy: "Health can involve age, medical history, medications, mobility, appetite, behavior, comfort, routine, and environment. One observation rarely tells the whole story." },
  { number: "03", title: "Make Medicine Understandable.", copy: "Families deserve to understand what the veterinarian is seeing and why a recommendation may matter." },
  { number: "04", title: "Treat the Individual.", copy: "A plan should reflect the patient in front of us. Not a generic template." },
  { number: "05", title: "Respect the Difficult Decisions.", copy: "Some veterinary decisions are medically complex. Others are emotionally difficult. Many are both. Those conversations deserve time, clarity, compassion, and respect." },
];

export const homeContextItems = [
  { key: "MOVE", question: "How does your pet rise, walk, turn, use stairs, or navigate familiar flooring?" },
  { key: "REST", question: "Where does your pet choose to settle? Do they appear comfortable? Has their resting routine changed?" },
  { key: "EAT", question: "Has appetite changed? What does mealtime look like now?" },
  { key: "CONNECT", question: "Is your pet still interacting with the family and surroundings in familiar ways?" },
  { key: "LIVE", question: "Can your pet continue doing the everyday things that have traditionally mattered to them?" },
];
