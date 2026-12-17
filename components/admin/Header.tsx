
"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  IconBell,
  IconSearch,
  IconChevronDown,
  IconUser,
  IconLogout,
} from "@tabler/icons-react";

import MenuButton from "./MenuButton";
import apiClient from "@/lib/api/client";
import { useAdminAuthStore } from "@/store/admin.auth.store";

const titleFrom = (path: string) => {
  const seg = path.split("/").filter(Boolean)[0] || "dashboard";
  return seg.charAt(0).toUpperCase() + seg.slice(1);
};

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const title = titleFrom(pathname);

  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const admin = useAdminAuthStore((state) => state.admin);
  const clearAdminAuth = useAdminAuthStore(
    (state) => state.clearAdminAuth
  );

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await apiClient.post("/auth/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      clearAdminAuth();
      router.replace("/admin/login");
    }
  };

  return (
    <header className="flex items-center gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6">
      <MenuButton />

      <h1 className="truncate text-lg font-bold text-gray-900">
        {title}
      </h1>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <label className="hidden items-center gap-2 rounded-lg border border-gray-200 bg-[#F7F9F8] px-3 py-2 text-sm text-gray-500 focus-within:border-[#5FE0BC] sm:flex">
          <IconSearch size={18} />

          <input
            type="search"
            placeholder="Search..."
            className="w-40 bg-transparent text-gray-800 placeholder:text-gray-400 focus:outline-none lg:w-64"
          />
        </label>

        <button
          type="button"
          aria-label="Search"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 sm:hidden"
        >
          <IconSearch size={22} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100"
        >
          <IconBell size={22} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#2FCB9F]" />
        </button>

        {/* Admin Profile Dropdown */}
        {admin && (
          <div
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              className="flex items-center gap-2 rounded-xl px-2 py-1.5 transition hover:bg-gray-100"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#5FE0BC] text-sm font-bold text-gray-900">
                {admin.name.charAt(0).toUpperCase()}
              </span>

              <span className="hidden text-sm font-semibold text-gray-800 lg:block">
                {admin.name}
              </span>

              <IconChevronDown
                size={16}
                className={`hidden text-gray-500 transition-transform lg:block ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
                <div className="border-b border-gray-100 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-900">
                    {admin.name}
                  </p>

                  <p className="mt-1 truncate text-xs text-gray-500">
                    {admin.email}
                  </p>

                  <span className="mt-2 inline-block rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-600">
                    Administrator
                  </span>
                </div>

                <div className="p-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      router.push("/admin/profile");
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 transition hover:bg-gray-100"
                  >
                    <IconUser size={18} />
                    My Profile
                  </button>

                  <button
                    type="button"
                    disabled={isLoggingOut}
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    <IconLogout size={18} />
                    {isLoggingOut ? "Logging out..." : "Logout"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
