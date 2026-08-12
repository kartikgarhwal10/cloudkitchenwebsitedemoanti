import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Urban Tadka Kitchen',
};

export default function PrivacyPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-stone-200 shadow-card space-y-6">
        <div className="flex items-center space-x-2 text-brand-orange text-xs font-bold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Legal & Compliance</span>
        </div>

        <h1 className="font-heading font-black text-3xl sm:text-4xl text-brand-dark">
          Privacy Policy
        </h1>
        <p className="text-xs text-brand-gray-400">Last updated: February 2026</p>

        <div className="space-y-4 text-sm text-brand-gray-600 leading-relaxed pt-4 border-t border-stone-100">
          <h2 className="font-heading font-bold text-lg text-brand-dark">1. Information We Collect</h2>
          <p>
            At Urban Tadka Kitchen, we collect information you provide directly during the online ordering process, including your name, delivery address, phone number, and email for dispatching your food and sending order receipts.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">2. How We Use Your Information</h2>
          <p>
            We use your data solely for preparing, packaging, and delivering your food orders, communicating order status updates via SMS and WhatsApp, and improving our menu offerings.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">3. Payment Security</h2>
          <p>
            We do not store your credit card numbers or UPI MPINs. All payment transactions are processed securely through PCI-DSS certified payment gateway partners with 256-bit encryption.
          </p>

          <h2 className="font-heading font-bold text-lg text-brand-dark">4. Contact Us</h2>
          <p>
            If you have questions regarding this privacy policy, you may contact our data officer at{' '}
            <a href="mailto:privacy@urbantadka.com" className="text-brand-orange font-bold underline">
              privacy@urbantadka.com
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
