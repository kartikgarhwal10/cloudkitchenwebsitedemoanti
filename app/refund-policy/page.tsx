import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Cancellation & Refund Policy | Urban Tadka Kitchen',
};

export default function RefundPolicyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-card space-y-6">
        <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Customer Protection</span>
        </div>

        <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark">
          Cancellation & Refund Policy
        </h1>

        <div className="space-y-4 text-sm text-brand-gray-600 leading-relaxed pt-4 border-t border-stone-100">
          <h2 className="font-heading font-bold text-lg text-brand-dark">1. Order Cancellations</h2>
          <p>
            Because we prepare all food items fresh upon order acceptance, orders can only be cancelled within 60 seconds of submission before the chef initiates cooking.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">2. Quality Issues & Damaged Packaging</h2>
          <p>
            If your food arrives damaged, missing items, or not matching your dietary requirements, please contact our WhatsApp kitchen desk at +91 98290 12345 within 30 minutes with a photo. We will immediately arrange a hot fresh replacement or issue a full refund to your original payment method.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">3. Refund Timelines</h2>
          <p>
            Approved refunds for online UPI and card transactions are processed within 24 to 48 banking hours.
          </p>
        </div>
      </div>
    </div>
  );
}
