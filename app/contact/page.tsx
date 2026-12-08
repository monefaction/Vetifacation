import type { Metadata } from "next";
import ContactHero from "./_components/ContactHero";
import ContactChannels from "./_components/ContactChannels";
import HelpfulDetails from "./_components/HelpfulDetails";
import OrangeContactStatement from "./_components/OrangeContactStatement";
import ExistingAppointment from "./_components/ExistingAppointment";
import ContactJourney from "./_components/ContactJourney";
import EmergencyBoundaryNotice from "./_components/EmergencyBoundaryNotice";
import ContactDetails from "./_components/ContactDetails";
import ContactFinalCTA from "./_components/ContactFinalCTA";

export const metadata: Metadata = {
  title: { absolute: "Contact Vetifaction | Mobile In-Home Veterinary Care" },
  description: "Contact Vetifaction for mobile in-home veterinary care across Greater Houston. Call, email, book online, or book an appointment.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage(){return <div className="contact-page-root"><ContactHero/><ContactChannels/><HelpfulDetails/><OrangeContactStatement/><ExistingAppointment/><ContactJourney/><EmergencyBoundaryNotice/><ContactDetails/><ContactFinalCTA/></div>}
