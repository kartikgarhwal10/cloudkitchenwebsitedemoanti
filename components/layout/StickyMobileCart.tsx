'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/lib/utils';

export function StickyMobileCart() {
  const pathname = usePathname();
  const { itemCount, total, setIsCartOpen } = useCart();

  // Only show on customer facing pages, not in checkout or order success or admin
  if (
    itemCount === 0 ||
    pathname.startsWith('/admin') ||
    pathname === '/checkout' ||
    pathname.startsWith('/order-success') ||
    pathname.startsWith('/track-order')
  ) {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-16 left-3 right-3 z-40 animate-slide-up">
      <button
        onClick={() => setIsCartOpen(true)}
        className="w-full bg-brand-dark text-white rounded-2xl p-3.5 px-4 shadow-floating flex items-center justify-between border border-white/15 active:scale-[0.98] transition-transform"
      >
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-brand-orange text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
            {itemCount}
          </div>
          <div className="text-left">
            <p className="text-xs text-white/70 font-medium leading-none">
              {itemCount} {itemCount === 1 ? 'Item' : 'Items'} added
            </p>
            <p className="text-base font-bold text-white leading-tight mt-0.5">
              {formatPrice(total)}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 bg-brand-orange text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow">
          <span>VIEW CART</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </button>
    </div>
  );
}
