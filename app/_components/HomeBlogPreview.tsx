import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlogCard from "@/components/blog/BlogCard";
import { featuredPosts } from "@/data/featured-posts";
import { HomeScreenReveal, HomeStagger, HomeStaggerItem } from "@/components/effects/HomePageMotion";

export default function HomeBlogPreview() {
  return (
    <section className="relative overflow-hidden border-b border-vet-deepTeal/10 bg-vet-ivory py-14 md:py-16 lg:py-20" aria-labelledby="home-blog-title">
      <div className="pointer-events-none absolute right-0 top-0 opacity-[.045]">
        <Image src="/patterns/vetifaction/paw-solid.png" alt="" width={240} height={240} loading="lazy" fetchPriority="low" sizes="240px" />
      </div>
      <div className="relative mx-auto max-w-content px-4 md:px-6 xl:px-8">
        <HomeScreenReveal preset="soft" className="vet-section-header mb-8 md:mb-10" amount={0.22}>
          <p className="font-subheading text-xs uppercase tracking-[.16em] text-vet-orange">From Our Blog</p>
          <h2 id="home-blog-title" className="mx-auto mt-3 max-w-3xl font-display text-[clamp(2.6rem,4vw,4.3rem)] leading-[.98] text-vet-deepTeal">
            Helpful Tips &amp; Pet Care Guidance
          </h2>
          <p className="vet-section-copy mt-4 text-[15.5px] leading-6 text-vet-muted md:text-base md:leading-7">
            Practical guidance to help you feel informed while caring for your pet at home.
          </p>
          <Link href="/blog" className="focus-ring mx-auto mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-vet-richTeal px-5 text-sm font-extrabold text-white transition hover:bg-vet-deepTeal">
            Visit Our Blog <ArrowRight className="h-4 w-4" />
          </Link>
        </HomeScreenReveal>
        <HomeStagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.11} amount={0.15}>
          {featuredPosts.map((post, index) => (
            <HomeStaggerItem key={post.title} direction={index % 2 === 0 ? "left" : "right"}>
              <BlogCard {...post} />
            </HomeStaggerItem>
          ))}
        </HomeStagger>
      </div>
    </section>
  );
}
