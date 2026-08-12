'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, Sparkles } from 'lucide-react';

export default function FaqPage() {
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      category: 'Ordering & Delivery',
      q: 'What areas in Jaipur do you deliver to?',
      a: 'We serve all major hubs in Jaipur including Vaishali Nagar, Mansarovar, C-Scheme, Malviya Nagar, Raja Park, Civil Lines, Jagatpura, and Tonk Road with an express delivery window of 30–45 mins.',
    },
    {
      category: 'Ordering & Delivery',
      q: 'How long does express food delivery take?',
      a: 'Our kitchen prepares each order live upon receiving the ticket. The cooking and delivery typically take 30 to 45 minutes depending on traffic and exact distance.',
    },
    {
      category: 'Ordering & Delivery',
      q: 'Is there a minimum order amount for free delivery?',
      a: 'Yes! All orders above ₹499 qualify for 100% FREE express delivery. For orders below ₹499, a nominal delivery charge of ₹40 applies.',
    },
    {
      category: 'Food & Quality',
      q: 'Is the food freshly prepared after I place the order?',
      a: 'Yes, 100%! We never freeze curries or pre-cook biryanis. Our chefs handcraft every dish from scratch using pure Malai paneer, fresh spices, and farm vegetables.',
    },
    {
      category: 'Food & Quality',
      q: 'Do you have dedicated vegetarian cooking stations?',
      a: 'Yes. We strictly maintain segregated preparation stations, dedicated cookware, and tamper-proof FSSAI certified packaging for pure vegetarian dishes.',
    },
    {
      category: 'Payments & Offers',
      q: 'What payment methods do you accept?',
      a: 'We accept Google Pay, PhonePe, Paytm, BHIM UPI, Visa, Mastercard, RuPay, Net Banking, and Cash on Delivery (COD).',
    },
    {
      category: 'Payments & Offers',
      q: 'How do I redeem my promo code?',
      a: 'You can enter coupon codes like FIRST100, TASTY50, or FREESHIP either in the quick Cart Drawer or during Checkout for instant discounts.',
    },
    {
      category: 'Order Tracking & Support',
      q: 'How do I track my order live?',
      a: 'Once your order is confirmed, you are redirected to the Live Order Tracker showing kitchen status from "Order Placed" to "Out for Delivery" with rider contact.',
    },
    {
      category: 'Order Tracking & Support',
      q: 'Can I place bulk catering or party orders via WhatsApp?',
      a: 'Yes! Tap the floating WhatsApp button on our website to chat directly with our culinary manager for custom spicy levels, thali packages, and party menus.',
    },
  ];

  const filtered = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase()) ||
      f.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-10 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4" />
            <span>Customer Knowledge Base</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-brand-dark tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-brand-gray-600">
            Have questions about ordering, packaging, or kitchen hygiene? Find all answers below.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative max-w-lg mx-auto">
          <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search FAQs (e.g. delivery, hygiene, payment, biryani)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-stone-200 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
          />
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {filtered.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left bg-white hover:bg-stone-50 flex items-center justify-between transition-colors"
                >
                  <div className="space-y-1 pr-4">
                    <span className="text-[10px] uppercase font-extrabold text-brand-orange">
                      {faq.category}
                    </span>
                    <h3 className="font-heading font-bold text-base text-brand-dark">
                      {faq.q}
                    </h3>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-brand-orange text-white' : 'text-stone-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="p-5 bg-brand-cream text-xs sm:text-sm text-brand-gray-600 leading-relaxed border-t border-stone-100 animate-slide-up">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
