'use client';

// components/website/product/StickyAddtoCart.tsx
// Neeche chipki Add to Cart patti. Ye tab dikhti hai jab upar ka asli "Add to Cart"
// button scroll karke screen se upar nikal jaaye, aur footer dikhne par chhup jaati hai.
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Minus, Plus } from 'lucide-react';
import type { StoreProduct } from '@/app/types';
import { MAX_QTY, useCart } from '@/components/website/cart/CartProvider';
import { formatPrice } from '@/lib/format';

// ProductInfo.tsx ke Add to Cart button ki id (wahan lagi honi chahiye)
const MAIN_BUTTON_ID = 'product-add-to-cart';

interface StickyAddToCartProps {
  product: StoreProduct;
}

export const StickyAddToCart: React.FC<StickyAddToCartProps> = ({ product }) => {
  const cart = useCart();

  const [pastMainButton, setPastMainButton] = useState(false); // asli button upar nikal gaya
  const [footerVisible, setFooterVisible] = useState(false);
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  const needsSize = Boolean(product.sizes && product.sizes.length > 0);
  const maxQty = typeof product.stock === 'number' ? Math.max(1, Math.min(MAX_QTY, product.stock)) : MAX_QTY;
  const visible = pastMainButton && !footerVisible;

  useEffect(() => {
    const mainButton = document.getElementById(MAIN_BUTTON_ID);
    const footer = document.querySelector('footer');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === mainButton) {
          // Patti tabhi, jab button screen ke UPAR nikal chuka ho (neeche hone par nahi)
          setPastMainButton(!entry.isIntersecting && entry.boundingClientRect.top < 0);
        } else if (entry.target === footer) {
          setFooterVisible(entry.isIntersecting);
        }
      });
    });

    if (mainButton) observer.observe(mainButton);
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const handleAdd = () => {
    if (needsSize && !size) {
      setSizeError(true);
      return;
    }
    cart.add(product, { size: size || undefined, qty }); // cart drawer apne aap khulta hai
  };

  return (
    <div
      // Chhupi hui patti ke andar ka kuch bhi keyboard se nahi chhoo sakte
      inert={!visible}
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#2a2a2d] bg-[#0d0d0f]/95 shadow-[0_-6px_24px_rgba(0,0,0,0.35)] backdrop-blur transition-transform duration-300 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* Chhoti photo aur naam (phone par chhupe hain, jagah kam hai) */}
        <div className="hidden min-w-0 items-center gap-3 sm:flex sm:flex-1">
          {product.images[0] && (
            <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-md bg-[#171719]">
              <Image src={product.images[0]} alt="" fill sizes="44px" className="object-cover" />
            </div>
          )}
          <div className="min-w-0">
            <p className="line-clamp-1 text-sm text-white">{product.title}</p>
            <p className="text-sm tabular-nums">
              <span className="font-semibold text-white">{formatPrice(product.price)}</span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="ml-2 text-xs text-[#71717a] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Phone par sirf price */}
        <p className="shrink-0 text-sm font-semibold tabular-nums text-white sm:hidden">
          {formatPrice(product.price)}
        </p>

        {/* Size */}
        {needsSize && (
          <div className="min-w-0 flex-1 sm:w-44 sm:flex-none">
            <label htmlFor="sticky-size" className="sr-only">
              Size
            </label>
            <select
              id="sticky-size"
              value={size}
              onChange={(e) => {
                setSize(e.target.value);
                setSizeError(false);
              }}
              aria-invalid={sizeError}
              className={`h-11 w-full cursor-pointer rounded-full border bg-[#171719] px-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#c9a87c] ${
                sizeError ? 'border-red-500' : 'border-[#3f3f46]'
              }`}
            >
              <option value="">Select size</option>
              {product.sizes?.map((s) => (
                <option key={s} value={s}>
                  {s} - {formatPrice(product.price)}
                </option>
              ))}
            </select>
            {sizeError && (
              <p role="alert" className="absolute -top-6 right-4 rounded bg-red-600 px-2 py-0.5 text-xs text-white sm:right-auto">
                Please select a size
              </p>
            )}
          </div>
        )}

        {/* Quantity (phone par chhupa) */}
        <div className="hidden items-center rounded-full border border-[#3f3f46] md:flex">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            aria-label="Decrease quantity"
            className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-l-full text-white hover:bg-[#2a2a2d] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="w-7 text-center text-sm tabular-nums text-white" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
            disabled={qty >= maxQty}
            aria-label="Increase quantity"
            className="flex h-11 w-10 cursor-pointer items-center justify-center rounded-r-full text-white hover:bg-[#2a2a2d] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!product.inStock}
          className="h-11 shrink-0 cursor-pointer rounded-full bg-[#c9a87c] px-5 text-sm font-semibold uppercase tracking-wide text-[#0d0d0f] transition-colors hover:bg-[#d8ba91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0f] disabled:cursor-not-allowed disabled:bg-[#3f3f46] disabled:text-[#a1a1aa] sm:px-8"
        >
          {product.inStock ? 'Add to Cart' : 'Sold out'}
        </button>
      </div>
    </div>
  );
};