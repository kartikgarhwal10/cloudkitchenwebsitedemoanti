'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Category } from '@/lib/types';

interface CategorySectionProps {
  categories: Category[];
}

export function CategorySection({ categories }: CategorySectionProps) {
  return (
    <section className="py-16 bg-white border-y border-stone-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Explore Delicious Variety</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
              What Are You Craving?
            </h2>
          </div>
          <Link
            href="/menu"
            className="inline-flex items-center text-brand-orange hover:text-brand-orangeHover font-heading font-bold text-sm mt-3 md:mt-0 group"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 8 Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu/${cat.slug}`}
              className="group bg-brand-cream hover:bg-white rounded-2xl p-4 border border-stone-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-32 sm:h-36 w-full rounded-xl overflow-hidden mb-3 bg-stone-100">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-108 transition-transform duration-500"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute bottom-2 right-2 text-[10px] font-bold bg-white/90 backdrop-blur-sm text-brand-dark px-2 py-0.5 rounded-md shadow-xs">
                  {cat.itemCount} Dishes
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-brand-dark group-hover:text-brand-orange transition-colors">
                    {cat.name}
                  </h3>
                  <div className="w-6 h-6 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
                <p className="text-xs text-brand-gray-500 line-clamp-1 mt-1 font-medium">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
