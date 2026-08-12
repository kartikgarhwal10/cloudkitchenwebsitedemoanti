import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions | Urban Tadka Kitchen',
};

export default function TermsPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-card space-y-6">
        <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Terms of Service</span>
        </div>

        <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark">
          Terms & Conditions
        </h1>
        <p className="text-xs text-brand-gray-400">Effective Date: February 2026</p>

        <div className="space-y-4 text-sm text-brand-gray-600 leading-relaxed pt-4 border-t border-stone-100">
          <h2 className="font-heading font-bold text-lg text-brand-dark">1. Agreement to Terms</h2>
          <p>
            By accessing and ordering food from Urban Tadka Kitchen, you agree to be bound by these terms. All food items are prepared fresh according to standard cloud kitchen culinary practices.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">2. Pricing and Promotions</h2>
          <p>
            All prices listed on our menu are in Indian Rupees (INR) and are subject to 5% applicable GST. Promotional coupons like FIRST100 and TASTY50 are subject to minimum order requirements.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">3. Delivery Areas</h2>
          <p>
            Delivery is subject to operational radius in Jaipur. In situations of extreme traffic, severe rain, or force majeure, delivery times may be reasonably adjusted.
          </p>
        </div>
      </div>
    </div>
  );
}
