'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Gift, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { initialOffers } from '@/lib/data/seed-data';
import { Offer } from '@/lib/types';
import { useToast } from '@/context/toast-context';

export default function AdminOffersPage() {
  const { success } = useToast();
  const [offers, setOffers] = useState<Offer[]>(initialOffers);

  const toggleActive = (id: string) => {
    setOffers((prev) =>
      prev.map((o) => (o.id === id ? { ...o, isActive: !o.isActive } : o))
    );
    success('Promotional offer status updated');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="font-heading font-black text-2xl sm:text-3xl text-stone-900">
          Promotional Offer Banners
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Manage featured promotional cards on customer storefront homepage and deals hub.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white rounded-3xl p-6 border border-stone-200 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="relative h-40 w-full rounded-2xl overflow-hidden mb-3 bg-stone-900">
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute top-2 left-2 bg-brand-orange text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                  {offer.badge}
                </span>
                <span className="absolute bottom-2 right-2 text-xl font-heading font-bold text-amber-300">
                  {offer.discountText}
                </span>
              </div>

              <h3 className="font-heading font-bold text-base text-stone-900">{offer.title}</h3>
              <p className="text-xs text-stone-500 mt-1">{offer.subtitle}</p>
              <p className="text-xs font-mono font-bold text-brand-orange mt-2">Code: {offer.code}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
              <span
                className={`text-xs font-bold ${
                  offer.isActive ? 'text-emerald-600' : 'text-stone-400'
                }`}
              >
                {offer.isActive ? 'Live on Storefront' : 'Draft / Paused'}
              </span>

              <button
                onClick={() => toggleActive(offer.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  offer.isActive
                    ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                    : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                {offer.isActive ? 'Pause' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
