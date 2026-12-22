// app/(website)/(store)/product/[slug]/page.tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import {
  getAllSlugs,
  getProductBySlug,
  getProductPath,
  getRelatedProducts,
} from '@/lib/api/product';
import { discountPercent, formatPrice } from '@/lib/format';
import { getAverageRating, getReviewsForProduct } from '@/lib/api/review';
import { ProductGallery } from '@/components/website/product/ProductGallery';
import { ProductInfo } from '@/components/website/product/ProductInfo';
import { ProductTabs } from '@/components/website/product/ProductTabs';
import { ReviewsSlider } from '@/components/website/product/ReviewsSlider';
import { RecentlyViewed } from '@/components/website/product/RecentlyViewed';
import { StickyAddToCart } from '@/components/website/product/StickyAddtoCart';

type PageProps = { params: Promise<{ slug: string }> };

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product not found' };

  const image = product.images[0];

  return {
    title: product.title,
    description: product.description,
    alternates: { canonical: getProductPath(product) },
    openGraph: {
      type: 'website',
      title: product.title,
      description: product.description,
      images: image ? [{ url: image, alt: product.title }] : undefined,
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const discount = discountPercent(product);
  const related = getRelatedProducts(product, 4);
  const reviews = getReviewsForProduct(product.id);
  const ownReviews = reviews.filter((r) => r.productId === product.id);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images.map((src) => new URL(src, SITE_URL).toString()),
    sku: product.sku ?? product.id,
    brand: { '@type': 'Brand', name: 'Backum Hills' },
    ...(ownReviews.length > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: Number(getAverageRating(ownReviews).toFixed(1)),
            reviewCount: ownReviews.length,
          },
        }
      : {}),
    offers: {
      '@type': 'Offer',
      url: new URL(getProductPath(product), SITE_URL).toString(),
      priceCurrency: 'INR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, '\\u003c'),
        }}
      />

      <div aria-hidden="true" className="h-20 bg-[#0e0e10] sm:h-24" />

      <div className="min-h-screen bg-[#0d0d0f] text-white">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#a1a1aa]">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>

              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>

              <li>
                <Link href="/store" className="transition-colors hover:text-white">
                  Store
                </Link>
              </li>

              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>

              <li aria-current="page" className="line-clamp-1 text-white">
                {product.title}
              </li>
            </ol>
          </nav>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-14">
            <ProductGallery
              images={product.images}
              title={product.title}
              badge={discount > 0 ? `-${discount}%` : undefined}
            />

            <ProductInfo product={product} />
          </div>

          <div className="mt-12 lg:mt-16">
            <ProductTabs product={product} />
          </div>

          {reviews.length > 0 && (
            <div className="mt-16 lg:mt-24">
              <ReviewsSlider reviews={reviews} />
            </div>
          )}

          <div className="mt-16 lg:mt-24 empty:mt-0">
            <RecentlyViewed currentProduct={product} />
          </div>

          {/* You may also like */}
          {related.length > 0 && (
            <section aria-labelledby="related-heading" className="mt-16 lg:mt-24">
              <h2
                id="related-heading"
                className="mb-6 text-center text-2xl font-medium text-white sm:text-3xl"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                You may also like
              </h2>

              <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {related.map((p) => {
                  const d = discountPercent(p);

                  return (
                    <li key={p.id}>
                      <Link href={getProductPath(p)} className="group block">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#171719]">
                          {p.images[0] && (
                            <Image
                              src={p.images[0]}
                              alt=""
                              fill
                              sizes="(min-width: 1024px) 25vw, 50vw"
                              className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                            />
                          )}

                          {d > 0 && (
                            <span className="absolute left-2 top-2 rounded bg-[#0d0d0f] px-2 py-0.5 text-[11px] font-semibold text-white">
                              -{d}%
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 line-clamp-2 text-sm font-medium text-white transition-colors group-hover:text-[#c9a87c]">
                          {p.title}
                        </h3>

                        <p className="mt-1 text-sm tabular-nums text-[#a1a1aa]">
                          {formatPrice(p.price)}
                        </p>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </div>
      </div>

      <StickyAddToCart product={product} />
    </>
  );
}