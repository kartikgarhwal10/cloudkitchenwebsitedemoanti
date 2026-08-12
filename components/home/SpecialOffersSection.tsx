'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Tag, Copy, Check, Sparkles, ArrowRight, Percent } from 'lucide-react';
import { Offer } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/context/toast-context';

interface SpecialOffersSectionProps {
  offers: Offer[];
}

export function SpecialOffersSection({ offers }: SpecialOffersSectionProps) {
  const { applyCoupon, setIsCartOpen } = useCart();
  const { success } = useToast();
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const handleCopyAndApply = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    applyCoupon(code);
    success(`Promo code "${code}" copied & applied to cart!`);

    setTimeout(() => {
      setCopiedCode(null);
    }, 3000);
  };

  return (
    <section className="py-16 bg-white border-b border-stone-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
              <Percent className="w-4 h-4" />
              <span>Exclusive Savings</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
              Today's Delicious Deals
            </h2>
            <p className="text-sm text-brand-gray-600 mt-1">
              Apply code at checkout or copy with a single tap.
            </p>
          </div>

          <Link
            href="/offers"
            className="inline-flex items-center text-brand-orange hover:text-brand-orangeHover font-heading font-bold text-sm mt-3 md:mt-0 group"
          >
            <span>View All Deals</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3 Offer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-brand-cream rounded-3xl p-6 border border-stone-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Background gradient pill decoration */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-black uppercase tracking-wider bg-brand-dark text-white px-3 py-1 rounded-full shadow-xs">
                    {offer.badge}
                  </span>
                  <span className="text-xl font-heading font-black text-brand-orange">
                    {offer.discountText}
                  </span>
                </div>

                <h3 className="font-heading font-black text-xl text-brand-dark leading-snug">
                  {offer.title}
                </h3>
                <p className="text-xs text-brand-gray-600 mt-2 leading-relaxed">
                  {offer.subtitle}
                </p>
                <p className="text-[11px] font-semibold text-brand-gray-400 mt-1">
                  {offer.minOrderText}
                </p>
              </div>

              {/* Coupon Box & Action */}
              <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-between">
                <div className="border border-dashed border-brand-orange bg-white px-3 py-1.5 rounded-xl font-mono font-bold text-xs text-brand-dark tracking-wider flex items-center space-x-1.5">
                  <Tag className="w-3.5 h-3.5 text-brand-orange" />
                  <span>{offer.code}</span>
                </div>

                <button
                  onClick={() => handleCopyAndApply(offer.code)}
                  className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-bold px-4 py-2 rounded-xl shadow transition-all active:scale-95 flex items-center space-x-1"
                >
                  {copiedCode === offer.code ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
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
      </div>
    </section>
  );
}
