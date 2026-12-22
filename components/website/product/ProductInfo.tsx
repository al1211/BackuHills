'use client';

// components/website/product/ProductInfo.tsx
// Product page ka daayein taraf ka hissa: naam, price, colour, size, quantity,
// Add to Cart, Buy it Now, wishlist, aur product ki chhoti jankari.
import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Heart, MessageCircle, Minus, Plus, Ruler, Share2, Star } from 'lucide-react';
import type { StoreProduct } from '@/app/types';
import { COLLECTIONS_DATA, CONTACT_INFO } from '@/data/content';
import { PRODUCT_PAGE } from '@/data/product';
import { useWishlist } from '@/hooks/useWishlist';
import { MAX_QTY, useCart } from '@/components/website/cart/CartProvider';
import { discountPercent, formatPrice } from '@/lib/format';
import { getProductPath } from '@/lib/api/product';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

// Itna ya isse kam stock bacha ho tabhi "Only X left" dikhate hain.
// (Sirf tab dikhta hai jab product mein asli `stock` number likha ho.)
const LOW_STOCK = 10;

interface ProductInfoProps {
  product: StoreProduct;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const cart = useCart();
  const wishlist = useWishlist();
  const sizeGroupRef = useRef<HTMLFieldSetElement>(null);

  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [shareMessage, setShareMessage] = useState('');

  const needsSize = Boolean(product.sizes && product.sizes.length > 0);
  const discount = discountPercent(product);
  const saving =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? product.compareAtPrice - product.price
      : 0;

  const stock = product.stock;
  const showLowStock =
    product.inStock && typeof stock === 'number' && stock > 0 && stock <= LOW_STOCK;
  const maxQty = typeof stock === 'number' ? Math.max(1, Math.min(MAX_QTY, stock)) : MAX_QTY;

  const collectionTitle = COLLECTIONS_DATA.find((c) => c.slug === product.collection)?.title;
  const productUrl = new URL(getProductPath(product), SITE_URL).toString();
  const isWishlisted = wishlist.has(product.id);

  // Size chune bina aage nahi badhne dete
  const validate = () => {
    if (needsSize && !size) {
      setSizeError(true);
      sizeGroupRef.current?.querySelector('input')?.focus();
      return false;
    }
    return true;
  };

  const handleAddToCart = () => {
    if (!validate()) return;
    cart.add(product, { size: size ?? undefined, qty }); // cart drawer apne aap khulta hai
  };

  // "Buy it Now": sirf is product ka order seedha WhatsApp par bhejta hai
  const handleBuyNow = () => {
    if (!validate()) return;
    const message = [
      'Hi Backum Hills, I would like to order:',
      '',
      `${product.title}${size ? ` (Size ${size})` : ''} x${qty} - ${formatPrice(product.price * qty)}`,
      productUrl,
    ].join('\n');
    window.open(
      `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: product.title, url });
        return;
      }
    } catch (error) {
      if ((error as DOMException).name === 'AbortError') return; // user ne band kar diya
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareMessage('Link copied');
    } catch {
      setShareMessage('Copy the link from the address bar');
    }
    window.setTimeout(() => setShareMessage(''), 2500);
  };

  const askQuestionHref = `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(
    `Hi Backum Hills, I have a question about "${product.title}": ${productUrl}`
  )}`;

  const linkAction =
    'inline-flex items-center gap-2 text-sm text-[#a1a1aa] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c] rounded';

  return (
    <div className="space-y-5">
      <p className="text-xs uppercase tracking-[0.2em] text-[#a1a1aa]">Backum Hills</p>

      <h1
        className="text-3xl font-medium leading-tight text-white sm:text-4xl"
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {product.title}
      </h1>

      {product.reviews > 0 && (
        <a
          href="#reviews"
          className="inline-flex items-center gap-1.5 text-sm text-[#a1a1aa] hover:underline"
        >
          <Star className="h-4 w-4 fill-[#c9a87c] text-[#c9a87c]" aria-hidden="true" />
          {product.reviews} {product.reviews === 1 ? 'review' : 'reviews'}
        </a>
      )}

      {/* Price */}
      <div>
        <div className="flex flex-wrap items-baseline gap-x-3">
          <span className="text-2xl font-semibold tabular-nums text-white">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="tabular-nums text-[#71717a] line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        {saving > 0 && (
          <p className="mt-1 text-sm text-[#c9a87c]">
            You save {formatPrice(saving)} ({discount}%)
          </p>
        )}
      </div>

      <p className="leading-relaxed text-[#a1a1aa]">{product.description}</p>

      {/* Colour */}
      {product.colors && product.colors.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-white">
            Colour: <span className="text-[#a1a1aa]">{product.color}</span>
          </p>
          <ul className="flex flex-wrap items-center gap-2">
            {product.colors.map((c) => {
              const isCurrent = c.name === product.color;
              const dot = `block h-7 w-7 rounded-full border border-white/20 ${
                isCurrent ? 'ring-2 ring-[#c9a87c] ring-offset-2 ring-offset-[#0d0d0f]' : ''
              }`;
              return (
                <li key={c.name}>
                  {c.href && !isCurrent ? (
                    <Link
                      href={c.href}
                      title={c.name}
                      aria-label={c.name}
                      className="block rounded-full p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c]"
                    >
                      <span className={dot} style={{ backgroundColor: c.hex }} />
                    </Link>
                  ) : (
                    <span
                      title={c.name}
                      aria-current={isCurrent ? 'true' : undefined}
                      className="block p-0.5"
                    >
                      <span
                        className={dot}
                        style={{ backgroundColor: c.hex }}
                        role="img"
                        aria-label={c.name}
                      />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Size */}
      {needsSize && (
        <fieldset ref={sizeGroupRef}>
          <legend className="mb-2 text-sm text-white">
            Size{size && <span className="text-[#a1a1aa]">: {size}</span>}
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes?.map((s) => (
              <label key={s} className="relative cursor-pointer">
                <input
                  type="radio"
                  name={`size-${product.id}`}
                  value={s}
                  checked={size === s}
                  onChange={() => {
                    setSize(s);
                    setSizeError(false);
                  }}
                  className="peer sr-only"
                />
                <span
                  className={`flex h-10 min-w-12 items-center justify-center rounded-md border px-3 text-sm tabular-nums transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#c9a87c] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#0d0d0f] ${
                    size === s
                      ? 'border-[#c9a87c] bg-[#c9a87c] text-[#0d0d0f]'
                      : sizeError
                      ? 'border-red-500 text-white'
                      : 'border-[#3f3f46] text-white hover:border-[#c9a87c]'
                  }`}
                >
                  {s}
                </span>
              </label>
            ))}
          </div>
          {sizeError && (
            <p role="alert" className="mt-2 text-sm text-red-400">
              Please select a size.
            </p>
          )}
        </fieldset>
      )}

      {/* Size guide, Ask a question, Share */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Link href="/size-guide" className={linkAction}>
          <Ruler className="h-4 w-4" aria-hidden="true" />
          Size Guide
        </Link>
        <a href={askQuestionHref} target="_blank" rel="noreferrer" className={linkAction}>
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Ask a Question
        </a>
        <button type="button" onClick={handleShare} className={`${linkAction} cursor-pointer`}>
          <Share2 className="h-4 w-4" aria-hidden="true" />
          {shareMessage || 'Share'}
        </button>
      </div>

      <hr className="border-[#2a2a2d]" />

      {/* Sirf asli stock number ho tabhi dikhta hai */}
      {showLowStock && (
        <div>
          <p className="text-sm text-white">
            Hurry up! Only <span className="font-semibold text-[#c9a87c]">{stock}</span> left in
            stock.
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#2a2a2d]">
            <div
              className="h-full rounded-full bg-[#c9a87c]"
              style={{ width: `${Math.max(8, ((stock as number) / LOW_STOCK) * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Quantity, Add to Cart, wishlist */}
      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-full border border-[#3f3f46]">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={qty <= 1}
            aria-label="Decrease quantity"
            className="flex h-12 w-11 cursor-pointer items-center justify-center rounded-l-full text-white transition-colors hover:bg-[#2a2a2d] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="w-8 text-center tabular-nums text-white" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
            disabled={qty >= maxQty}
            aria-label="Increase quantity"
            className="flex h-12 w-11 cursor-pointer items-center justify-center rounded-r-full text-white transition-colors hover:bg-[#2a2a2d] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          id="product-add-to-cart"
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="h-12 flex-1 cursor-pointer rounded-full bg-[#c9a87c] px-6 text-sm font-semibold uppercase tracking-wide text-[#0d0d0f] transition-colors hover:bg-[#d8ba91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0f] disabled:cursor-not-allowed disabled:bg-[#3f3f46] disabled:text-[#a1a1aa]"
        >
          {product.inStock ? 'Add to Cart' : 'Sold out'}
        </button>

        <button
          type="button"
          onClick={() => wishlist.toggle(product.id)}
          aria-pressed={isWishlisted}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#3f3f46] text-white transition-colors hover:bg-[#2a2a2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c]"
        >
          <Heart
            className={`h-5 w-5 ${isWishlisted ? 'fill-[#d6264f] text-[#d6264f]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div>
        <button
          type="button"
          onClick={handleBuyNow}
          disabled={!product.inStock}
          className="h-12 w-full cursor-pointer rounded-full bg-[#1f1f22] px-6 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#2a2a2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a87c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0f] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Buy it Now
        </button>
        <p className="mt-2 text-center text-xs text-[#71717a]">
          Buy it Now sends your order on WhatsApp.
        </p>
      </div>

      {/* Trust lines (data/product.ts ke PRODUCT_PAGE se) */}
      <ul className="space-y-2 rounded-xl bg-[#171719] p-4 text-sm text-[#d4d4d8]">
        {PRODUCT_PAGE.trustLines.map((line) => (
          <li key={line} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a87c]" aria-hidden="true" />
            {line}
          </li>
        ))}
      </ul>

      {/* Chhoti jankari */}
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm">
        <dt className="text-white">Available:</dt>
        <dd className={product.inStock ? 'text-emerald-400' : 'text-red-400'}>
          {product.inStock ? 'In stock' : 'Sold out'}
        </dd>

        {product.sku && (
          <>
            <dt className="text-white">SKU:</dt>
            <dd className="text-[#a1a1aa]">{product.sku}</dd>
          </>
        )}
        {product.productType && (
          <>
            <dt className="text-white">Type:</dt>
            <dd className="text-[#a1a1aa]">{product.productType}</dd>
          </>
        )}
        {collectionTitle && (
          <>
            <dt className="text-white">Collections:</dt>
            <dd className="text-[#a1a1aa]">{collectionTitle}</dd>
          </>
        )}
      </dl>
    </div>
  );
};