import { AlertCircle } from "lucide-react";

export default function FormError({ message }: { message: string }) {
  return (
    <div role="alert" className="flex gap-3 rounded-2xl border border-[rgba(244,122,39,.28)] bg-[#fff4ea] p-4 text-sm leading-6 text-[var(--vet-body)]">
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vet-orange)]" aria-hidden="true" />
      <div><p className="font-extrabold text-[var(--vet-deep-teal)]">We couldn&apos;t send the request</p><p className="mt-0.5">{message}</p></div>
    </div>
  );
}
