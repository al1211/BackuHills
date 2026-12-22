import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Package } from 'lucide-react';
import { formatPrice } from '@/lib/format';

export interface OrderItem {
  id: string;
  productId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  size?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  createdAt: string;
  items: OrderItem[];
}

interface OrderCardProps {
  order: Order;
}

const statusStyles: Record<string, string> = {
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  processing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  shipped: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
  failed: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
};

export default function OrderCard({ order }: OrderCardProps) {
  const status = order.status.toLowerCase();

  const statusClass =
    statusStyles[status] ||
    'bg-[#2a2a2d] text-[#a1a1aa] border-[#3f3f46]';

  return (
    <article className="border border-[#2a2a2d] bg-[#171719] transition-colors hover:border-[#3f3f46]">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2a2a2d] px-5 py-4 sm:px-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#71717a]">
            Order Number
          </p>

          <p className="mt-1 text-sm font-medium text-white">
            #{order.orderNumber}
          </p>
        </div>

        <span
          className={`border px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider ${statusClass}`}
        >
          {order.status}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#71717a]">Order Date</p>

            <p className="mt-1 text-sm text-[#a1a1aa]">
              {formatDate(order.createdAt)}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-[#71717a]">Total Amount</p>

            <p className="mt-1 text-lg font-semibold text-[#c9a87c]">
              {formatPrice(order.totalAmount)}
            </p>
          </div>
        </div>

        {/* Product Images */}
        <div className="mt-6 flex items-center gap-3">
          <div className="flex -space-x-3">
            {order.items.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="relative h-14 w-12 overflow-hidden border-2 border-[#171719] bg-[#2a2a2d]"
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : (
                  <Package className="m-auto h-full w-full p-3 text-[#71717a]" />
                )}
              </div>
            ))}
          </div>

          <p className="text-xs text-[#a1a1aa]">
            {order.items.length} {order.items.length === 1 ? 'Product' : 'Products'}
            {order.items.length > 4 &&
              ` +${order.items.length - 4} more`}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#2a2a2d] pt-5">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-[#71717a]">
              Payment
            </p>

            <p className="mt-1 text-xs capitalize text-[#a1a1aa]">
              {order.paymentStatus}
            </p>
          </div>

          <Link
            href={`/profile/orders/${order.id}`}
            className="inline-flex items-center gap-2 border border-[#3f3f46] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:border-[#c9a87c] hover:text-[#c9a87c]"
          >
            View Details
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}