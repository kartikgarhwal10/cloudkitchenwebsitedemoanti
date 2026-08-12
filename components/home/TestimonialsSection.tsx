import React from 'react';
import Image from 'next/image';
import { Star, CheckCircle, Heart, Quote } from 'lucide-react';
import { Review } from '@/lib/types';

interface TestimonialsSectionProps {
  reviews: Review[];
}

export function TestimonialsSection({ reviews }: TestimonialsSectionProps) {
  return (
    <section className="py-16 bg-brand-cream border-b border-stone-200/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Rating Breakdown Top Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider mb-2">
              <Heart className="w-4 h-4 fill-current" />
              <span>Real Customer Stories</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark tracking-tight">
              Loved By Jaipur's Food Lovers
            </h2>
            <p className="text-sm text-brand-gray-600 mt-2">
              Discover why over 10,000+ happy foodies trust Urban Tadka Kitchen for their daily lunches, midnight cravings, and weekend parties.
            </p>
          </div>

          {/* Rating Summary Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-stone-200 shadow-card flex items-center justify-between">
            <div className="text-center pr-6 border-r border-stone-200">
              <div className="font-heading font-black text-4xl text-brand-dark">4.8</div>
              <div className="flex items-center justify-center space-x-0.5 text-amber-400 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-[11px] text-brand-gray-500 font-bold mt-1">1,240+ Ratings</p>
            </div>

            <div className="flex-1 pl-6 space-y-1.5 text-xs font-bold text-stone-700">
              <div className="flex items-center space-x-2">
                <span>5★</span>
                <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-[88%]" />
                </div>
                <span className="text-stone-400 text-[10px]">88%</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>4★</span>
                <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full w-[9%]" />
                </div>
                <span className="text-stone-400 text-[10px]">9%</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>3★</span>
                <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full w-[3%]" />
                </div>
                <span className="text-stone-400 text-[10px]">3%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-stone-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                {/* Quote Icon watermark */}
                <Quote className="w-8 h-8 text-stone-200 mb-2 group-hover:text-brand-orange/30 transition-colors" />

                {/* Stars */}
                <div className="flex items-center space-x-1 text-amber-400 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-brand-gray-700 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Customer Author Row */}
              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center space-x-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-stone-200 shrink-0">
                  {rev.avatar ? (
                    <Image
                      src={rev.avatar}
                      alt={rev.customerName}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  ) : (
                    <div className="w-full h-full bg-brand-orange text-white flex items-center justify-center font-bold text-sm">
                      {rev.customerName[0]}
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center space-x-1">
                    <h4 className="font-heading font-bold text-xs text-brand-dark">
                      {rev.customerName}
                    </h4>
                    {rev.verified && (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    )}
                  </div>
                  <p className="text-[10px] text-brand-orange font-semibold truncate max-w-[150px]">
                    Ordered: {rev.dishOrdered}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
