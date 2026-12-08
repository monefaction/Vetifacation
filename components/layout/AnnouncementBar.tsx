import { Clock3, Facebook, Home, Instagram, Mail, Phone, Youtube } from "lucide-react";
import { business } from "@/data/business";
import { contactConfig } from "@/config/contact";
import { socialLinks } from "@/config/social";

const socialIcons = { Facebook, Instagram, YouTube: Youtube } as const;

export default function AnnouncementBar() {
  const tel = contactConfig.phone.replace(/[^+\d]/g, "");

  return (
    <div className="border-b border-vet-deepTeal/10 bg-vet-freshSage text-vet-deepTeal">
      <div className="mx-auto grid min-h-10 max-w-content grid-cols-[1fr_auto] items-center gap-3 px-4 text-[10px] font-extrabold md:px-6 md:text-[11px] lg:grid-cols-[1fr_auto_1fr] xl:px-8">
        <div className="hidden items-center gap-2 lg:flex">
          <Home className="h-3.5 w-3.5 text-vet-richTeal" aria-hidden="true" />
          <span>Mobile In-Home Veterinary Care Across Greater Houston</span>
        </div>

        <div className="flex items-center justify-self-start gap-3 whitespace-nowrap md:gap-4 lg:justify-self-center">
          <span className="flex items-center gap-2">
            <Clock3 className="h-3.5 w-3.5 text-vet-orange" aria-hidden="true" />
            {business.hours.label}
          </span>
          <span className="hidden h-4 w-px bg-vet-deepTeal/15 sm:block" aria-hidden="true" />
          <a
            className="hidden items-center gap-2 transition hover:text-vet-richTeal sm:flex"
            href={`mailto:${contactConfig.email}`}
          >
            <Mail className="h-3.5 w-3.5 text-vet-richTeal" aria-hidden="true" />
            {contactConfig.email}
          </a>
        </div>

        <div className="flex items-center justify-self-end gap-2">
          <a
            href={`tel:${tel}`}
            className="hidden items-center gap-2 rounded-full border border-vet-deepTeal/10 bg-white/45 px-3 py-1.5 transition hover:bg-white md:flex"
            aria-label={`Call Vetifaction at ${contactConfig.phone}`}
          >
            <Phone className="h-3.5 w-3.5 text-vet-orange" aria-hidden="true" />
            <span>{contactConfig.phone}</span>
          </a>

          <div className="flex items-center gap-1.5" aria-label="Vetifaction social media">
            {socialLinks.map(({ label, href }) => {
              const Icon = socialIcons[label];
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Vetifaction on ${label}`}
                  title={`Vetifaction on ${label}`}
                  className="focus-ring inline-flex h-7 w-7 items-center justify-center rounded-full border border-vet-deepTeal/10 bg-white/55 text-vet-deepTeal transition hover:-translate-y-0.5 hover:bg-white hover:text-vet-richTeal"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
