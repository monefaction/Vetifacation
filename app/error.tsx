"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <div className="mx-auto flex min-h-[45vh] max-w-2xl flex-col items-start justify-center px-4 py-16"><span className="eyebrow">Something went wrong</span><h1 className="mt-4 text-4xl text-vet-deepTeal">We couldn&apos;t load this page.</h1><p className="mt-4 text-vet-muted">Please try again. If the problem continues, use the contact or booking options in the site navigation.</p><Button className="mt-6" onClick={reset}>Try again</Button></div>;
}
