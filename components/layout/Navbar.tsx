'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ShoppingBag,
  Search,
  Menu as MenuIcon,
  X,
  Flame,
  PhoneCall,
  Clock,
  Sparkles,
  Percent,
  ShieldCheck,
} from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/lib/utils';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const { itemCount, subtotal, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/menu?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'Offers', href: '/offers', badge: 'DEALS' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Admin', href: '/admin', isSecondary: true },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'glass-nav shadow-card border-b border-stone-200/60 py-3'
            : 'bg-brand-cream/95 py-4 border-b border-stone-200/30'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-orange to-brand-red flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200">
              <Flame className="w-6 h-6 fill-current animate-pulse-subtle" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-heading font-black text-xl tracking-tight text-brand-dark group-hover:text-brand-orange transition-colors">
                  Urban Tadka
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-brand-orange/10 text-brand-orange px-1.5 py-0.5 rounded">
                  Kitchen
                </span>
              </div>
              <p className="text-[10.5px] text-brand-gray-500 font-medium tracking-wide">
                Freshly Made • Delivered With Love
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-2 rounded-full text-sm font-semibold transition-all duration-200 flex items-center space-x-1.5 ${
                    isActive
                      ? 'text-brand-orange bg-brand-orange/10 font-bold'
                      : link.isSecondary
                      ? 'text-brand-gray-500 hover:text-brand-dark hover:bg-stone-100'
                      : 'text-brand-gray-700 hover:text-brand-orange hover:bg-brand-orange/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-[10px] uppercase px-1.5 py-0.2 bg-gradient-to-r from-amber-500 to-brand-orange text-white font-extrabold rounded-full animate-pulse">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Group */}
          <div className="flex items-center space-x-3">
            {/* Search Trigger Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 rounded-full text-brand-gray-700 hover:text-brand-orange hover:bg-brand-orange/10 transition-colors"
              aria-label="Search Menu"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center space-x-2 bg-brand-dark text-white px-4 py-2.5 rounded-full hover:bg-brand-surface transition-all duration-200 shadow-md group"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 text-brand-orange group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold hidden sm:inline-block">Cart</span>
              {itemCount > 0 && (
                <span className="bg-brand-orange text-white text-[11px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Primary Action Button */}
            <Link
              href="/menu"
              className="hidden lg:inline-flex items-center justify-center bg-gradient-to-r from-brand-orange to-brand-red text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-md hover:shadow-glow hover:opacity-95 transition-all duration-200 active:scale-95"
            >
              ORDER NOW
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-brand-dark hover:bg-stone-100 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-stone-200/60 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 animate-slide-up shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold ${
                  pathname === link.href
                    ? 'bg-brand-orange/10 text-brand-orange'
                    : 'text-brand-gray-800 hover:bg-stone-50'
                }`}
              >
                <span>{link.name}</span>
                {link.badge && (
                  <span className="text-xs uppercase px-2 py-0.5 bg-brand-orange text-white font-bold rounded-full">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}

            <div className="pt-3 border-t border-stone-100 flex flex-col space-y-2">
              <Link
                href="/menu"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full bg-gradient-to-r from-brand-orange to-brand-red text-white text-center font-bold py-3 rounded-xl shadow-md"
              >
                ORDER NOW
              </Link>
              <div className="flex items-center justify-center space-x-4 text-xs text-brand-gray-500 pt-2">
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1 text-brand-orange" /> 30-45m Delivery
                </span>
                <span className="flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" /> 100% Fresh
                </span>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Interactive Search Modal Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-floating max-w-xl w-full p-6 border border-stone-200 overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <div className="flex items-center space-x-2 text-brand-orange font-bold">
                <Search className="w-5 h-5" />
                <span className="text-brand-dark font-heading text-lg">Search Fresh Dishes</span>
              </div>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1 text-brand-gray-400 hover:text-brand-dark rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mt-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for biryani, paneer butter masala, momos, combos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full pl-4 pr-12 py-3.5 rounded-xl bg-stone-50 border border-stone-200 text-brand-dark placeholder-brand-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:bg-white text-base"
                />
                <button
                  type="submit"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-brand-orange text-white p-2 rounded-lg hover:bg-brand-orangeHover transition-colors"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>

            <div className="mt-4">
              <p className="text-xs font-bold text-brand-gray-400 uppercase tracking-wider mb-2">
                Popular Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {['Paneer Butter Masala', 'Hyderabadi Biryani', 'Dal Makhani', 'Deluxe Thali', 'Momos', 'Gulab Jamun'].map(
                  (item) => (
                    <button
                      key={item}
                      onClick={() => {
                        router.push(`/menu?search=${encodeURIComponent(item)}`);
                        setIsSearchOpen(false);
                      }}
                      className="text-xs bg-stone-100 hover:bg-brand-orange/10 hover:text-brand-orange text-brand-gray-700 px-3 py-1.5 rounded-full font-medium transition-colors"
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
