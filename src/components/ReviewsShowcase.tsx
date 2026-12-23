"use client";

import { useState } from "react";
import { Star, ExternalLink, Quote } from "lucide-react";
import { CLIENT_REVIEWS, ReviewCategory } from "@/data/reviews";
import { SITE } from "@/lib/site";

const FILTERS: { id: "all" | ReviewCategory; label: string }[] = [
  { id: "all", label: "All Verified Reviews" },
  { id: "dismissal", label: "Dismissals" },
  { id: "felony", label: "Felony Defense" },
  { id: "dwi", label: "DWI" },
  { id: "domestic-violence", label: "Domestic Violence" },
  { id: "communication", label: "Responsiveness" },
];

export function ReviewsShowcase() {
  const [filter, setFilter] = useState<"all" | ReviewCategory>("all");

  const visibleReviews =
    filter === "all"
      ? CLIENT_REVIEWS.slice(0, 6)
      : CLIENT_REVIEWS.filter((r) => r.categories.includes(filter));

  return (
    <section className="bg-alabaster py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & 5.0 Verified Badge */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-meta text-xs uppercase tracking-[0.22em] text-brass-dark">
              Verified Client Reputation
            </span>
            <h2 className="mt-3 font-editorial text-3xl font-medium tracking-tight text-ink sm:text-5xl">
              Perfect 5.0★ Rating Across Every Google Review
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Every one of our {SITE.googleReviewCount} public Google reviews is
              5 stars—reflecting dismissed charges, zero-jail felony outcomes,
              and direct, responsive communication when clients need answers
              most.
            </p>
          </div>

          <a
            href={SITE.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 border border-slate-line bg-ivory px-5 py-4 transition-colors hover:border-brass-dark"
          >
            <div>
              <div className="flex items-center gap-1 text-brass">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brass" />
                ))}
                <span className="ml-1.5 font-editorial text-xl font-semibold text-ink">
                  5.0
                </span>
              </div>
              <div className="mt-0.5 font-meta text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                {SITE.googleReviewCount} Verified Google Reviews
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-brass-dark" />
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 font-meta text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? "bg-obsidian text-ivory"
                    : "border border-slate-line bg-ivory text-ink-muted hover:border-brass-dark hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Review Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between border border-slate-line bg-ivory p-6 transition-colors hover:border-brass-dark/60"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-brass">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-brass" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-brass/40" />
                </div>

                <div className="mt-4 inline-block border-l-2 border-brass pl-3 font-meta text-[11px] uppercase tracking-[0.12em] text-brass-dark">
                  {review.highlight}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-line pt-4">
                <div>
                  <div className="text-sm font-semibold text-ink">
                    {review.author}
                  </div>
                  <div className="font-meta text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {review.timeframe}
                  </div>
                </div>
                <span className="font-meta text-[10px] uppercase tracking-[0.14em] text-brass-dark">
                  5 / 5 ★
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-ink-muted">
          *Client testimonials reflect individual experiences on Google Maps.
          Past results do not guarantee a similar outcome in future matters;
          every criminal case depends on its specific facts and Texas law.
        </p>
      </div>
    </section>
  );
}
