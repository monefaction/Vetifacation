export const petTypes = ["dog", "cat", "other"] as const;
export type PetType = (typeof petTypes)[number];

export const preferredTimeWindows = [
  "8:00 AM – 11:00 AM",
  "11:00 AM – 2:00 PM",
  "2:00 PM – 5:00 PM",
  "Flexible",
] as const;
export type PreferredTimeWindow = (typeof preferredTimeWindows)[number];

export type VisitRequestValues = {
  name: string;
  phone: string;
  email: string;
  petName: string;
  petType: PetType;
  service: string;
  city: string;
  preferredDate: string;
  preferredTime: PreferredTimeWindow;
  message: string;
  smsConsent: boolean;
};

export type VisitRequestApiResponse = {
  ok: boolean;
  reference?: string;
  message: string;
  confirmations?: {
    email: boolean;
    sms: boolean;
  };
};
