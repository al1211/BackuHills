import apiClient from "@/lib/api/client";
import type {
  Product,
  ProductQuery,
  ProductResponse,
} from "@/app/types";

// Get all products with filters
export const getProducts = async (
  params?: ProductQuery
) => {
  const response = await apiClient.get<ProductResponse>(
    "/products",
    {
      params,
    }
  );

  return response.data;
};

// Get single product by slug
export const getProductBySlug = async (
  productSlug: string
) => {
  const response = await apiClient.get<{
    success: boolean;
    message: string;
    data: {
      product: Product;
    };
  }>(`/products/${productSlug}`);

  return response.data.data.product;
};