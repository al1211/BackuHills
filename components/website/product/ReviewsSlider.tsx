'use client';

// components/website/product/ReviewsSlider.tsx
// Customer reviews ka slider (phone par swipe, laptop par arrows).
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { REVIEWS_SECTION, type ProductReview } from '@/data/productReview';
import { getAverageRating } from '@/lib/api/review';

interface ReviewsSliderProps {
  reviews: ProductReview[];
}

const Stars: React.FC<{ rating: number; className?: string }> = ({ rating, className = 'h-4 w-4' }) => (
  <span className="inline-flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        aria-hidden="true"
        className={`${className} ${i < Math.round(rating) ? 'fill-[#c9a87c] text-[#c9a87c]' : 'text-[#52525b]'}`}
      />
    ))}
  </span>
);

// '2026-09-12' -> '12 Sept 2026' (UTC mein, taaki server aur browser mein ek jaisa dikhe)
const formatDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      })
    : '';

export const ReviewsSlider: React.FC<ReviewsSliderProps> = ({ reviews }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // Arrows tabhi dikhte hain jab sach mein scroll karne ko kuch bacha ho
  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener('resize', updateArrows);
    return () => window.removeEventListener('resize', updateArrows);
  }, [updateArrows, reviews.length]);

  const scrollByPage = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: 'smooth' });
  };

  if (reviews.length === 0) return null;

  const average = getAverageRating(reviews);

  const arrowClass =
    'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#3f3f46] bg-[#171719] text-white shadow-sm transition-colors hover:bg-[#2a2a2d] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c]';

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="scroll-mt-28">
      <div className="mb-8 flex flex-col items-center gap-3 text-center">
        <h2
          id="reviews-heading"
          className="text-2xl font-medium text-white sm:text-3xl"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {REVIEWS_SECTION.title}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#a1a1aa]">
          <Stars rating={average} className="h-5 w-5" />
          <span className="font-semibold tabular-nums text-white">{average.toFixed(1)}</span>
          <span>out of 5, based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}</span>
        </div>
      </div>

      <div
        className="relative"
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews"
      >
        <div
          ref={trackRef}
          onScroll={updateArrows}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex w-[85%] shrink-0 snap-start flex-col gap-3 rounded-2xl border border-[#2a2a2d] bg-[#171719] p-5 sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
            >
              <div className="flex items-center justify-between gap-2">
                <Stars rating={review.rating} />
                {review.date && (
                  <time dateTime={review.date} className="text-xs text-[#71717a]">
                    {formatDate(review.date)}
                  </time>
                )}
              </div>

              {review.title && (
                <h3 className="font-medium leading-snug text-white">{review.title}</h3>
              )}
              <p className="line-clamp-6 text-sm leading-relaxed text-[#a1a1aa]">{review.text}</p>

              <div className="mt-auto flex items-center gap-2 pt-2 text-sm">
                <span className="font-medium text-white">{review.name}</span>
                {review.city && <span className="text-[#71717a]">{review.city}</span>}
                {review.verified && (
                  <span className="ml-auto inline-flex items-center gap-1 text-xs text-emerald-400">
                    <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    Verified buyer
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {(canPrev || canNext) && (
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => scrollByPage(-1)}
              disabled={!canPrev}
              aria-label="Previous reviews"
              className={arrowClass}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByPage(1)}
              disabled={!canNext}
              aria-label="Next reviews"
              className={arrowClass}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};