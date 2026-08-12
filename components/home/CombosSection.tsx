'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { formatPrice } from '@/lib/utils';
import { VegBadge } from '@/components/common/VegBadge';

interface CombosSectionProps {
  products: Product[];
}

export function CombosSection({ products }: CombosSectionProps) {
  const { addToCart, openCustomizationModal } = useCart();
  const comboProducts = products.filter((p) => p.categoryId === 'cat-combos');

  return (
    <section className="py-16 bg-white border-b border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Great Value Deals</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
              Popular Combos & Feasts
            </h2>
            <p className="text-sm text-brand-gray-600 mt-1">
              Curated complete meals designed for individuals, couples, and family feasts.
            </p>
          </div>

          <Link
            href="/menu/combos"
            className="inline-flex items-center text-brand-orange hover:text-brand-orangeHover font-heading font-bold text-sm mt-3 md:mt-0 group"
          >
            <span>View All Combos</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Combo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {comboProducts.slice(0, 3).map((combo) => (
            <div
              key={combo.id}
              className="bg-brand-cream rounded-3xl p-5 border border-stone-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-4 bg-stone-100">
                  <Image
                    src={combo.image}
                    alt={combo.name}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-brand-dark/90 backdrop-blur-md text-white text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full">
                      {combo.servingInfo}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 mb-1.5">
                  <VegBadge isVeg={combo.isVeg} size="sm" showLabel />
                </div>

                <h3 className="font-heading font-black text-xl text-brand-dark leading-snug">
                  {combo.name}
                </h3>
                <p className="text-xs text-brand-gray-600 mt-1.5 leading-relaxed">
                  {combo.description}
                </p>

                {/* Ingredients / Included items list */}
                <div className="mt-4 pt-3 border-t border-stone-200/80 space-y-1.5">
                  <p className="text-[11px] font-bold text-brand-dark uppercase tracking-wider">
                    What's Inside:
                  </p>
                  <div className="grid grid-cols-2 gap-1 text-[11px] text-brand-gray-600 font-medium">
                    {combo.ingredients.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 truncate">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price and Add CTA */}
              <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-brand-gray-500 font-medium">Combo Price</p>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-xl font-heading font-black text-brand-dark">
                      {formatPrice(combo.discountPrice || combo.price)}
                    </span>
                    {combo.discountPrice && (
                      <span className="text-xs text-stone-400 line-through">
                        {formatPrice(combo.price)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => addToCart(combo)}
                  className="bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition-transform active:scale-95 flex items-center space-x-1.5"
                >
                  <span>ADD COMBO</span>
                  <span>+</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
