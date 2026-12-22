import { Suspense } from 'react';
import { Header } from '@/components/website/Header';
import { Footer } from '@/components/website/Footer';
import WhatsAppButton from '@/components/website/Whatsapp';
import { CartDrawer } from '@/components/website/cart/CartDrawer';

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Suspense
        fallback={
          <div className="h-20 border-b border-white/5 bg-[#0d0d0f]" />
        }
      >
        <Header />
      </Suspense>

      <main className="flex-1">{children}</main>

      <Footer />
      <WhatsAppButton />
      <CartDrawer />
    </>
  );
}