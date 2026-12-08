import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function NewsletterSignup() {
  return (
    <div>
      <p className="font-display text-sm font-semibold uppercase tracking-[.18em] text-vet-orange">Stay connected</p>
      <h3 className="mt-2 font-display text-3xl font-semibold leading-none tracking-[-.03em] text-vet-deepTeal">Stay in the Loop</h3>
      <p className="mt-3 max-w-sm text-[15.5px] leading-6 text-vet-muted">
        Pet care tips, updates, and helpful resources straight to your inbox.
      </p>
      <form className="mt-5 grid gap-2 sm:grid-cols-[1fr_auto] lg:grid-cols-1 xl:grid-cols-[1fr_auto]" action="#">
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <Input
          id="newsletter-email"
          type="email"
          name="email"
          placeholder="Email address"
          autoComplete="email"
          required
          className="h-14 rounded-full border-vet-deepTeal/10 bg-vet-warmCream/80 px-5 shadow-none"
        />
        <Button type="submit" variant="accent" className="h-14 rounded-full px-5">
          Subscribe <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
      <p className="mt-3 text-[13.5px] leading-4 text-vet-muted">No spam. Unsubscribe any time.</p>
    </div>
  );
}
