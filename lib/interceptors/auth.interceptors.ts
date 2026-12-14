import axios, {
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";

import { useAuthStore } from "@/store/auth.store";
import { useAdminAuthStore } from "@/store/admin.auth.store";
import type { Customer } from "@/store/auth.store";
import type { AdminUser } from "@/store/admin.auth.store";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface RefreshResponse {
  success: boolean;
  data: {
    user: Customer | AdminUser;
    accessToken: string;
  };
}

export const setupAuthInterceptors = (apiClient: AxiosInstance) => {
  let isRefreshing = false;

  let failedQueue: {
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
  }[] = [];

  const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach((promise) => {
      if (error) {
        promise.reject(error);
      } else if (token) {
        promise.resolve(token);
      }
    });

    failedQueue = [];
  };

  const isAdminRoute = () =>
    typeof window !== "undefined" &&
    window.location.pathname.startsWith("/admin");

  const getAccessToken = () => {
    return isAdminRoute()
      ? useAdminAuthStore.getState().accessToken
      : useAuthStore.getState().accessToken;
  };

  const setAccessToken = (
  user: Customer | AdminUser,
  accessToken: string
) => {
  if (user.role === "admin") {
    useAdminAuthStore.getState().setAdminAuth(user, accessToken);
  } else {
    useAuthStore.getState().setAuth(user, accessToken);
  }
};

  const clearCurrentSession = () => {
    if (isAdminRoute()) {
      useAdminAuthStore.getState().clearAdminAuth();
    } else {
      useAuthStore.getState().clearAuth();
    }
  };

  // Request interceptor
  apiClient.interceptors.request.use((config) => {
    const token = getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  });

  // Response interceptor
  apiClient.interceptors.response.use(
    (response) => response,

    async (error) => {
      const originalRequest = error.config as RetryConfig;

      if (
        error.response?.status !== 401 ||
        !originalRequest ||
        originalRequest._retry ||
        originalRequest.url?.includes("/auth/login") ||
        originalRequest.url?.includes("/auth/refresh") ||
        originalRequest.url?.includes("/auth/logout")
      ) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return apiClient(originalRequest);
        });
      }

      isRefreshing = true;

      try {
        const response = await axios.post<RefreshResponse>(
          `${API_BASE_URL}/auth/refresh`,
          {},
          {
            withCredentials: true,
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const { user, accessToken } = response.data.data;

        if (!user.isActive) {
          throw new Error("Your account is inactive.");
        }

        if (
          (isAdminRoute() && user.role !== "admin") ||
          (!isAdminRoute() && user.role !== "customer")
        ) {
          throw new Error("Invalid session for this portal.");
        }

        setAccessToken(user, accessToken);

        processQueue(null, accessToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;

        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        clearCurrentSession();

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
  );
};