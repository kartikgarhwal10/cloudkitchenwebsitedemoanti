'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  UtensilsCrossed,
  FolderTree,
  Tag,
  Gift,
  Users,
  Settings,
  Flame,
  ArrowLeft,
  Menu,
  X,
  LogOut,
  ExternalLink,
  Bell,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useOrders } from '@/context/order-context';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { orders } = useOrders();

  // If on login page, render full width without sidebar
  if (pathname === '/admin/login') {
    return <div className="min-h-screen bg-stone-900">{children}</div>;
  }

  const pendingOrdersCount = orders.filter(
    (o) => o.orderStatus === 'Pending' || o.orderStatus === 'Confirmed' || o.orderStatus === 'Preparing'
  ).length;

  const menuItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    {
      name: 'Orders',
      href: '/admin/orders',
      icon: ShoppingBag,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
      badgeColor: 'bg-brand-orange text-white',
    },
    { name: 'Products & Menu', href: '/admin/products', icon: UtensilsCrossed },
    { name: 'Categories', href: '/admin/categories', icon: FolderTree },
    { name: 'Coupons', href: '/admin/coupons', icon: Tag },
    { name: 'Promo Offers', href: '/admin/offers', icon: Gift },
    { name: 'Customers', href: '/admin/customers', icon: Users },
    { name: 'Kitchen Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col md:flex-row">
      {/* Mobile Top Header */}
      <div className="md:hidden bg-stone-900 text-white p-4 flex items-center justify-between sticky top-0 z-50 border-b border-stone-800">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-brand-orange flex items-center justify-center text-white">
            <Flame className="w-5 h-5 fill-current" />
          </div>
          <span className="font-heading font-black text-lg">Urban Tadka Kitchen Admin</span>
        </div>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-stone-300 hover:text-white"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar for Desktop & Mobile Overlay */}
      <aside
        className={`fixed md:sticky top-0 inset-y-0 left-0 z-40 w-64 bg-stone-900 text-white flex flex-col justify-between p-4 border-r border-stone-800 transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Brand Logo & Tag */}
          <div className="flex items-center justify-between pb-4 border-b border-stone-800 px-2 pt-2">
            <Link href="/admin" className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-orange to-brand-red flex items-center justify-center text-white shadow-md">
                <Flame className="w-5 h-5 fill-current" />
              </div>
              <div>
                <span className="font-heading font-black text-base tracking-tight text-white block">
                  Urban Tadka
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-orange">
                  Admin Dashboard
                </span>
              </div>
            </Link>
          </div>

          {/* Kitchen Live Status Pill */}
          <div className="bg-stone-800/80 rounded-2xl p-3 border border-stone-700/60 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div>
                <p className="text-xs font-bold text-white leading-none">Kitchen Live</p>
                <p className="text-[10px] text-stone-400 mt-0.5">Accepting Orders</p>
              </div>
            </div>
            <span className="text-[10px] font-bold bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">
              Online
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-brand-orange text-white shadow-sm'
                      : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                        item.badgeColor || 'bg-stone-700 text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="pt-4 border-t border-stone-800 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-stone-300 hover:bg-stone-800 hover:text-white transition-colors"
          >
            <div className="flex items-center space-x-2">
              <ExternalLink className="w-4 h-4 text-brand-orange" />
              <span>View Customer Storefront</span>
            </div>
          </Link>

          <button
            onClick={() => router.push('/admin/login')}
            className="w-full flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold text-stone-400 hover:text-rose-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout Session</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  );
}
