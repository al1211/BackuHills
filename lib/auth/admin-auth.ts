import apiClient from "@/lib/api/client";
import {
  AdminUser,
  useAdminAuthStore,
} from "@/store/admin.auth.store";

interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: AdminUser;
    accessToken: string;
  };
}

export const adminLogin = async (
  email: string,
  password: string
) => {
  try {
    const response = await apiClient.post<LoginResponse>(
      "/auth/login",
      {
        email,
        password,
      }
    );

    const { user, accessToken } = response.data.data;

    if (user.role !== "admin") {
      throw new Error("You are not authorized as an admin.");
    }

    if (!user.isActive) {
      throw new Error("Your admin account is inactive.");
    }

    // Save admin session
    useAdminAuthStore.getState().setAdminAuth(
      user,
      accessToken
    );

    return {
      user,
      accessToken,
    };
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.startsWith("You are not")
    ) {
      throw error;
    }

    const message =
      (
        error as {
          response?: {
            data?: {
              message?: string;
            };
          };
        }
      ).response?.data?.message || "Admin login failed.";

    throw new Error(message);
  }
};