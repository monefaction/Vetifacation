"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { usePathname } from "next/navigation";
import { bookingConfig } from "@/config/booking";
import { Button } from "@/components/ui/button";

/** Keep the Concierge label while using the shared Digitail booking destination. */
export default function BookingButton({ className, compact = false }: { className?: string; compact?: boolean }) {
  const isConcierge = usePathname() === "/concierge";
  const href = bookingConfig.url;
  return (
    <Button asChild className={className} variant="accent">
      <Link href={href} aria-label={isConcierge ? "Request a Concierge Service" : undefined}>
        {isConcierge ? <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /> : <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0" />}
        {isConcierge ? (compact ? "Request Concierge" : "Request a Concierge Service") : "Book an Appointment"}
      </Link>
    </Button>
  );
}
