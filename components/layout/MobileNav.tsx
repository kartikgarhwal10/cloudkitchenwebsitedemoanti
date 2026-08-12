'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, UtensilsCrossed, Tag, ShoppingBag, Shield } from 'lucide-react';
import { useCart } from '@/context/cart-context';

export function MobileNav() {
  const pathname = usePathname();
  const { itemCount, setIsCartOpen } = useCart();

  // Don't show on admin dashboard
  if (pathname.startsWith('/admin')) {
    return null;
  }

  const items = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Menu', href: '/menu', icon: UtensilsCrossed },
    { name: 'Offers', href: '/offers', icon: Tag, badge: 'DEALS' },
    {
      name: 'Cart',
      icon: ShoppingBag,
      onClick: () => setIsCartOpen(true),
      count: itemCount,
    },
    { name: 'Admin', href: '/admin', icon: Shield },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-stone-200 shadow-floating py-2 px-2">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const isActive = item.href ? pathname === item.href : false;
          const Icon = item.icon;

          if (item.onClick) {
            return (
              <button
                key={item.name}
                onClick={item.onClick}
                className="relative flex flex-col items-center justify-center w-16 py-1 text-brand-gray-600 hover:text-brand-orange transition-colors"
              >
                <div className="relative">
                  <Icon className="w-5 h-5" />
                  {item.count !== undefined && item.count > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-brand-orange text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-sm animate-pulse">
                      {item.count}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-semibold mt-1">{item.name}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.name}
              href={item.href!}
              className={`relative flex flex-col items-center justify-center w-16 py-1 transition-colors ${
                isActive ? 'text-brand-orange font-bold' : 'text-brand-gray-600 hover:text-brand-dark'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                {item.badge && (
                  <span className="absolute -top-1 -right-2 w-2 h-2 bg-brand-red rounded-full ring-2 ring-white" />
                )}
              </div>
              <span className="text-[10px] font-semibold mt-1">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
