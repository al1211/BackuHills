'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/components/website/cart/CartProvider';
import { formatPrice } from '@/lib/format';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';

export default function CartPage() {
  const { lines, count, subtotal, setQty, remove } = useCart();

  const shipping = subtotal >= 5000 ? 0 : 200;
  const total = subtotal + shipping;

  if (lines.length === 0) {
    return (
      <main className="min-h-screen bg-[#0d0d0f] flex items-center   px-4 py-24 text-white">
        <div className="mx-auto flex max-w-xl flex-col items-center text-center">
          <ShoppingBag className="mb-6 h-16 w-16 text-[#c9a87c]" strokeWidth={1} />

          <h1 className="font-serif text-4xl">Your Cart is Empty</h1>

          <p className="mt-4 text-sm text-[#a1a1aa]">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            href="/store"
            className="mt-8 inline-flex items-center gap-3 bg-[#c9a87c] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0d0d0f] transition-colors hover:bg-[#d8ba91]"
          >
            Continue Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0d0d0f] flex items-center px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 border-b border-[#2a2a2d] pb-6">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#c9a87c]">
            Your Selection
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl">
            Shopping Bag
          </h1>

          <p className="mt-3 text-sm text-[#a1a1aa]">
            {count} {count === 1 ? 'Item' : 'Items'} in your bag
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_380px]">

          {/* Cart Items */}
          <section>
            <div className="hidden grid-cols-[1fr_120px_120px] border-b border-[#2a2a2d] pb-4 text-xs uppercase tracking-widest text-[#71717a] sm:grid">
              <span>Product</span>
              <span className="text-center">Quantity</span>
              <span className="text-right">Total</span>
            </div>

            <div className="divide-y divide-[#2a2a2d]">
              {lines.map((line) => (
                <div
                  key={line.key}
                  className="grid gap-5 py-7 sm:grid-cols-[1fr_120px_120px] sm:items-center"
                >
                  {/* Product */}
                  <div className="flex min-w-0 gap-4">
                    <Link
                      href={line.href}
                      className="relative h-28 w-24 shrink-0 overflow-hidden bg-[#171719] sm:h-32 sm:w-28"
                    >
                      {line.image ? (
                        <Image
                          src={line.image}
                          alt={line.title}
                          fill
                          sizes="112px"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <ShoppingBag className="text-[#71717a]" />
                        </div>
                      )}
                    </Link>

                    <div className="flex min-w-0 flex-col justify-center">
                      <Link
                        href={line.href}
                        className="line-clamp-2 font-serif text-lg transition-colors hover:text-[#c9a87c] sm:text-xl"
                      >
                        {line.title}
                      </Link>

                      {line.size && (
                        <p className="mt-2 text-xs text-[#a1a1aa]">
                          Size: {line.size}
                        </p>
                      )}

                      <p className="mt-2 text-sm text-[#c9a87c]">
                        {formatPrice(line.price)}
                      </p>

                      <button
                        type="button"
                        onClick={() => remove(line.key)}
                        className="mt-3 flex w-fit items-center gap-2 text-xs text-[#71717a] transition-colors hover:text-red-400"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-4 sm:justify-center">
                    <span className="text-xs text-[#71717a] sm:hidden">
                      Quantity
                    </span>

                    <div className="flex h-10 items-center border border-[#3f3f46]">
                      <button
                        type="button"
                        onClick={() => setQty(line.key, line.qty - 1)}
                        disabled={line.qty <= 1}
                        aria-label="Decrease quantity"
                        className="flex h-full w-9 items-center justify-center text-white transition-colors hover:bg-[#2a2a2d] disabled:opacity-30"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="w-8 text-center text-sm">
                        {line.qty}
                      </span>

                      <button
                        type="button"
                        onClick={() => setQty(line.key, line.qty + 1)}
                        disabled={line.qty >= 10}
                        aria-label="Increase quantity"
                        className="flex h-full w-9 items-center justify-center text-white transition-colors hover:bg-[#2a2a2d] disabled:opacity-30"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between sm:justify-end">
                    <span className="text-xs text-[#71717a] sm:hidden">
                      Total
                    </span>

                    <span className="text-sm font-medium">
                      {formatPrice(line.price * line.qty)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/store"
              className="mt-6 inline-flex items-center gap-3 text-xs uppercase tracking-widest text-[#a1a1aa] transition-colors hover:text-[#c9a87c]"
            >
              <ArrowLeft size={15} />
              Continue Shopping
            </Link>
          </section>

          {/* Order Summary */}
          <aside className="h-fit border border-[#2a2a2d] bg-[#171719] p-6 sm:p-8">
            <h2 className="font-serif text-2xl">
              Order Summary
            </h2>

            <div className="mt-7 space-y-5 border-b border-[#2a2a2d] pb-6 text-sm">
              <div className="flex justify-between text-[#a1a1aa]">
                <span>Subtotal ({count} items)</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              <div className="flex justify-between text-[#a1a1aa]">
                <span>Shipping</span>
                <span>
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-[#71717a]">
                  Free shipping on orders above ₹5,000.
                </p>
              )}
            </div>

            <div className="flex justify-between py-6">
              <span className="text-sm font-medium">Total</span>
              <span className="text-lg font-semibold text-[#c9a87c]">
                {formatPrice(total)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="flex w-full items-center justify-center gap-3 bg-[#c9a87c] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0d0d0f] transition-colors hover:bg-[#d8ba91]"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </Link>

            <p className="mt-5 text-center text-xs leading-6 text-[#71717a]">
              Secure checkout · Easy ordering · Premium quality
            </p>
          </aside>

        </div>
      </div>
    </main>
  );
}