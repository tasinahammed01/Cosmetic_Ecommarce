"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import type { ProductReview } from "@/types/review";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ReviewSort = "newest" | "highest" | "lowest";

export function ProductReviews({ rating, reviewCount, reviews }: { rating: number; reviewCount: number; reviews: ProductReview[] }) {
  const [sort, setSort] = useState<ReviewSort>("newest");
  const sorted = useMemo(() => [...reviews].sort((a, b) => sort === "highest" ? b.rating - a.rating : sort === "lowest" ? a.rating - b.rating : b.date.localeCompare(a.date)), [reviews, sort]);
  const distribution = [5, 4, 3, 2, 1].map((value) => ({ value, count: reviews.filter((review) => review.rating === value).length }));
  return (
    <section id="reviews" className="scroll-mt-32 bg-surface-soft py-20 sm:py-28" aria-labelledby="reviews-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow text-accent">Community notes</p><h2 id="reviews-title" className="mt-4 font-serif text-5xl font-medium">Reviews</h2>
            <div className="mt-7 flex items-end gap-3"><strong className="font-serif text-7xl font-medium leading-none">{rating}</strong><div className="pb-1"><div className="flex">{Array.from({ length: 5 }, (_, index) => <Star key={index} className={cn("size-4", index < Math.round(rating) ? "fill-champagne text-champagne" : "text-ink/20")} />)}</div><p className="mt-2 text-xs text-muted">Based on {reviewCount} customer ratings</p></div></div>
            <div className="mt-8 space-y-2">{distribution.map((row) => <div key={row.value} className="grid grid-cols-[12px_1fr_20px] items-center gap-3 text-[.65rem] text-muted"><span>{row.value}</span><span className="h-1 overflow-hidden rounded-full bg-ink/10"><span className="block h-full bg-champagne" style={{ width: reviews.length ? `${(row.count / reviews.length) * 100}%` : "0%" }} /></span><span>{row.count}</span></div>)}</div>
            <Button variant="outline" disabled className="mt-8 disabled:opacity-55">Write a review</Button><p className="mt-2 text-[.65rem] text-muted">Review submission will be available with customer accounts.</p>
          </div>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-5"><p className="text-xs text-muted">{reviews.length} reviews shown</p><label className="flex items-center gap-3 text-xs font-semibold">Sort by<select value={sort} onChange={(event) => setSort(event.target.value as ReviewSort)} className="focus-ring min-h-11 rounded-full border hairline bg-transparent px-4"><option value="newest">Newest</option><option value="highest">Highest rating</option><option value="lowest">Lowest rating</option></select></label></div>
            {sorted.length ? <div>{sorted.map((review) => <article key={review.id} className="border-b hairline py-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><div className="flex" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <Star key={index} className={cn("size-3.5", index < review.rating ? "fill-champagne text-champagne" : "text-ink/20")} />)}</div><h3 className="mt-3 text-base font-bold">{review.title}</h3></div><time dateTime={review.date} className="text-[.68rem] text-muted">{new Intl.DateTimeFormat("en-BD", { dateStyle: "medium" }).format(new Date(review.date))}</time></div><p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{review.body}</p><div className="mt-4 flex flex-wrap items-center gap-3 text-[.68rem]"><strong>{review.reviewer}</strong>{review.verified && <span className="flex items-center gap-1 text-[#3e714f]"><CheckCircle2 className="size-3.5" />Verified purchase</span>}{review.variant && <span className="text-muted">Shade: {review.variant}</span>}</div></article>)}</div> : <p className="py-16 text-sm text-muted">There are no written reviews for this product yet.</p>}
          </div>
        </div>
      </Container>
    </section>
  );
}
