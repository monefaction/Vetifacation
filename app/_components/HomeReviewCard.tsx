import Image from "next/image";
import { Quote, Star } from "lucide-react";
import type { HomeReview } from "@/data/home-reviews";

export default function ReviewCard({ review }: { review: HomeReview }) {
  return (
    <article className="group grid min-h-[210px] overflow-hidden rounded-[1.45rem] border border-white/[.15] bg-vet-cream text-center text-vet-deepTeal shadow-[0_16px_38px_rgba(6,48,48,.18)] sm:grid-cols-[.43fr_.57fr]">
      <div className="relative min-h-[150px] overflow-hidden sm:min-h-full">
        <Image
          src={review.image}
          alt="Pet at home"
          fill
          sizes="(max-width: 640px) 90vw, 18vw"
          className="object-cover transition duration-500 group-hover:scale-[1.025]"
        />
      </div>
      <div className="relative flex flex-col items-center p-5">
        <Quote className="h-5 w-5 text-vet-orange" aria-hidden="true" />
        <div className="mt-2 flex items-center justify-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} className={`h-3.5 w-3.5 ${index < review.rating ? "fill-vet-gold text-vet-gold" : "text-vet-muted/30"}`} aria-hidden="true" />
          ))}
        </div>
        <p className="mt-3 text-[14.5px] leading-5 text-vet-body">“{review.quote}”</p>
        <div className="mt-auto pt-4">
          <p className="font-subheading text-sm text-vet-deepTeal">— {review.name}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <span className="text-[10px] font-semibold text-vet-muted">{review.location}</span>
            
          </div>
        </div>
      </div>
    </article>
  );
}
