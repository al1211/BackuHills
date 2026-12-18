import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Barlow } from "next/font/google";

import { CartProvider } from "@/components/website/cart/CartProvider";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-barlow",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Backum Hills | Genuine Leather Belts, Bags & Accessories",
    template: "%s | Backum Hills",
  },

  description:
    "Backum Hills makes genuine leather belts, bags and travel essentials. Handcrafted, built to last, and delivered across India.",

  openGraph: {
    type: "website",
    siteName: "Backum Hills",
    locale: "en_IN",
    title: "Backum Hills | Genuine Leather Belts, Bags & Accessories",
    description:
      "Genuine leather belts, bags and travel essentials, handcrafted to last for years.",
    images: [
      {
        url: "/icon.png",
        width: 1200,
        height: 630,
        alt: "Backum Hills",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0f",
};

export default function WebsiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
   <div
  className={`${serif.variable} ${sans.variable} flex min-h-screen flex-col bg-[#0d0d0f] text-[#ececeb] font-sans selection:bg-[#c5a880] selection:text-black`}
>
  <CartProvider>{children}</CartProvider>
</div>
  );
}