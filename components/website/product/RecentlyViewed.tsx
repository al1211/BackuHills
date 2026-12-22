'use client';

// components/website/product/RecentlyViewed.tsx
// Is product ko "dekha hua" mein jodta hai, aur pehle dekhe hue products dikhata hai.
import React, { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { StoreProduct } from '@/app/types';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import { discountPercent, formatPrice } from '@/lib/format';
import { getProductById, getProductPath } from '@/lib/api/product';

interface RecentlyViewedProps {
  currentProduct: StoreProduct;
}

export const RecentlyViewed: React.FC<RecentlyViewedProps> = ({ currentProduct }) => {
  const { ids, ready, add } = useRecentlyViewed();

  // Page khulte hi ye product list mein jud jata hai
  useEffect(() => {
    add(currentProduct.id);
  }, [add, currentProduct.id]);

  // Abhi wala product list mein nahi dikhate. Hataye hue products (jo ab nahi hain) chhod dete hain.
  const products = ids
    .filter((id) => id !== currentProduct.id)
    .map((id) => getProductById(id))
    .filter((p): p is StoreProduct => Boolean(p))
    .slice(0, 4);

  if (!ready || products.length === 0) return null;

  return (
    <section aria-labelledby="recent-heading">
      <div className="mb-6 text-center">
        <h2
          id="recent-heading"
          className="text-2xl font-medium text-black sm:text-3xl"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Recently viewed
        </h2>
        <p className="mt-1 text-sm text-[#6b7280]">Don&apos;t forget the products you looked at.</p>
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {products.map((p) => {
          const d = discountPercent(p);
          return (
            <li key={p.id}>
              <Link href={getProductPath(p)} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#f4f4f5]">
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
                    <span className="absolute left-2 top-2 rounded bg-[#b3123a] px-2 py-0.5 text-[11px] font-semibold text-white">
                      -{d}%
                    </span>
                  )}
                </div>
                <h3 className="mt-3 line-clamp-2 text-sm font-medium text-black group-hover:underline">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm tabular-nums text-[#374151]">{formatPrice(p.price)}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};