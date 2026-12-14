import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: "admin";
  isActive: boolean;
  emailVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

interface AdminAuthState {
  admin: AdminUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  _hasHydrated: boolean;

  setAdminAuth: (admin: AdminUser, accessToken: string) => void;
  clearAdminAuth: () => void;
  setHasHydrated: (state: boolean) => void;
}

export const useAdminAuthStore = create<AdminAuthState>()(
  persist(
    (set) => ({
      admin: null,
      accessToken: null,
      isAuthenticated: false,
      _hasHydrated: false,

      setAdminAuth: (admin, accessToken) =>
        set({
          admin,
          accessToken,
          isAuthenticated: true,
        }),

      clearAdminAuth: () =>
        set({
          admin: null,
          accessToken: null,
          isAuthenticated: false,
        }),

      setHasHydrated: (state) =>
        set({
          _hasHydrated: state,
        }),
    }),
    {
      name: "backum-hills-admin-auth",

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);