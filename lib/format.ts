
import type { StoreProduct } from '@/app/types';

// 1999 -> "₹1,999"
export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

// Purani aur nayi price se discount %, jaise 44
export const discountPercent = (p: Pick<StoreProduct, 'price' | 'compareAtPrice'>) =>
  p.compareAtPrice && p.compareAtPrice > p.price
    ? Math.round(((p.compareAtPrice - p.price) / p.compareAtPrice) * 100)
    : 0;