'use client';

import React from 'react';
import Link from 'next/link';
import { Flame, ArrowRight } from 'lucide-react';
import { Product } from '@/lib/types';
import { ProductCard } from '@/components/common/ProductCard';

interface BestsellerSectionProps {
  products: Product[];
}

export function BestsellerSection({ products }: BestsellerSectionProps) {
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 8);

  return (
    <section className="py-16 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
              <Flame className="w-4 h-4 fill-current" />
              <span>Highest Rated & Loved</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
              Customer Favourites
            </h2>
            <p className="text-sm text-brand-gray-600 mt-1">
              The iconic dishes our foodies order again and again.
            </p>
          </div>

          <Link
            href="/menu"
            className="inline-flex items-center text-brand-orange hover:text-brand-orangeHover font-heading font-bold text-sm mt-3 md:mt-0 group"
          >
            <span>Explore Full Menu</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
