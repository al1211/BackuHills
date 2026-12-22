import Link from 'next/link';
import { ArrowLeft, Package, ShoppingBag } from 'lucide-react';

export default function MyOrdersPage() {
  // Backend Order API connect hone ke baad yahan orders fetch honge.
  const orders = [];

  return (
    <main className="min-h-screen bg-[#0d0d0f] flex items-center justify-between px-4 py-12 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Back to Profile */}
        <Link
          href="/profile"
          className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#a1a1aa] transition-colors hover:text-[#c9a87c]"
        >
          <ArrowLeft size={15} />
          Back to Profile
        </Link>

        {/* Page Heading */}
        <div className="mb-10 border-b border-[#2a2a2d] pb-6">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#c9a87c]">
            Your Account
          </p>

          <h1 className="mt-3 text-3xl text-white sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-3 text-sm text-[#a1a1aa]">
            Track and manage all your purchases.
          </p>
        </div>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-6">
            {/* OrderCard components will render here after API integration */}
          </div>
        ) : (
          <div className="flex min-h-[350px] flex-col items-center justify-center border border-[#2a2a2d] bg-[#171719] px-5 py-12 text-center">

            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#2a2a2d]">
              <Package size={28} className="text-[#c9a87c]" />
            </div>

            <h2 className="text-xl text-white">
              No Orders Yet
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-[#a1a1aa]">
              You haven't placed any orders yet. Explore our collection
              and find something you love.
            </p>

            <Link
              href="/store"
              className="mt-7 inline-flex items-center gap-2 bg-[#c9a87c] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-black transition-colors hover:bg-[#d8ba91]"
            >
              <ShoppingBag size={15} />
              Explore Collection
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}