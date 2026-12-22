import Link from 'next/link';
import { CheckCircle2, Package, ShoppingBag } from 'lucide-react';

export default function OrderSuccessPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#0d0d0f] px-4 py-16 text-white">
      <div className="w-full max-w-xl border border-[#2a2a2d] bg-[#171719] px-6 py-12 text-center sm:px-12">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10">
          <CheckCircle2 size={40} className="text-emerald-400" />
        </div>

        <p className="mt-7 text-[10px] uppercase tracking-[0.3em] text-[#c9a87c]">
          Backum Hills
        </p>

        <h1 className="mt-4 text-3xl text-white sm:text-4xl">
          Thank You for Your Order!
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#a1a1aa]">
          Your order has been placed successfully. Thank you for shopping
          with Backum Hills. We appreciate your trust.
        </p>

        <div className="mt-9 grid gap-3 sm:grid-cols-2">

          <Link
            href="/profile/orders"
            className="flex items-center justify-center gap-2 bg-[#c9a87c] px-5 py-4 text-[10px] font-semibold uppercase tracking-wider text-black transition-colors hover:bg-[#d8ba91]"
          >
            <Package size={15} />
            My Orders
          </Link>

          <Link
            href="/store"
            className="flex items-center justify-center gap-2 border border-[#3f3f46] px-5 py-4 text-[10px] font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#c9a87c] hover:text-[#c9a87c]"
          >
            <ShoppingBag size={15} />
            Continue Shopping
          </Link>

        </div>
      </div>
    </main>
  );
}