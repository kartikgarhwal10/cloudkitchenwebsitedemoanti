import React from 'react';
import Link from 'next/link';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';

export function FinalCta() {
  return (
    <section className="py-16 bg-gradient-to-br from-brand-orange via-orange-600 to-brand-red text-white relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <div className="inline-flex items-center space-x-2 bg-black/20 backdrop-blur-md px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Hungry? Don't Wait!</span>
        </div>

        <h2 className="font-heading font-black text-3xl sm:text-5xl tracking-tight text-white leading-tight">
          Your Cravings. Our Kitchen. <br />
          Delivered Fresh & Sizzling Hot.
        </h2>

        <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto font-normal leading-relaxed">
          Order now and enjoy authentic Indian royal delicacies crafted with authentic ingredients, delivered right to your gate in 30–45 minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/menu"
            className="w-full sm:w-auto bg-white hover:bg-stone-100 text-brand-dark font-heading font-black text-base px-9 py-4 rounded-full shadow-2xl transition-all duration-200 flex items-center justify-center space-x-2 group active:scale-95"
          >
            <Flame className="w-5 h-5 text-brand-orange fill-current" />
            <span>ORDER NOW</span>
            <ArrowRight className="w-5 h-5 text-brand-orange group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/offers"
            className="w-full sm:w-auto bg-black/25 hover:bg-black/35 text-white border border-white/30 font-heading font-bold text-base px-8 py-4 rounded-full transition-all duration-200 flex items-center justify-center space-x-2 active:scale-95"
          >
            <span>VIEW ACTIVE OFFERS</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
