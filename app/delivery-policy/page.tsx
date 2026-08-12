import React from 'react';
import { Truck } from 'lucide-react';

export const metadata = {
  title: 'Delivery Policy | Urban Tadka Kitchen',
};

export default function DeliveryPolicyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-card space-y-6">
        <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider">
          <Truck className="w-4 h-4" />
          <span>Fulfillment Standards</span>
        </div>

        <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark">
          Delivery Policy
        </h1>

        <div className="space-y-4 text-sm text-brand-gray-600 leading-relaxed pt-4 border-t border-stone-100">
          <h2 className="font-heading font-bold text-lg text-brand-dark">1. Turnaround Time</h2>
          <p>
            Standard express delivery window is between 30 to 45 minutes across our serviceable Jaipur zones.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">2. Packaging Safety</h2>
          <p>
            All curries and biryanis are packed in food-grade, microwave-safe, spill-resistant containers enclosed inside tamper-evident sealed bags to guarantee thermal warmth and hygiene.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">3. Delivery Charges</h2>
          <p>
            Orders above ₹499 qualify for free express delivery. A standard delivery fee of ₹40 applies for orders under ₹499.
          </p>
        </div>
      </div>
    </div>
  );
}
