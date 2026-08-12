'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Tag, Copy, Check, Sparkles, ArrowRight, Clock, ShieldCheck, Flame } from 'lucide-react';
import { initialCoupons, initialOffers } from '@/lib/data/seed-data';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/context/toast-context';

export default function OffersPage() {
  const { applyCoupon, setIsCartOpen } = useCart();
  const { success } = useToast();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    applyCoupon(code);
    success(`Coupon "${code}" applied to cart!`);

    setTimeout(() => {
      setCopiedCode(null);
    }, 3000);
  };

  return (
    <div className="py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Exclusive Savings & Deals</span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-5xl text-brand-dark tracking-tight">
            Today's Delicious Deals
          </h1>

          <p className="text-sm sm:text-base text-brand-gray-600 font-normal leading-relaxed">
            Feast more and spend less. Copy promo codes with one tap and apply directly to your feast!
          </p>
        </div>

        {/* Featured Big Banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {initialOffers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-3xl p-6 border border-stone-200 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
            >
              <div>
                <div className="relative h-44 w-full rounded-2xl overflow-hidden mb-4 bg-stone-900">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <span className="absolute top-3 left-3 bg-brand-orange text-white text-[10px] uppercase font-black px-2.5 py-1 rounded-full shadow">
                    {offer.badge}
                  </span>
                  <span className="absolute bottom-3 right-3 text-2xl font-heading font-black text-amber-300">
                    {offer.discountText}
                  </span>
                </div>

                <h3 className="font-heading font-black text-xl text-brand-dark leading-tight">
                  {offer.title}
                </h3>
                <p className="text-xs text-brand-gray-600 mt-2 leading-relaxed">
                  {offer.subtitle}
                </p>
                <p className="text-[11px] font-bold text-brand-orange mt-1">
                  {offer.minOrderText}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <div className="border-2 border-dashed border-brand-orange bg-orange-50/50 px-3.5 py-1.5 rounded-xl font-mono font-bold text-xs text-brand-dark tracking-widest flex items-center space-x-1.5">
                  <Tag className="w-3.5 h-3.5 text-brand-orange" />
                  <span>{offer.code}</span>
                </div>

                <button
                  onClick={() => handleCopy(offer.code)}
                  className="bg-brand-dark hover:bg-brand-surface text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-all active:scale-95 flex items-center space-x-1"
                >
                  {copiedCode === offer.code ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>APPLIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>APPLY</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* All Available Coupon Codes Grid */}
        <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-card">
          <div className="flex items-center space-x-2 mb-6">
            <Flame className="w-5 h-5 text-brand-orange" />
            <h2 className="font-heading font-black text-2xl text-brand-dark">
              All Available Promo Vouchers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {initialCoupons.map((c) => (
              <div
                key={c.code}
                className="p-4 rounded-2xl bg-brand-cream border border-stone-200/80 flex items-center justify-between hover:border-brand-orange/50 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-extrabold text-sm text-brand-dark bg-white border border-stone-200 px-2.5 py-0.5 rounded-lg">
                      {c.code}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Active
                    </span>
                  </div>
                  <p className="text-xs text-brand-gray-600 font-medium">{c.description}</p>
                  <p className="text-[10px] text-stone-400">Valid until: {c.expiryDate}</p>
                </div>

                <button
                  onClick={() => handleCopy(c.code)}
                  className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-bold px-4 py-2 rounded-xl shadow transition-transform active:scale-95"
                >
                  {copiedCode === c.code ? 'APPLIED' : 'APPLY'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
