// src/app/types.ts

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  href?: string;
}

export interface ProductItem {
  id: string;
  title: string;
  city: string;
  location: string;
  area: string;
  year: string;
  category: string;
  price: number;
  originalPrice?: number;
  reviews: number;
  colors?: string[];
  description: string;
  imageUrl: string;
  href: string;

}

export interface ProductColor {
  name: string;
  hex: string;
  href?: string;
}

export interface StoreProduct {
  id: string;
  slug: string;
  title: string;
  collection: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  color?: string;
  colors?: ProductColor[];
  sizes?: string[];
  inStock: boolean;
  createdAt: string;
  popularity: number;
  description: string;
  reviews: number;
  href: string;
  variantId?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  rating: number;
  clientName: string;
  location?: string;
  product?: string;
  source?: string;
  avatarUrl?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CollectionItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  productCount: number;
}

export interface GiftCardAmount {
  id: string;
  value: number;
  href?: string;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  iconName: "Search" | "Scissors" | "Sparkles" | "PackageCheck";
}

export type AdminAuthState = {
  accessToken: string | null;
  // baaki properties...
};

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  inStock: boolean;
}

export interface ProductResponse {
  success: boolean;
  message: string;
  data: {
    products: Product[];
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export interface ProductQuery {
  page?: number;
  limit?: number;
  sort?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}










// Store page, filters, quick view aur cart ke liye
export interface StoreProduct {
  id: string;
  slug: string;
  title: string;
  collection: string; // collection slug se milna chahiye, jaise "leather-belts"
  price: number;
  compareAtPrice?: number; // kati hui purani price, isse discount badge banta hai
  images: string[]; // pehli = main photo, doosri = hover par dikhne wali photo
  color?: string; // is product ka colour
  colors?: ProductColor[]; // colour ke dots
  sizes?: string[]; // agar diya, to customer ko size chunna padega
  inStock: boolean;
  createdAt: string; // ISO date, "Date" sort ke liye
  popularity: number; // zyada = zyada bikta hai, "Best selling" sort ke liye
  description: string;
  reviews: number;
  href: string; // main store par path
  variantId?: string; // Shopify variant id, "Checkout on store" ke liye

  // ---- Product page ke liye (sab optional) ----
  sku?: string; // jaise "HE87820"
  productType?: string; // jaise "Leather Belts"
  longDescription?: string[]; // lambi description, har item ek paragraph
  highlights?: string[]; // chhote bullet points
  stock?: number;
  material?: string;
}