"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuthStore } from "@/store/admin.auth.store";

export default function AdminAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const admin = useAdminAuthStore((state) => state.admin);

  const accessToken = useAdminAuthStore(
    (state) => state.accessToken
  );

  const hydrated = useAdminAuthStore(
    (state) => state._hasHydrated
  );

  const isValidAdmin =
    !!accessToken &&
    !!admin &&
    admin.role === "admin" &&
    admin.isActive;

  useEffect(() => {
    if (hydrated && !isValidAdmin) {
      router.replace("/admin/login");
    }
  }, [hydrated, isValidAdmin, router]);

  if (!hydrated || !isValidAdmin) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#F7F9F8]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#2FCB9F]" />
      </div>
    );
  }

  return <>{children}</>;
} 