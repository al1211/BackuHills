import apiClient from "@/lib/api/client";

// Address type
export type AddressType = "home" | "work";

// Address interface
export interface Address {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2: string | null;
  landmark: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  addressType: AddressType;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

// Create address payload
export interface AddressPayload {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  addressType: AddressType;
  isDefault?: boolean;
}

// Update address payload
export type UpdateAddressPayload = Partial<AddressPayload>;

// API response interfaces
interface AddressResponse {
  success: boolean;
  message: string;
  data: {
    address: Address;
  };
}

interface AddressesResponse {
  success: boolean;
  message: string;
  data: {
    addresses: Address[];
  };
}

interface DeleteAddressResponse {
  success: boolean;
  message: string;
  data: null;
}

// 1. Create Address
export const createAddress = async (payload: AddressPayload) => {
  const response = await apiClient.post<AddressResponse>(
    "/addresses",
    payload
  );

  return response.data;
};

// 2. Get All Addresses
export const getAddresses = async () => {
  const response = await apiClient.get<AddressesResponse>("/addresses");

  return response.data;
};

// 3. Get Address By ID
export const getAddressById = async (id: string) => {
  const response = await apiClient.get<AddressResponse>(
    `/addresses/${id}`
  );

  return response.data;
};

// 4. Update Address
export const updateAddress = async (
  id: string,
  payload: UpdateAddressPayload
) => {
  const response = await apiClient.patch<AddressResponse>(
    `/addresses/${id}`,
    payload
  );

  return response.data;
};

// 5. Set Default Address
export const setDefaultAddress = async (id: string) => {
  const response = await apiClient.patch<AddressResponse>(
    `/addresses/${id}/default`
  );

  return response.data;
};

// 6. Delete Address
export const deleteAddress = async (id: string) => {
  const response = await apiClient.delete<DeleteAddressResponse>(
    `/addresses/${id}`
  );

  return response.data;
};