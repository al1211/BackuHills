import apiClient from "@/lib/api/client";

export interface CartProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  pricePaise: number;
  compareAtPricePaise: number | null;
  sizes: string[];
  stock: number;
  status: string;
}

export interface CartItem {
  id: string;
  cartId: string;
  productId: string;
  quantity: number;
  size: string | null;
  product: CartProduct;
  unitPricePaise: number;
  totalPricePaise: number;
  availableStock: number;
  isAvailable: boolean;
}

interface CartResponse {
  success: boolean;
  message: string;
  data: {
    cart: {
      id: string;
      userId: string;
      items: CartItem[];
    };
  };
}

interface CartItemResponse {
  success: boolean;
  message: string;
  data: {
    item: {
      id: string;
      cartId: string;
      productId: string;
      quantity: number;
      size: string | null;
    };
  };
}

// Get Cart
export const getCart = async () => {
  const response = await apiClient.get<CartResponse>("/cart");
  return response.data.data.cart;
};

// Add Cart Item
export const addCartItem = async (data: {
  productId: string;
  quantity: number;
  size?: string;
}) => {
  const response = await apiClient.post<CartItemResponse>(
    "/cart/items",
    data
  );

  return response.data;
};

// Update Quantity
export const updateCartItem = async (
  itemId: string,
  quantity: number
) => {
  const response = await apiClient.patch<CartItemResponse>(
    `/cart/items/${itemId}`,
    { quantity }
  );

  return response.data;
};

// Remove Cart Item
export const removeCartItem = async (itemId: string) => {
  const response = await apiClient.delete(`/cart/items/${itemId}`);
  return response.data;
};

// Clear Cart
export const clearCartApi = async () => {
  const response = await apiClient.delete("/cart");
  return response.data;
};