// Only the approved Digitail booking URL is permitted in public appointment links.
// Do not allow a stale NEXT_PUBLIC_BOOKING_URL build-time override to change it.
export const bookingConfig = {
  url: "https://vet.digitail.io/clinics/vetifaction",
} as const;
