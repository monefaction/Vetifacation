import Image from "next/image";
import type { VeterinaryArticle } from "../article-types";

export default function ArticleCoverImage({ image }: { image: VeterinaryArticle["image"] }) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-[1.5rem] border border-vet-deepTeal/10 bg-vet-warmCream shadow-card">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority
        sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 64px), 48vw"
        className={image.preserveAspect ? "h-auto w-full" : "aspect-[4/3] w-full object-cover lg:aspect-[5/4]"}
      />
    </figure>
  );
}
