import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowLeft, Package } from 'lucide-react';

interface OrderDetailsPageProps {
params: Promise<{
id: string;
}>;
}

async function OrderContent({
params,
}: OrderDetailsPageProps) {
const { id } = await params;

return (
<div className="border border-[#2a2a2d] bg-[#171719] px-5 py-16 text-center sm\:px-10">
<Package      size={36}      className="mx-auto text-[#c9a87c]"    />


  <h1 className="mt-5 text-2xl text-white">
    Order Details
  </h1>

  <p className="mt-3 text-sm text-[#a1a1aa]">
    Order ID: {id}
  </p>

  <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#71717a]">
    Order information will appear here once your orders API is connected.
  </p>

  <Link
    href="/profile/orders"
    className="mt-7 inline-flex border border-[#3f3f46] px-6 py-3 text-[10px] font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#c9a87c] hover:text-[#c9a87c]"
  >
    View All Orders
  </Link>
</div>


);
}

export default function OrderDetailsPage({
params,
}: OrderDetailsPageProps) {
return (
<main className="min-h-screen bg-[#0d0d0f] px-4 py-12 text-white sm\:px-6 lg\:px-10">
<div className="mx-auto max-w-5xl">

    <Link
      href="/profile/orders"
      className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#a1a1aa] transition-colors hover:text-[#c9a87c]"
    >
      <ArrowLeft size={15} />
      Back to Orders
    </Link>

    <Suspense
      fallback={
        <div className="border border-[#2a2a2d] bg-[#171719] px-5 py-16 text-center text-sm text-[#a1a1aa]">
          Loading order details...
        </div>
      }
    >
      <OrderContent params={params} />
    </Suspense>

  </div>
</main>


);
}
