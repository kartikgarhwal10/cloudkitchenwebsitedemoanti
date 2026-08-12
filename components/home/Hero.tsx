'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Flame,
  ArrowRight,
  Star,
  Clock,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  Heart,
} from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-6 pb-16 md:py-20 lg:py-24 bg-gradient-to-b from-brand-cream via-stone-50 to-brand-cream">
      {/* Ambient background glowing circles */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/20 px-4 py-1.5 rounded-full text-brand-orange text-xs sm:text-sm font-bold tracking-wide animate-pulse-subtle">
              <Flame className="w-4 h-4 fill-current text-brand-orange" />
              <span>Authentic Dum Biryani & Rich Curries</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-brand-dark leading-[1.1]">
              Cravings Deserve <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-brand-orange via-amber-600 to-brand-red bg-clip-text text-transparent">
                Something Better.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-brand-gray-600 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Freshly prepared meals packed with rich Indian flavours, slow-cooked with pure desi ghee and artisanal spices, delivered sizzling hot to your doorstep in 30–45 minutes.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <Link
                href="/menu"
                className="w-full sm:w-auto bg-gradient-to-r from-brand-orange to-brand-red hover:opacity-95 text-white font-heading font-extrabold text-base px-8 py-4 rounded-full shadow-floating hover:shadow-glow transition-all duration-200 flex items-center justify-center space-x-2 group active:scale-95"
              >
                <span>ORDER NOW</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/menu"
                className="w-full sm:w-auto bg-white hover:bg-stone-50 border-2 border-stone-200 text-brand-dark font-heading font-bold text-base px-7 py-3.5 rounded-full transition-all duration-200 flex items-center justify-center space-x-2 shadow-xs active:scale-95"
              >
                <span>EXPLORE FULL MENU</span>
              </Link>
            </div>

            {/* Trust Badges under CTA per PRD Section 13 */}
            <div className="pt-6 border-t border-stone-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-brand-gray-700">
              <div className="flex items-center space-x-1.5 bg-amber-50 border border-amber-200/60 px-3 py-1.5 rounded-full">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-stone-900">4.8 / 5 Rating</span>
                <span className="text-[11px] text-stone-500">(1,200+ Reviews)</span>
              </div>

              <div className="flex items-center space-x-1.5 bg-emerald-50 border border-emerald-200/60 px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span className="font-bold text-stone-900">100% Fresh Ingredients</span>
              </div>

              <div className="flex items-center space-x-1.5 bg-orange-50 border border-orange-200/60 px-3 py-1.5 rounded-full">
                <Clock className="w-4 h-4 text-brand-orange" />
                <span className="font-bold text-stone-900">30–45 Min Express Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column Showcase Visuals */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Circular Backdrop Aura */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-brand-orange/30 via-amber-400/20 to-brand-red/30 rounded-3xl blur-2xl transform -rotate-3" />

              {/* Main Food Photo Frame */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-stone-900 aspect-square">
                <Image
                  src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=1000&auto=format&fit=crop&q=85"
                  alt="Urban Tadka Signature Dishes"
                  fill
                  priority
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Bottom Overlay Info on Main Image */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] uppercase font-bold tracking-wider text-amber-400">
                        Chef's Masterpiece
                      </span>
                      <p className="font-heading font-extrabold text-lg sm:text-xl">
                        Handcrafted Biryanis & Curries
                      </p>
                    </div>
                    <Link
                      href="/menu"
                      className="bg-brand-orange hover:bg-brand-orangeHover text-white p-2.5 rounded-xl shadow transition-transform active:scale-95"
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top Right Floating Paneer Butter Masala Pill */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-floating border border-stone-200 animate-float hidden sm:flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden relative shrink-0">
                  <Image
                    src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&auto=format&fit=crop&q=80"
                    alt="Paneer Butter Masala"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-dark">Paneer Butter Masala</p>
                  <p className="text-[11px] font-extrabold text-brand-orange">₹249 • 4.9 ★</p>
                </div>
              </div>

              {/* Floating Badge 2: Bottom Left Delivery Pill */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-brand-dark/95 backdrop-blur-md text-white rounded-2xl p-3.5 shadow-floating border border-white/10 flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] text-white/70 font-medium">Lightning Fast</p>
                  <p className="text-xs font-extrabold text-white">Delivered in 30-45m</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
