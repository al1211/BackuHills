// data/product-reviews.ts
//
// Product page ke reviews.
//  - productId likhein to review sirf us product par dikhta hai.
//  - productId na likhein to review har product par dikhta hai (jaise brand ke general reviews).
//
// IMPORTANT: neeche ke 3 reviews sirf namoone hain ("TODO" wale). Inki jagah apne ASLI
// customers ke reviews likhein (Google reviews, store ke reviews, WhatsApp par mile reviews, unki ijazat se).
// Nakli reviews mat likhein. Live site par "TODO" wale reviews apne aap chhup jaate hain.

export interface ProductReview {
  id: string;
  productId?: string; // jaise 'western-tooled-black'
  name: string;
  city?: string;
  rating: number; // 1 se 5
  title?: string;
  text: string;
  date?: string; // 'YYYY-MM-DD'
  verified?: boolean; // sirf tab true karein jab sach mein kharidar ho
}

export const REVIEWS_SECTION = {
  title: 'Loved for quality & craftsmanship',
  empty: 'No reviews yet.',
};

export const REVIEWS_DATA: ProductReview[] = [
  {
    id: 'review-1',
    name: 'Customer Name',
    city: 'City',
    rating: 5,
    title: 'TODO: review ka title',
    text: 'TODO: paste a real customer review here.',
    date: '2026-01-01',
    verified: true,
  },
  {
    id: 'review-2',
    name: 'Customer Name',
    city: 'City',
    rating: 5,
    text: 'TODO: paste a real customer review here.',
    date: '2026-01-02',
    verified: true,
  },
  {
    id: 'review-3',
    name: 'Customer Name',
    city: 'City',
    rating: 4,
    text: 'TODO: paste a real customer review here.',
    date: '2026-01-03',
  },
];