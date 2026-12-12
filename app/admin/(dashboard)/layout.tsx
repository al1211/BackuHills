import { Geist, Geist_Mono } from "next/font/google";

import SideBar from "@/components/admin/SideBar";
import Header from "@/components/admin/Header";
import MobileNavProvider from "@/components/admin/MobileNavBar";
import AdminAuthGuard from "@/components/admin/AdminAuthGuard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#F7F9F8] font-sans`}
    >
      <AdminAuthGuard>
        <MobileNavProvider>
          <div className="grid h-dvh grid-cols-1 grid-rows-[auto_1fr] md:grid-cols-[16rem_minmax(0,1fr)]">
            <SideBar />
            <Header />

            <main className="overflow-y-auto bg-[#F7F9F8]">
              {children}
            </main>
          </div>
        </MobileNavProvider>
      </AdminAuthGuard>
    </div>
  );
}