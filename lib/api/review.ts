// lib/api/review.ts
// Reviews lene ki EK jagah. Baad mein API lagao to sirf yahan badalna hoga.
import { REVIEWS_DATA, type ProductReview } from '@/data/productReview';

// Is product ke reviews + wo reviews jo har product par dikhte hain.
// Live site par "TODO" wale namoone reviews nahi dikhte.
export function getReviewsForProduct(productId: string): ProductReview[] {
  const isProduction = process.env.NODE_ENV === 'production';
  return REVIEWS_DATA.filter((r) => !r.productId || r.productId === productId).filter(
    (r) => !(isProduction && r.text.trim().startsWith('TODO'))
  );
}

export function getAverageRating(reviews: ProductReview[]): number {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}