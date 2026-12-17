
"use client";

import { useAdminAuthStore } from "@/store/admin.auth.store";

import {
  IconUser,
  IconMail,
  IconPhone,
  IconShieldCheck,
  IconCalendar,
  IconClock,
  IconId,
  IconBuildingStore,
  IconCheck,
  IconSettings,
} from "@tabler/icons-react";

const formatDate = (date?: string) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

const formatDateTime = (date?: string) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function AdminProfilePage() {
  const admin = useAdminAuthStore((state) => state.admin);

  if (!admin) return null;

  const initials = admin.name
    .split(" ")
    .map((word) => word.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-full bg-[#F7F9F8] px-4 py-6 sm:px-6 lg:px-8">

      {/* Page Heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-sm font-medium text-[#2FCB9F]">
            Account Management
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage and view your administrator account information.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5">
          <IconBuildingStore size={19} className="text-[#2FCB9F]" />
          <span className="text-sm font-semibold text-gray-700">
            Backum Hills
          </span>
        </div>
      </div>

      {/* Profile Hero */}
      <div className="mb-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

        <div className="h-32 bg-linear-to-r from-[#173F35] via-[#246B57] to-[#5FE0BC] sm:h-40" />

        <div className="px-5 pb-6 sm:px-8">

          <div className="-mt-12 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">

              {/* Avatar */}
              <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl border-4 border-white bg-[#DDF8EF] text-3xl font-bold text-[#176B52] shadow-md sm:h-28 sm:w-28">
                {initials}
              </div>

              {/* Name */}
              <div className="pb-1">
                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  {admin.name}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {admin.email}
                </p>
              </div>
            </div>

            {/* Status */}
            <div className="flex items-center gap-2 self-start rounded-full border border-green-200 bg-green-50 px-4 py-2 sm:self-auto">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  admin.isActive ? "bg-green-500" : "bg-red-500"
                }`}
              />

              <span
                className={`text-sm font-semibold ${
                  admin.isActive ? "text-green-700" : "text-red-600"
                }`}
              >
                {admin.isActive ? "Active Account" : "Inactive Account"}
              </span>
            </div>

          </div>

          {/* Profile Badges */}
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="flex items-center gap-2 rounded-lg bg-[#E7F9F2] px-3 py-2 text-xs font-semibold text-[#176B52]">
              <IconShieldCheck size={16} />
              Administrator
            </span>

            <span className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600">
              <IconCheck size={16} />
              Backum Hills Team
            </span>
          </div>

        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

        {/* Personal Information */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">

          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#E7F9F2] text-[#229B78]">
              <IconUser size={22} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Personal Information
              </h3>

              <p className="text-xs text-gray-500">
                Your registered account details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            {/* Full Name */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <IconUser size={17} />
                <span className="text-xs font-medium">
                  Full Name
                </span>
              </div>

              <p className="wrap-break-word text-sm font-semibold text-gray-800">
                {admin.name}
              </p>
            </div>

            {/* Email */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <IconMail size={17} />
                <span className="text-xs font-medium">
                  Email Address
                </span>
              </div>

              <p className="break-all text-sm font-semibold text-gray-800">
                {admin.email}
              </p>
            </div>

            {/* Phone */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <IconPhone size={17} />
                <span className="text-xs font-medium">
                  Phone Number
                </span>
              </div>

              <p className="text-sm font-semibold text-gray-800">
                {admin.phone || "Not provided"}
              </p>
            </div>

            {/* Role */}
            <div>
              <div className="mb-2 flex items-center gap-2 text-gray-400">
                <IconShieldCheck size={17} />
                <span className="text-xs font-medium">
                  Account Role
                </span>
              </div>

              <p className="text-sm font-semibold capitalize text-gray-800">
                {admin.role}
              </p>
            </div>

          </div>
        </div>

        {/* Account Overview */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#E7F9F2] text-[#229B78]">
              <IconSettings size={22} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Account Overview
              </h3>

              <p className="text-xs text-gray-500">
                Account summary
              </p>
            </div>
          </div>

          <div className="space-y-5">

            <div>
              <p className="mb-1 text-xs text-gray-400">
                Account Status
              </p>

              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${
                  admin.isActive ? "bg-green-500" : "bg-red-500"
                }`} />

                <p className="text-sm font-semibold text-gray-800">
                  {admin.isActive ? "Active" : "Inactive"}
                </p>
              </div>
            </div>

            <div>
              <p className="mb-1 text-xs text-gray-400">
                Email Verification
              </p>

              <p className="text-sm font-semibold text-gray-800">
                {admin.emailVerifiedAt
                  ? "Verified"
                  : "Not verified"}
              </p>
            </div>

            <div>
              <p className="mb-1 text-xs text-gray-400">
                Administrator ID
              </p>

              <p className="break-all font-mono text-xs font-medium text-gray-700">
                {admin.id}
              </p>
            </div>

          </div>
        </div>

        {/* Account Activity */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-3">

          <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#E7F9F2] text-[#229B78]">
              <IconClock size={22} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                Account Activity
              </h3>

              <p className="text-xs text-gray-500">
                Important account dates
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gray-100 text-gray-500">
                <IconCalendar size={20} />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Account Created
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {formatDate(admin.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gray-100 text-gray-500">
                <IconClock size={20} />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Last Account Update
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {formatDateTime(admin.updatedAt)}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Footer Note */}
      <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#D5F1E6] bg-[#EAF9F2] p-4">
        <IconId
          size={20}
          className="mt-0.5 shrink-0 text-[#229B78]"
        />

        <p className="text-xs leading-6 text-gray-600">
          Your account information is managed securely by Backum Hills.
          For changes to your personal information or account access,
          contact your system administrator.
        </p>
      </div>

    </div>
  );
}
