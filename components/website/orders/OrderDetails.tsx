import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  MapPin,
  Package,
  CreditCard,
  Truck,
} from 'lucide-react';
import { formatPrice } from '@/lib/format';
import type { Order } from './OrderCard';

interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

interface OrderDetailsProps {
  order: Order;
  shippingAddress: ShippingAddress;
}

const statusStyles: Record<string, string> = {
  pending: 'text-amber-400',
  confirmed: 'text-blue-400',
  processing: 'text-blue-400',
  shipped: 'text-purple-400',
  delivered: 'text-emerald-400',
  cancelled: 'text-red-400',
  failed: 'text-red-400',
};

export default function OrderDetails({
  order,
  shippingAddress,
}: OrderDetailsProps) {
  const status = order.status.toLowerCase();

  const statusColor = statusStyles[status] || 'text-[#a1a1aa]';

  return (
    <div className="space-y-8">

      {/* Back Button */}
      <Link
        href="/profile/orders"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#a1a1aa] transition-colors hover:text-[#c9a87c]"
      >
        <ArrowLeft size={15} />
        Back to Orders
      </Link>

      {/* Order Header */}
      <div className="flex flex-wrap items-start justify-between gap-5 border-b border-[#2a2a2d] pb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#71717a]">
            Order Details
          </p>

          <h1 className="mt-2 text-2xl text-white sm:text-3xl">
            #{order.orderNumber}
          </h1>

          <p className="mt-2 text-sm text-[#a1a1aa]">
            Placed on{' '}
            {new Intl.DateTimeFormat('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            }).format(new Date(order.createdAt))}
          </p>
        </div>

        <span className={`text-sm font-medium capitalize ${statusColor}`}>
          {order.status}
        </span>
      </div>

      {/* Products */}
      <section className="border border-[#2a2a2d] bg-[#171719] p-5 sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <Package className="text-[#c9a87c]" size={19} />

          <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-white">
            Ordered Products
          </h2>
        </div>

        <div className="divide-y divide-[#2a2a2d]">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center gap-4 py-5 first:pt-0 last:pb-0"
            >
              <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#2a2a2d]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                ) : (
                  <Package className="m-auto h-full w-full p-6 text-[#71717a]" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm text-white">
                  {item.title}
                </h3>

                {item.size && (
                  <p className="mt-1 text-xs text-[#71717a]">
                    Size: {item.size}
                  </p>
                )}

                <p className="mt-2 text-xs text-[#a1a1aa]">
                  Quantity: {item.quantity}
                </p>
              </div>

              <p className="text-sm font-medium text-[#c9a87c]">
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Shipping Address */}
      <section className="border border-[#2a2a2d] bg-[#171719] p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <MapPin className="text-[#c9a87c]" size={19} />

          <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-white">
            Shipping Address
          </h2>
        </div>

        <div className="space-y-2 text-sm text-[#a1a1aa]">
          <p className="font-medium text-white">
            {shippingAddress.fullName}
          </p>

          <p>{shippingAddress.addressLine1}</p>

          {shippingAddress.addressLine2 && (
            <p>{shippingAddress.addressLine2}</p>
          )}

          <p>
            {shippingAddress.city}, {shippingAddress.state} -{' '}
            {shippingAddress.postalCode}
          </p>

          <p>{shippingAddress.country}</p>

          <p>Phone: {shippingAddress.phone}</p>
        </div>
      </section>

      {/* Payment & Summary */}
      <div className="grid gap-6 md:grid-cols-2">

        {/* Payment */}
        <section className="border border-[#2a2a2d] bg-[#171719] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <CreditCard className="text-[#c9a87c]" size={19} />

            <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-white">
              Payment Information
            </h2>
          </div>

          <p className="text-xs text-[#71717a]">
            Payment Status
          </p>

          <p className="mt-2 text-sm capitalize text-white">
            {order.paymentStatus}
          </p>
        </section>

        {/* Order Summary */}
        <section className="border border-[#2a2a2d] bg-[#171719] p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <Truck className="text-[#c9a87c]" size={19} />

            <h2 className="text-sm font-medium uppercase tracking-[0.15em] text-white">
              Order Summary
            </h2>
          </div>

          <div className="flex items-center justify-between border-t border-[#2a2a2d] pt-4">
            <span className="text-sm text-[#a1a1aa]">
              Total Amount
            </span>

            <span className="text-lg font-semibold text-[#c9a87c]">
              {formatPrice(order.totalAmount)}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}