import { redirect } from "next/navigation";
import { bookingConfig } from "@/config/booking";

export default function BookAppointmentPage() {
  redirect(bookingConfig.url);
}
