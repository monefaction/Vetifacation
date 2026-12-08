import { Phone } from "lucide-react";
import { contactConfig } from "@/config/contact";
import { Button } from "@/components/ui/button";
export default function CallButton({ className }: { className?: string }) { if (!contactConfig.phone) return null; const tel = contactConfig.phone.replace(/[^+\d]/g, ""); return <Button asChild className={className} variant="secondary"><a href={`tel:${tel}`}><Phone aria-hidden="true" className="h-4 w-4"/>Call Vetifaction</a></Button>; }
