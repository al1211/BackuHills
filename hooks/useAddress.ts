"use client";

import { useCallback, useState } from "react";

import {
  createAddress as createAddressAPI,
  getAddresses as getAddressesAPI,
  getAddressById as getAddressByIdAPI,
  updateAddress as updateAddressAPI,
  setDefaultAddress as setDefaultAddressAPI,
  deleteAddress as deleteAddressAPI,
  type Address,
  type AddressPayload,
  type UpdateAddressPayload,
} from "@/lib/api/address";

interface UseAddressReturn {
  addresses: Address[];
  selectedAddress: Address | null;
  loading: boolean;
  error: string | null;

  fetchAddresses: () => Promise<void>;
  fetchAddressById: (id: string) => Promise<Address>;
  addAddress: (payload: AddressPayload) => Promise<Address>;
  editAddress: (
    id: string,
    payload: UpdateAddressPayload
  ) => Promise<Address>;
  changeDefaultAddress: (id: string) => Promise<Address>;
  removeAddress: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useAddress = (): UseAddressReturn => {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getErrorMessage = (err: unknown): string => {
    if (
      typeof err === "object" &&
      err !== null &&
      "response" in err
    ) {
      const response = (
        err as {
          response?: {
            data?: {
              message?: string;
            };
          };
        }
      ).response;

      return response?.data?.message || "Something went wrong.";
    }

    return err instanceof Error ? err.message : "Something went wrong.";
  };

  // Get All Addresses
  const fetchAddresses = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getAddressesAPI();
      setAddresses(response.data.addresses);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  // Get Address By ID
  const fetchAddressById = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await getAddressByIdAPI(id);

      setSelectedAddress(response.data.address);

      return response.data.address;
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Create Address
  const addAddress = useCallback(
    async (payload: AddressPayload) => {
      setLoading(true);
      setError(null);

      try {
        const response = await createAddressAPI(payload);
        const newAddress = response.data.address;

        setAddresses((previous) => {
          const updated = payload.isDefault
            ? previous.map((address) => ({
                ...address,
                isDefault: false,
              }))
            : previous;

          return [...updated, newAddress];
        });

        return newAddress;
      } catch (err) {
        const message = getErrorMessage(err);
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Update Address
  const editAddress = useCallback(
    async (id: string, payload: UpdateAddressPayload) => {
      setLoading(true);
      setError(null);

      try {
        const response = await updateAddressAPI(id, payload);
        const updatedAddress = response.data.address;

        setAddresses((previous) =>
          previous.map((address) =>
            address.id === id ? updatedAddress : address
          )
        );

        setSelectedAddress((previous) =>
          previous?.id === id ? updatedAddress : previous
        );

        return updatedAddress;
      } catch (err) {
        const message = getErrorMessage(err);
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  // Set Default Address
  const changeDefaultAddress = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await setDefaultAddressAPI(id);
      const defaultAddress = response.data.address;

      setAddresses((previous) =>
        previous.map((address) => ({
          ...address,
          isDefault: address.id === defaultAddress.id,
        }))
      );

      setSelectedAddress((previous) =>
        previous?.id === defaultAddress.id ? defaultAddress : previous
      );

      return defaultAddress;
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete Address
  const removeAddress = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);

    try {
      await deleteAddressAPI(id);

      setAddresses((previous) =>
        previous.filter((address) => address.id !== id)
      );

      setSelectedAddress((previous) =>
        previous?.id === id ? null : previous
      );
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Clear Error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    addresses,
    selectedAddress,
    loading,
    error,
    fetchAddresses,
    fetchAddressById,
    addAddress,
    editAddress,
    changeDefaultAddress,
    removeAddress,
    clearError,
  };
};