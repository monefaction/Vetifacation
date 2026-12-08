import { CheckCircle2, Mail, MessageSquareText } from "lucide-react";

type FormSuccessProps = {
  reference: string;
  emailSent: boolean;
  smsSent: boolean;
  onNewRequest?: () => void;
};

export default function FormSuccess({ reference, emailSent, smsSent, onNewRequest }: FormSuccessProps) {
  return (
    <div role="status" className="overflow-hidden rounded-[1.75rem] border border-[rgba(18,63,67,.10)] bg-white shadow-[var(--shadow-card)]">
      <div className="bg-[var(--vet-deep-teal)] px-6 py-7 text-white md:px-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--vet-aqua)] text-[var(--vet-deep-teal)]"><CheckCircle2 className="h-6 w-6" /></span>
        <p className="mt-4 text-xs font-extrabold uppercase tracking-[.17em] text-[var(--vet-aqua)]">Request delivered</p>
        <h3 className="mt-2 font-subheading text-3xl text-white">Thank you. Vetifaction received your request.</h3>
        <p className="mt-3 max-w-xl text-[15.5px] leading-6 text-[var(--vet-sage)]">This confirms receipt for review; it does not guarantee the requested appointment date or time.</p>
      </div>
      <div className="p-6 md:p-8">
        <div className="rounded-2xl bg-[var(--vet-sky)] p-5">
          <p className="text-xs font-extrabold uppercase tracking-[.14em] text-[var(--vet-muted)]">Request reference</p>
          <p className="mt-1 break-all text-2xl font-black text-[var(--vet-deep-teal)]">{reference}</p>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[var(--vet-ivory)] p-4"><Mail className="h-5 w-5 text-[var(--vet-rich-teal)]"/><p className="mt-2 font-extrabold text-[var(--vet-deep-teal)]">Email confirmation</p><p className="mt-1 text-[13px] leading-5 text-[var(--vet-muted)]">{emailSent ? "Sent to the email you provided." : "Your request is delivered; email confirmation could not be confirmed."}</p></div>
          <div className="rounded-2xl bg-[var(--vet-sage)] p-4"><MessageSquareText className="h-5 w-5 text-[var(--vet-rich-teal)]"/><p className="mt-2 font-extrabold text-[var(--vet-deep-teal)]">SMS confirmation</p><p className="mt-1 text-[13px] leading-5 text-[var(--vet-muted)]">{smsSent ? "Sent to the phone number you provided." : "Not sent, not consented to, or SMS is not configured."}</p></div>
        </div>
        {onNewRequest ? <button type="button" onClick={onNewRequest} className="mt-6 min-h-11 rounded-full border border-[rgba(18,63,67,.16)] bg-white px-5 text-sm font-extrabold text-[var(--vet-deep-teal)] transition hover:bg-[var(--vet-cream)]">Submit another request</button> : null}
      </div>
    </div>
  );
}
