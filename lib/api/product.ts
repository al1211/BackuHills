// import apiClient from "@/lib/api/client";
// import type {
//   Product,
//   ProductQuery,
//   ProductResponse,
// } from "@/app/types";

// // Get all products with filters
// export const getProducts = async (
//   params?: ProductQuery
// ) => {
//   const response = await apiClient.get<ProductResponse>(
//     "/products",
//     {
//       params,
//     }
//   );

//   return response.data;
// };

// // Get single product by slug
// export const getProductBySlug = async (
//   productSlug: string
// ) => {
//   const response = await apiClient.get<{
//     success: boolean;
//     message: string;
//     data: {
//       product: Product;
//     };
//   }>(`/products/${productSlug}`);

//   return response.data.data.product;
// };



import type { StoreProduct } from '@/app/types';
import { PRODUCTS_DATA } from '@/data/product';

export function getAllProducts(): StoreProduct[] {
  return PRODUCTS_DATA;
}

export function getProductBySlug(slug: string): StoreProduct | undefined {
  return PRODUCTS_DATA.find((p) => p.slug === slug);
}

export function getProductById(id: string): StoreProduct | undefined {
  return PRODUCTS_DATA.find((p) => p.id === id);
}

// Next.js ko batane ke liye ki kaun-kaun se product pages banane hain
export function getAllSlugs(): string[] {
  return PRODUCTS_DATA.map((p) => p.slug);
}

// "You may also like": usi collection ke dusre products, jo zyada bikte hain wo pehle
export function getRelatedProducts(product: StoreProduct, limit = 4): StoreProduct[] {
  return PRODUCTS_DATA.filter((p) => p.id !== product.id && p.collection === product.collection)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit);
}

// Is website par product ka page. Folder app/(website)/(store)/product hai, isliye /product/...
export const getProductPath = (product: Pick<StoreProduct, 'slug'>) => `/product/${product.slug}`;