'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Flame, Sparkles, Truck, Tag, ArrowRight } from 'lucide-react';

const announcements = [
  {
    icon: Flame,
    text: '🔥 FREE DELIVERY ON ORDERS ABOVE ₹499',
    ctaText: 'ORDER NOW',
    link: '/menu',
  },
  {
    icon: Tag,
    text: '🎉 USE CODE "FIRST100" FOR FLAT ₹100 OFF ON 1ST ORDER',
    ctaText: 'CLAIM OFFER',
    link: '/offers',
  },
  {
    icon: Truck,
    text: '⚡ SUPERFAST 30–45 MINS HOT & FRESH DELIVERY',
    ctaText: 'EXPLORE MENU',
    link: '/menu',
  },
];

export function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = announcements[currentIndex];
  const Icon = current.icon;

  return (
    <div className="bg-brand-dark text-white text-xs font-semibold py-2 px-4 border-b border-white/10 relative overflow-hidden z-30">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left decoration */}
        <div className="hidden sm:flex items-center space-x-2 text-amber-400">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span className="text-[11px] uppercase tracking-wider text-white/70">
            Urban Tadka Kitchen • Jaipur
          </span>
        </div>

        {/* Center Rotating Message */}
        <div className="flex-1 flex items-center justify-center space-x-2 text-center transition-all duration-500">
          <span className="text-amber-400 animate-bounce">
            <Icon className="w-3.5 h-3.5 inline-block" />
          </span>
          <span className="tracking-wide">{current.text}</span>
          <Link
            href={current.link}
            className="hidden md:inline-flex items-center text-brand-orange hover:text-white underline underline-offset-2 ml-2 transition-colors"
          >
            {current.ctaText}
            <ArrowRight className="w-3 h-3 ml-0.5" />
          </Link>
        </div>

        {/* Right Help / Direct Call */}
        <div className="hidden sm:flex items-center space-x-3 text-white/70 text-[11px]">
          <span>Kitchen: 11 AM – 11:30 PM</span>
        </div>
      </div>
    </div>
  );
}
