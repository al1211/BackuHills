
import { create } from "zustand";
import { persist } from "zustand/middleware";

 export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: "customer";
  isActive: boolean;
  emailVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface AuthState {
  customer: Customer | null;
  accessToken: string | null;
  isAuthenticated: boolean;

  setAuth: (customer: Customer, accessToken: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      customer: null,
      accessToken: null,
      isAuthenticated: false,

      setAuth: (customer, accessToken) =>
        set({
          customer,
          accessToken,
          isAuthenticated: true,
        }),

      clearAuth: () =>
        set({
          customer: null,
          accessToken: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "backum-hills-auth",
    }
  )
);








