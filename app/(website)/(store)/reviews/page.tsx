import Link from "next/link";
import {
  ArrowRight,
  Star,
  Quote,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

const reviews = [
  {
    name: "Rahul Sharma",
    location: "New Delhi, India",
    product: "Classic Leather Belt",
    rating: 5,
    date: "Customer Review",
    review:
      "The quality and finishing are impressive. The leather feels premium and the overall design is simple and elegant. Really happy with the purchase.",
    initials: "RS",
  },
  {
    name: "Amit Verma",
    location: "Mumbai, India",
    product: "Premium Leather Bag",
    rating: 5,
    date: "Customer Review",
    review:
      "Beautiful craftsmanship and attention to detail. The product looks even better in person. A great addition to my everyday essentials.",
    initials: "AV",
  },
  {
    name: "Priya Mehta",
    location: "Jaipur, India",
    product: "Leather Accessories",
    rating: 5,
    date: "Customer Review",
    review:
      "Loved the overall look and feel. The design is timeless and the finish gives it a really premium appearance.",
    initials: "PM",
  },
];

const highlights = [
  {
    icon: Star,
    title: "Quality First",
    description: "Attention to detail in every finish.",
  },
  {
    icon: ShieldCheck,
    title: "Craftsmanship",
    description: "Designed with care and character.",
  },
  {
    icon: MessageSquare,
    title: "Your Feedback",
    description: "Your experience helps us improve.",
  },
];

function Rating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={14}
          className={
            index < rating
              ? "fill-[#c9a87c] text-[#c9a87c]"
              : "text-[#3f3f46]"
          }
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-[#0d0d0f] text-white">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#2a2a2d] px-5 py-24 text-center sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,124,0.10),transparent_60%)]" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#c9a87c]">
            Backum Hills · Customer Stories
          </p>

          <h1 className="font-serif text-4xl font-light leading-tight sm:text-6xl">
            Your Experience.
            <br />
            <span className="italic text-[#c9a87c]">Our Inspiration.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#a1a1aa] sm:text-base">
            Every product has a story. We value the experiences, thoughts and
            feedback of everyone who chooses Backum Hills.
          </p>
        </div>
      </section>

      {/* Review Highlights */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-8 border-b border-[#2a2a2d] pb-16 sm:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="text-center">
                <Icon
                  size={25}
                  strokeWidth={1.3}
                  className="mx-auto text-[#c9a87c]"
                />
                <h3 className="mt-5 font-serif text-xl">{item.title}</h3>
                <p className="mt-2 text-sm text-[#a1a1aa]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a87c]">
              Customer Feedback
            </p>

            <h2 className="font-serif text-3xl font-light sm:text-5xl">
              Words That Matter.
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#a1a1aa]">
            Discover what customers have to say about their experience with
            our leather collections.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="flex flex-col border border-[#2a2a2d] bg-[#171719] p-7 transition-colors hover:border-[#c9a87c]/50 sm:p-8"
            >
              <div className="flex items-center justify-between">
                <Rating rating={review.rating} />
                <Quote size={25} className="text-[#c9a87c]/50" />
              </div>

              <p className="mt-7 flex-1 text-sm leading-8 text-[#d4d4d8]">
                "{review.review}"
              </p>

              <div className="mt-8 border-t border-[#2a2a2d] pt-6">
                <p className="mb-4 text-[10px] uppercase tracking-wider text-[#c9a87c]">
                  {review.product}
                </p>

                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a87c]/40 bg-[#24211d] font-serif text-sm text-[#c9a87c]">
                    {review.initials}
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-white">
                      {review.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#71717a]">
                      {review.location}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Share Experience */}
      <section className="border-y border-[#2a2a2d] bg-[#171719] px-5 py-20 text-center sm:py-24">
        <div className="mx-auto max-w-2xl">
          <MessageSquare
            size={32}
            strokeWidth={1.2}
            className="mx-auto text-[#c9a87c]"
          />

          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a87c]">
            Share Your Experience
          </p>

          <h2 className="mt-4 font-serif text-3xl font-light sm:text-5xl">
            We Would Love to Hear From You.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#a1a1aa]">
            Have you purchased from Backum Hills? Your feedback matters to us.
            Share your experience with our products and help other customers
            make their choice.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 border border-[#c9a87c] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c9a87c] transition-colors hover:bg-[#c9a87c] hover:text-black"
          >
            Share Your Feedback
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-5 py-20 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a87c]">
          Backum Hills
        </p>

        <h2 className="mt-5 font-serif text-3xl font-light sm:text-4xl">
          Find Something Made for You.
        </h2>

        <Link
          href="/store"
          className="mt-8 inline-flex items-center gap-3 bg-[#c9a87c] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#d8ba91]"
        >
          Explore Collection
          <ArrowRight size={15} />
        </Link>
      </section>
    </main>
  );
}