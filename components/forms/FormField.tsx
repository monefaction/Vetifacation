import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type FormFieldProps = {
  id: string;
  label: string;
  children: ReactNode;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
};

export default function FormField({ id, label, children, error, hint, required, className }: FormFieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-extrabold text-[var(--vet-deep-teal)]">
          {label}
          {required ? <span className="ml-1 text-[var(--vet-orange)]" aria-hidden="true">*</span> : null}
        </label>
        {!required ? <span className="text-[11px] font-semibold uppercase tracking-[.12em] text-[var(--vet-muted)]">Optional</span> : null}
      </div>
      {children}
      {error ? <p id={`${id}-error`} role="alert" className="text-[15.5px] font-semibold text-[#a33d27]">{error}</p> : hint ? <p id={`${id}-hint`} className="text-[13px] leading-5 text-[var(--vet-muted)]">{hint}</p> : null}
    </div>
  );
}
