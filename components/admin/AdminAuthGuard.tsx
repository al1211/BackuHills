
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuthStore } from "@/store/admin.auth.store";
import { getAdminProfile } from "@/lib/auth/admin-auth";

export default function AdminAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const hydrated = useAdminAuthStore(
    (state) => state._hasHydrated
  );

  const [isVerified, setIsVerified] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [retry, setRetry] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!hydrated) return;

    let cancelled = false;

    const verifyAdmin = async () => {
      setIsChecking(true);
      setErrorMessage("");

      try {
        // Backend se admin verify karo.
        // 401 aane par Axios interceptor refresh try karega.
        const verifiedUser = await getAdminProfile();

        if (cancelled) return;

        if (
          verifiedUser.role !== "admin" ||
          !verifiedUser.isActive
        ) {
          throw new Error("Unauthorized admin access.");
        }

        // Refresh interceptor ne agar token update kiya hai,
        // toh Zustand se latest token read karo.
        const latestToken =
          useAdminAuthStore.getState().accessToken;

        if (!latestToken) {
          throw new Error("Admin access token not found.");
        }

        useAdminAuthStore.getState().setAdminAuth(
          verifiedUser,
          latestToken
        );

        setIsVerified(true);
      } catch (error) {
        if (cancelled) return;

        const err = error as {
          response?: {
            status?: number;
          };
          message?: string;
        };

        const status = err.response?.status;

        if (
          status === 401 ||
          status === 403 ||
          err.message?.includes("Unauthorized") ||
          err.message?.includes("inactive")
        ) {
          useAdminAuthStore.getState().clearAdminAuth();
          router.replace("/admin/login");
          return;
        }

        console.error("Admin verification failed:", error);

        setErrorMessage(
          "Unable to verify your admin session. Please try again."
        );
      } finally {
        if (!cancelled) {
          setIsChecking(false);
        }
      }
    };

    verifyAdmin();

    return () => {
      cancelled = true;
    };
  }, [hydrated, retry, router]);

  if (!hydrated || isChecking) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#F7F9F8]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#2FCB9F]" />
      </div>
    );
  }

  if (!isVerified) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-[#F7F9F8]">
        <p className="text-sm text-gray-600">
          {errorMessage || "Admin verification failed."}
        </p>

        <button
          onClick={() => setRetry((prev) => prev + 1)}
          className="rounded-lg bg-[#2FCB9F] px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-[#5FE0BC]"
        >
          Try Again
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
