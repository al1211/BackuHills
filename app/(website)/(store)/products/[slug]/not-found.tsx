// app/(website)/(store)/product/[slug]/not-found.tsx
// Galat link (jaise /product/abc) par ye page dikhta hai.
import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4 pb-16 pt-32 text-center">
      <div className="max-w-md space-y-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#c5a880]">
          Error 404
        </p>
        <h1
          className="text-4xl font-light text-white sm:text-5xl"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Product not found
        </h1>
        <p className="text-sm font-light leading-relaxed text-[#a1a1aa] sm:text-base">
          This product may have been moved or is no longer available. Browse our store to find
          something you like.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
          <Link
            href="/store"
            className="rounded-full bg-[#f1ece1] px-6 py-3 text-sm font-medium text-[#111113] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a880]"
          >
            Go to Store
          </Link>
          <Link
            href="/"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a880]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}