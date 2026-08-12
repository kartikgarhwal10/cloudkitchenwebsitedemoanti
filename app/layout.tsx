import type { Metadata } from 'next';
import './globals.css';
import { ToastProvider } from '@/context/toast-context';
import { CartProvider } from '@/context/cart-context';
import { OrderProvider } from '@/context/order-context';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { StickyMobileCart } from '@/components/layout/StickyMobileCart';
import { Footer } from '@/components/layout/Footer';
import { ProductCustomizationModal } from '@/components/common/ProductCustomizationModal';
import { CartDrawer } from '@/components/common/CartDrawer';
import { WhatsAppButton } from '@/components/common/WhatsAppButton';

export const metadata: Metadata = {
  title: 'Urban Tadka Kitchen | Freshly Made. Delivered With Love.',
  description:
    'Premium cloud kitchen serving authentic Dum Biryanis, rich North Indian Curries, Tandoori Delights, and Combos in Jaipur. Fast 30–45 mins contactless delivery.',
  keywords: [
    'cloud kitchen',
    'food delivery',
    'biryani jaipur',
    'paneer butter masala',
    'online food order',
    'urban tadka kitchen',
    'north indian food',
  ],
  authors: [{ name: 'Urban Tadka Kitchen' }],
  openGraph: {
    title: 'Urban Tadka Kitchen | Premium Food Ordering',
    description: 'Freshly prepared meals packed with flavour, delivered straight to your doorstep.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Urban Tadka Kitchen',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-brand-cream text-brand-dark flex flex-col antialiased selection:bg-brand-orange selection:text-white">
        <ToastProvider>
          <CartProvider>
            <OrderProvider>
              <AnnouncementBar />
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />

              {/* Global Floating & Modal UI Elements */}
              <StickyMobileCart />
              <MobileNav />
              <WhatsAppButton />
              <ProductCustomizationModal />
              <CartDrawer />
            </OrderProvider>
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
